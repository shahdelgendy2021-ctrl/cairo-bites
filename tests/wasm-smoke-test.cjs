const { chromium } = require("playwright");
(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  const failures = [];
  page.on("pageerror", error => failures.push(error.message));
  await page.goto("http://127.0.0.1:4173/cpp-patterns.html");
  await page.waitForFunction(() => document.querySelector("#cppStatus")?.textContent.includes("loaded"));
  const run = async values => {
    await page.locator('[name="pattern"]').selectOption(values.pattern);
    for (const [name,value] of Object.entries(values)) {
      if (name === "pattern") continue;
      const el = page.locator('[name="' + name + '"]');
      if (await el.count()) {
        if (await el.evaluate(node => node.tagName === "SELECT")) await el.selectOption(String(value));
        else await el.fill(String(value));
      }
    }
    await page.locator('#cppPatternForm button[type="submit"]').click();
    return (await page.locator("#cppOutput").innerText()).trim();
  };
  const cases = [
    ["Decorator",{pattern:"decorator",basePrice:"100",addon:"cheese"},/120/],
    ["Strategy cash",{pattern:"strategy",payment:"cash",amount:"115"},/Cash on delivery/],
    ["Strategy card demo",{pattern:"strategy",payment:"card",amount:"115"},/No real charge/],
    ["Strategy wallet demo",{pattern:"strategy",payment:"wallet",amount:"115"},/No real transfer/],
    ["Factory food",{pattern:"factory",itemType:"food",itemName:"Koshari",itemPrice:"85",category:"mainDishes"},/Food item created: Koshari/],
    ["Factory drink",{pattern:"factory",itemType:"drink",itemName:"Tea",itemPrice:"20",category:"drinks"},/Drink item created: Tea/],
    ["Observer",{pattern:"observer",orderId:"CB-TEST-01",orderStatus:"Ready"},/Customer notification: order CB-TEST-01 is now Ready/],
    ["Singleton",{pattern:"singleton"},/Session order count:/]
  ];
  for (const [name,input,expected] of cases) {
    const output=await run(input);
    if (!expected.test(output)) failures.push(name+" failed: "+output);
    else console.log("PASS "+name);
  }
  if(failures.length){console.error(failures.join("\n"));await browser.close();process.exit(1);}
  // Customer workflow integration: C++ Decorator, checkout validation/calculations,
  // Strategy payment, Singleton order registration, and dashboard Observer.
  page.on("dialog", dialog => dialog.accept());
  await page.goto("http://127.0.0.1:4173/item.html?id=0");
  await page.waitForSelector("#addOrderBtn");
  await page.locator("#addOnOptions input[value=" + '"cheese"' + "]").check();
  await page.locator("#addOrderBtn").click();
  await page.waitForFunction(() => JSON.parse(localStorage.getItem("cairoBitesCart") || "[]").length === 1);
  await page.goto("http://127.0.0.1:4173/checkout.html");
  await page.waitForSelector("#deliveryForm:not(.hidden)");
  await page.locator("#customerName").fill("Test Customer");
  await page.locator("#customerPhone").fill("01012345678");
  await page.locator("#customerAddress").fill("Cairo, Egypt");
  await page.locator("#checkoutBtn").click();
  await page.waitForFunction(() => {
    const orders = JSON.parse(localStorage.getItem("cairoBitesRestaurantOrders") || "[]");
    return orders.length === 1;
  });
  const savedOrders = await page.evaluate(() => JSON.parse(localStorage.getItem("cairoBitesRestaurantOrders") || "[]"));
  if (!savedOrders[0].cppOrderNumber || savedOrders[0].paymentMethod !== "Cash on Delivery") {
    failures.push("Customer checkout did not persist the C++ singleton/payment result.");
  } else console.log("PASS customer checkout through C++ core");

  await page.goto("http://127.0.0.1:4173/admin.html");
  await page.waitForSelector("#adminOrders select[data-id]");
  await page.locator("#adminOrders select[data-id]").first().selectOption("Ready");
  try {
    await page.waitForFunction(() => {
      const orders = JSON.parse(localStorage.getItem("cairoBitesRestaurantOrders") || "[]");
      return orders[0]?.status === "Ready";
    }, { timeout: 8000 });
  } catch (error) {
    const diagnostic = await page.evaluate(() => ({
      orders: JSON.parse(localStorage.getItem("cairoBitesRestaurantOrders") || "[]"),
      selectedStatus: document.querySelector("#adminOrders select[data-id]")?.value,
      dashboardText: document.querySelector("#adminOrders")?.innerText,
      adminMessage: document.querySelector("#adminMessage")?.textContent
    }));
    throw new Error("Dashboard status update did not persist: " + JSON.stringify(diagnostic));
  }
  if (await page.locator("#adminOrders").innerText().then(text => !text.includes("Ready"))) {
    failures.push("Dashboard Observer did not refresh the order status.");
  } else console.log("PASS dashboard status update through C++ Observer");

  await page.locator("#newItemName").fill("C++ Test Drink");
  await page.locator("#newItemPrice").fill("12");
  await page.locator("#newItemType").selectOption("drink");
  await page.locator("#newItemDescription").fill("Created by the C++ Factory Method integration test.");
  await page.locator("#addMenuItemForm button[type='submit']").click();
  await page.waitForFunction(() => {
    const items = JSON.parse(localStorage.getItem("cairoBitesCustomMenu") || "[]");
    return items.some(item => item.name === "C++ Test Drink" && item.type === "DrinkItem");
  });
  await page.goto("http://127.0.0.1:4173/menu.html");
  await page.waitForFunction(() => document.body.innerText.includes("C++ Test Drink"));
  console.log("PASS dashboard Factory Method creates a customer-visible menu item");

  console.log("All C++ WebAssembly browser smoke tests passed.");
  await browser.close();
})().catch(error=>{console.error(error);process.exit(1);});
