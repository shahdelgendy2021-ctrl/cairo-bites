// Browser GUI adapter for the C++17/WebAssembly pattern implementation.
let cairoBitesCppModule = null;
async function loadCppPatterns() {
  if (!cairoBitesCppModule) {
    if (typeof createCairoBitesModule !== "function") {
      throw new Error("C++ WebAssembly files are missing. Build cpp/cairo_bites_patterns.cpp first.");
    }
    cairoBitesCppModule = await createCairoBitesModule();
  }
  return cairoBitesCppModule;
}
function showCppResult(message) {
  const output = document.querySelector("#cppOutput");
  if (output) output.textContent = message;
}
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#cppPatternForm");
  const status = document.querySelector("#cppStatus");
  if (status) status.textContent = "Loading C++ WebAssembly module…";
  loadCppPatterns().then(() => { if (status) status.textContent = "C++17 WebAssembly module loaded and ready."; })
    .catch(error => { if (status) status.textContent = error.message; });
  form?.addEventListener("submit", async event => {
    event.preventDefault();
    try {
      const m = await loadCppPatterns();
      const data = new FormData(form);
      const pattern = data.get("pattern");
      let result = "";
      if (pattern === "decorator") {
        const base = Number(data.get("basePrice"));
        result = "Final decorated price: " + m.decoratedPrice(base, data.get("addon")) + " EGP";
      } else if (pattern === "strategy") {
        result = m.processPayment(data.get("payment"), Number(data.get("amount")));
      } else if (pattern === "factory") {
        result = m.factoryCreate(data.get("itemType"), data.get("itemName"), Number(data.get("itemPrice")), data.get("category"));
      } else if (pattern === "observer") {
        result = m.notifyOrder(data.get("orderId"), data.get("orderStatus"));
      } else if (pattern === "singleton") {
        const count = m.createOrder();
        result = "Order registered by the Singleton manager. Session order count: " + m.orderCount() + " (created #" + count + ").";
      }
      showCppResult(result);
    } catch (error) { showCppResult("Error: " + error.message); }
  });
});
