document.addEventListener("DOMContentLoaded", () => {
 const manager = CairoBitesPatterns.RestaurantOrderManager.getInstance();
 const container = document.querySelector("#adminOrders");
 const form = document.querySelector("#addMenuItemForm");
 const message = document.querySelector("#adminMessage");
 const statuses = ["Pending","Preparing","Ready","Delivered","Cancelled"];
 const safe = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 function render() {
  const orders = manager.getOrders();
  if (!orders.length) { container.innerHTML = "<p>No orders yet. Place an order from the customer menu first.</p>"; return; }
  container.innerHTML = orders.map(o => '<article class="checkout-card" style="margin:1rem 0"><h4>'+safe(o.id)+' — '+safe(o.status)+'</h4><p><b>Customer:</b> '+safe(o.customer?.name)+' · '+safe(o.customer?.phone)+'</p><p><b>Address:</b> '+safe(o.customer?.address)+'</p><p><b>Items:</b> '+safe((o.items||[]).map(i=>i.quantity+" × "+i.name).join(", "))+'</p><p><b>Total:</b> '+Number(o.total||0).toFixed(2)+' EGP · <b>Payment:</b> '+safe(o.paymentMethod)+'</p><label>Update status <select data-id="'+safe(o.id)+'">'+statuses.map(s=>'<option '+(s===o.status?'selected':'')+'>'+s+'</option>').join("")+'</select></label></article>').join("");
  container.querySelectorAll("select[data-id]").forEach(sel=>sel.addEventListener("change",async()=>{
   let cppNotice="";
   try { cppNotice=await window.CairoBitesCpp.notifyOrder(sel.dataset.id,sel.value); }
   catch(error) { message.textContent="C++ Observer notification unavailable; browser order status was still updated."; }
   const updated=manager.updateStatus(sel.dataset.id,sel.value);
   if (updated && cppNotice) message.textContent=cppNotice;
   render();
  }));
 }
 form.addEventListener("submit",async e=>{
  e.preventDefault();
  const name=document.querySelector("#newItemName").value.trim();
  const price=Number(document.querySelector("#newItemPrice").value);
  let validByCpp=false;
  try { validByCpp=await window.CairoBitesCpp.validateMenuItem(name,price); }
  catch(error) { message.textContent="C++ menu engine could not be loaded. Please refresh and try again."; return; }
  if (!validByCpp) {
   message.textContent="Enter a valid item name and a price greater than zero.";
   return;
  }
  const data={name,price,description:document.querySelector("#newItemDescription").value.trim(),category:document.querySelector("#newItemType").value==="drink"?"drinks":"mainDishes"};
  const creator=data.category==="drinks"?new CairoBitesPatterns.DrinkItemCreator():new CairoBitesPatterns.FoodItemCreator();
  const cppFactoryResult=await window.CairoBitesCpp.factoryCreate(data.category==="drinks"?"drink":"food",data.name,data.price,data.category);
  const item=creator.createItem(data);
  message.textContent=cppFactoryResult;
  let custom=[];
  try {
   const stored=JSON.parse(localStorage.getItem("cairoBitesCustomMenu")||"[]");
   custom=Array.isArray(stored)?stored:[];
  } catch(error) {
   message.textContent="Saved custom menu data is invalid. Clear the browser's custom menu data before adding another item.";
   return;
  }
  custom.push(item.toJSON());
  localStorage.setItem("cairoBitesCustomMenu",JSON.stringify(custom));
  message.textContent=item.name+" saved to this browser's custom menu list. Shared inventory requires a backend.";
  form.reset();
 });
 // Observer subscription: refresh the view whenever the status subject publishes.
 window.addEventListener("cairoBites:orderStatusChanged", render);
 // localStorage events fire in other tabs, allowing this dashboard to refresh
 // when a customer places an order in a separate tab of the same browser.
 window.addEventListener("storage", event => {
  if (event.key === "cairoBitesRestaurantOrders") render();
 });
 render();
});