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
  container.querySelectorAll("select[data-id]").forEach(sel=>sel.addEventListener("change",()=>{manager.updateStatus(sel.dataset.id,sel.value);render();}));
 }
 form.addEventListener("submit",e=>{
  e.preventDefault();
  const data={name:document.querySelector("#newItemName").value.trim(),price:Number(document.querySelector("#newItemPrice").value),description:document.querySelector("#newItemDescription").value.trim(),category:document.querySelector("#newItemType").value==="drink"?"drinks":"mainDishes"};
  const creator=data.category==="drinks"?new CairoBitesPatterns.DrinkItemCreator():new CairoBitesPatterns.FoodItemCreator();
  const item=creator.createItem(data);
  const custom=JSON.parse(localStorage.getItem("cairoBitesCustomMenu")||"[]");custom.push(item.toJSON());localStorage.setItem("cairoBitesCustomMenu",JSON.stringify(custom));
  message.textContent=item.name+" saved to this browser's custom menu list. Shared inventory requires a backend.";
  form.reset();
 });
 render();
});