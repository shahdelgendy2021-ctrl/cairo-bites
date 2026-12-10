// Shared asynchronous bridge to the C++17/WebAssembly business core.
(() => {
  let modulePromise;
  window.CairoBitesCppReady = function () {
    if (!modulePromise) {
      modulePromise = createCairoBitesModule();
    }
    return modulePromise;
  };
  window.CairoBitesCpp = {
    ready: window.CairoBitesCppReady,
    validateCustomer: async (name, phone, address) =>
      (await window.CairoBitesCppReady()).validateCustomerData(name, phone, address),
    validateMenuItem: async (name, price) =>
      (await window.CairoBitesCppReady()).validateMenuItem(name, Number(price)),
    lineTotal: async (unitPrice, quantity) =>
      (await window.CairoBitesCppReady()).cartLineTotal(Number(unitPrice), Number(quantity)),
    orderTotal: async (subtotal, deliveryFee) =>
      (await window.CairoBitesCppReady()).calculateOrderTotal(Number(subtotal), Number(deliveryFee)),
    payment: async (method, amount) =>
      (await window.CairoBitesCppReady()).processPayment(method, Number(amount)),
    factoryCreate: async (type, name, price, category) =>
      (await window.CairoBitesCppReady()).factoryCreate(type, name, Number(price), category || ""),
    notifyOrder: async (id, status) =>
      (await window.CairoBitesCppReady()).notifyOrder(id, status),
    createOrder: async () => (await window.CairoBitesCppReady()).createOrder(),
    orderCount: async () => (await window.CairoBitesCppReady()).orderCount(),
    decoratedPrice: async (basePrice, addOnIds) => {
      const module = await window.CairoBitesCppReady();
      return (addOnIds || []).reduce((price, id) => module.decoratedPrice(price, id), Number(basePrice));
    }
  };
})();
