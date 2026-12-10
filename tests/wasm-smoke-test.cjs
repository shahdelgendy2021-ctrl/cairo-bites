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
  console.log("All C++ WebAssembly browser smoke tests passed.");
  await browser.close();
})().catch(error=>{console.error(error);process.exit(1);});
