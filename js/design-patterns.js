// Cairo Bites course project: practical design pattern implementations.

// DECORATOR: add-ons wrap a base menu item and extend its price/description.
class MenuItemDecorator {
  constructor(item) { this.item = item; }
  get name() { return this.item.name; }
  get image() { return this.item.image; }
  get category() { return this.item.category; }
  getPrice() { return Number(this.item.price) || 0; }
  getDescription() { return this.item.description || ""; }
  displayInfo() { return this.item.displayInfo(); }
}
class AddOnDecorator extends MenuItemDecorator {
  constructor(item, addOn) { super(item); this.addOn = addOn; }
  get price() { return this.getPrice(); }
  getPrice() { return super.getPrice() + this.addOn.price; }
  toJSON() { return { type: "AddOnDecorator", item: this.item.toJSON(), addOn: this.addOn }; }
  getDescription() { return [super.getDescription(), this.addOn.name].filter(Boolean).join(" + "); }
  displayInfo() { return this.item.name + " + " + this.addOn.name + " — " + this.getPrice() + " EGP"; }
}
const MENU_ADD_ONS = [
  { id: "cheese", name: "Extra Cheese", price: 20 },
  { id: "sauce", name: "Extra Sauce", price: 10 },
  { id: "toppings", name: "Extra Toppings", price: 15 }
];

// STRATEGY: interchangeable payment behaviors. All non-cash options are simulations.
class PaymentStrategy { pay(amount) { throw new Error("Implement pay(amount)"); } }
class CashPaymentStrategy extends PaymentStrategy {
  pay(amount) { return { success: true, method: "Cash on Delivery", message: "Pay " + amount + " EGP on delivery." }; }
}
class CardDemoPaymentStrategy extends PaymentStrategy {
  pay(amount) { return { success: true, method: "Card (Demo)", message: "Demo card payment recorded. No real charge was made." }; }
}
class WalletDemoPaymentStrategy extends PaymentStrategy {
  pay(amount) { return { success: true, method: "Mobile Wallet (Demo)", message: "Demo wallet payment recorded. No real transfer was made." }; }
}
class PaymentProcessor {
  constructor(strategy) { this.strategy = strategy || new CashPaymentStrategy(); }
  setStrategy(strategy) { this.strategy = strategy; }
  checkout(amount) { return this.strategy.pay(amount); }
}
function createPaymentStrategy(method) {
  if (method === "card") return new CardDemoPaymentStrategy();
  if (method === "wallet") return new WalletDemoPaymentStrategy();
  return new CashPaymentStrategy();
}

// OBSERVER: a subject notifies independent listeners whenever order status changes.
class OrderStatusSubject {
  constructor(order) { this.order = order; this.observers = new Set(); }
  subscribe(observer) { this.observers.add(observer); }
  unsubscribe(observer) { this.observers.delete(observer); }
  setStatus(status) {
    this.order.status = status;
    this.order.updatedAt = new Date().toISOString();
    this.observers.forEach(observer => observer.update(this.order));
  }
}
class CustomerOrderObserver {
  update(order) {
    localStorage.setItem("cairoBitesLatestOrderStatus", JSON.stringify({
      orderId: order.id, status: order.status, updatedAt: order.updatedAt
    }));
  }
}
class RestaurantDashboardObserver {
  update(order) {
    // Defer the dashboard refresh until the order manager has persisted
    // the updated status; otherwise the observer can render stale localStorage.
    const snapshot = { ...order };
    setTimeout(() => window.dispatchEvent(
      new CustomEvent("cairoBites:orderStatusChanged", { detail: snapshot })
    ), 0);
  }
}

// FACTORY METHOD: concrete creators decide which MenuItem subtype to instantiate.
class MenuItemCreator { createItem(data) { throw new Error("Implement createItem(data)"); } }
class FoodItemCreator extends MenuItemCreator {
  createItem(data) { return new FoodItem(data.name, Number(data.price), data.image || "", data.description || "", data.category || "mainDishes"); }
}
class DrinkItemCreator extends MenuItemCreator {
  createItem(data) { return new DrinkItem(data.name, Number(data.price), data.image || "", data.description || "", data.category || "drinks"); }
}

// SINGLETON: one shared order manager instance for this browser runtime.
class RestaurantOrderManager {
  static instance = null;
  static getInstance() {
    if (!RestaurantOrderManager.instance) RestaurantOrderManager.instance = new RestaurantOrderManager();
    return RestaurantOrderManager.instance;
  }
  constructor() {
    if (RestaurantOrderManager.instance) return RestaurantOrderManager.instance;
    this.storageKey = "cairoBitesRestaurantOrders";
    this.refresh();
    RestaurantOrderManager.instance = this;
  }
  refresh() {
    try {
      const stored = JSON.parse(localStorage.getItem(this.storageKey) || "[]");
      this.orders = Array.isArray(stored) ? stored : [];
    } catch (error) {
      console.error("Unable to read restaurant orders:", error);
      this.orders = [];
    }
    return this.orders;
  }
  save() { localStorage.setItem(this.storageKey, JSON.stringify(this.orders)); }
  createOrder(data) {
    // Preserve updates made by another tab before appending a new order.
    this.refresh();
    const record = Object.assign({}, data, {
      id: "CB-" + Date.now(), status: "Pending", createdAt: new Date().toISOString()
    });
    this.orders.unshift(record); this.save(); return record;
  }
  getOrders() { this.refresh(); return this.orders.slice(); }
  updateStatus(id, status) {
    this.refresh();
    const record = this.orders.find(item => item.id === id);
    if (!record) return false;
    const subject = new OrderStatusSubject(record);
    subject.subscribe(new CustomerOrderObserver());
    subject.subscribe(new RestaurantDashboardObserver());
    subject.setStatus(status);
    this.save(); return true;
  }
}
window.CairoBitesPatterns = {
  AddOnDecorator, MENU_ADD_ONS, PaymentProcessor, createPaymentStrategy,
  FoodItemCreator, DrinkItemCreator, RestaurantOrderManager
};