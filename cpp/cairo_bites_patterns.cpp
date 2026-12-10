#include <emscripten/bind.h>
#include <algorithm>\n#include <cctype>\n#include <cmath>
#include <memory>
#include <sstream>
#include <string>
#include <vector>

using namespace emscripten;

// Cairo Bites C++ pattern core. The browser GUI calls these functions through WebAssembly.

namespace {
struct MenuItem {
  std::string name;
  double price;
  std::string category;
  MenuItem(std::string n, double p, std::string c) : name(std::move(n)), price(p), category(std::move(c)) {}
  virtual ~MenuItem() = default;
  virtual std::string kind() const { return "Menu item"; }
};
struct FoodItem : MenuItem {
  using MenuItem::MenuItem;
  std::string kind() const override { return "Food item"; }
};
struct DrinkItem : MenuItem {
  using MenuItem::MenuItem;
  std::string kind() const override { return "Drink item"; }
};

// FACTORY METHOD
class MenuItemCreator {
public:
  virtual ~MenuItemCreator() = default;
  virtual std::unique_ptr<MenuItem> create(const std::string& name, double price, const std::string& category) const = 0;
};
class FoodItemCreator : public MenuItemCreator {
public:
  std::unique_ptr<MenuItem> create(const std::string& n, double p, const std::string& c) const override {
    return std::make_unique<FoodItem>(n, p, c.empty() ? "mainDishes" : c);
  }
};
class DrinkItemCreator : public MenuItemCreator {
public:
  std::unique_ptr<MenuItem> create(const std::string& n, double p, const std::string& c) const override {
    return std::make_unique<DrinkItem>(n, p, c.empty() ? "drinks" : c);
  }
};

// DECORATOR
class MenuItemComponent {
public:
  virtual ~MenuItemComponent() = default;
  virtual double price() const = 0;
  virtual std::string description() const = 0;
};
class BaseMenuComponent : public MenuItemComponent {
  std::string name_; double price_;
public:
  BaseMenuComponent(std::string n, double p) : name_(std::move(n)), price_(p) {}
  double price() const override { return price_; }
  std::string description() const override { return name_; }
};
class AddOnDecorator : public MenuItemComponent {
  std::unique_ptr<MenuItemComponent> item_;
  std::string addon_; double addonPrice_;
public:
  AddOnDecorator(std::unique_ptr<MenuItemComponent> item, std::string addon, double price)
    : item_(std::move(item)), addon_(std::move(addon)), addonPrice_(price) {}
  double price() const override { return item_->price() + addonPrice_; }
  std::string description() const override { return item_->description() + " + " + addon_; }
};

// STRATEGY
class PaymentStrategy {
public:
  virtual ~PaymentStrategy() = default;
  virtual std::string pay(double amount) const = 0;
};
class CashPayment : public PaymentStrategy {
public: std::string pay(double amount) const override {
  std::ostringstream out; out << "Cash on delivery: " << amount << " EGP due on delivery."; return out.str();
}};
class CardDemoPayment : public PaymentStrategy {
public: std::string pay(double amount) const override {
  std::ostringstream out; out << "Card demo selected for " << amount << " EGP. No real charge was made."; return out.str();
}};
class WalletDemoPayment : public PaymentStrategy {
public: std::string pay(double amount) const override {
  std::ostringstream out; out << "Wallet demo selected for " << amount << " EGP. No real transfer was made."; return out.str();
}};
std::string processPayment(const std::string& method, double amount) {
  std::unique_ptr<PaymentStrategy> strategy;
  if (method == "card") strategy = std::make_unique<CardDemoPayment>();
  else if (method == "wallet") strategy = std::make_unique<WalletDemoPayment>();
  else strategy = std::make_unique<CashPayment>();
  return strategy->pay(amount);
}

// OBSERVER
class OrderObserver {
public:
  virtual ~OrderObserver() = default;
  virtual std::string update(const std::string& orderId, const std::string& status) const = 0;
};
class CustomerObserver : public OrderObserver {
public: std::string update(const std::string& id, const std::string& status) const override {
  return "Customer notification: order " + id + " is now " + status + ".";
}};
class DashboardObserver : public OrderObserver {
public: std::string update(const std::string& id, const std::string& status) const override {
  return "Restaurant dashboard refreshed for order " + id + " (" + status + ").";
}};
class OrderStatusSubject {
  std::vector<std::unique_ptr<OrderObserver>> observers_;
public:
  OrderStatusSubject() {
    observers_.push_back(std::make_unique<CustomerObserver>());
    observers_.push_back(std::make_unique<DashboardObserver>());
  }
  std::string setStatus(const std::string& id, const std::string& status) const {
    std::string result;
    for (const auto& observer : observers_) {
      if (!result.empty()) result += "\n";
      result += observer->update(id, status);
    }
    return result;
  }
};

// SINGLETON
class RestaurantOrderManager {
  int orderCount_ = 0;
  RestaurantOrderManager() = default;
public:
  RestaurantOrderManager(const RestaurantOrderManager&) = delete;
  RestaurantOrderManager& operator=(const RestaurantOrderManager&) = delete;
  static RestaurantOrderManager& instance() {
    static RestaurantOrderManager manager;
    return manager;
  }
  int createOrder() { return ++orderCount_; }
  int count() const { return orderCount_; }
};

double decoratedPrice(double base, const std::string& addon) {
  std::unique_ptr<MenuItemComponent> item = std::make_unique<BaseMenuComponent>("Menu item", base);
  if (addon == "cheese") item = std::make_unique<AddOnDecorator>(std::move(item), "Extra Cheese", 20.0);
  else if (addon == "sauce") item = std::make_unique<AddOnDecorator>(std::move(item), "Extra Sauce", 10.0);
  else if (addon == "toppings") item = std::make_unique<AddOnDecorator>(std::move(item), "Extra Toppings", 15.0);
  return item->price();
}
std::string factoryCreate(const std::string& type, const std::string& name, double price, const std::string& category) {
  std::unique_ptr<MenuItemCreator> creator;
  if (type == "drink") creator = std::make_unique<DrinkItemCreator>();
  else creator = std::make_unique<FoodItemCreator>();
  auto item = creator->create(name, price, category);
  std::ostringstream out; out << item->kind() << " created: " << item->name << " (" << item->price << " EGP, category: " << item->category << ")";
  return out.str();
}
std::string notifyOrder(const std::string& id, const std::string& status) {
  OrderStatusSubject subject; return subject.setStatus(id, status);
}
int createOrder() { return RestaurantOrderManager::instance().createOrder(); }
int orderCount() { return RestaurantOrderManager::instance().count(); }\n
bool validateCustomerData(const std::string& name, const std::string& phone, const std::string& address) {
  const auto nonEmpty = [](const std::string& value) {
    return value.find_first_not_of(" \\t\\n\\r") != std::string::npos;
  };
  const auto digits = std::count_if(phone.begin(), phone.end(), [](unsigned char c) { return std::isdigit(c); });
  return nonEmpty(name) && nonEmpty(address) && digits >= 8;
}
bool validateMenuItem(const std::string& name, double price) {
  return name.find_first_not_of(" \\t\\n\\r") != std::string::npos && std::isfinite(price) && price > 0;
}
double cartLineTotal(double unitPrice, int quantity) {
  if (!std::isfinite(unitPrice) || unitPrice < 0 || quantity < 0) return 0.0;
  return unitPrice * quantity;
}
double calculateOrderTotal(double subtotal, double deliveryFee) {
  if (!std::isfinite(subtotal) || !std::isfinite(deliveryFee) || subtotal < 0 || deliveryFee < 0) return 0.0;
  return subtotal + deliveryFee;
}

}

EMSCRIPTEN_BINDINGS(cairo_bites_patterns) {
  function("decoratedPrice", &decoratedPrice);
  function("processPayment", &processPayment);
  function("factoryCreate", &factoryCreate);
  function("notifyOrder", &notifyOrder);
  function("createOrder", &createOrder);
  function("orderCount", &orderCount);\n  function("validateCustomerData", &validateCustomerData);\n  function("validateMenuItem", &validateMenuItem);\n  function("cartLineTotal", &cartLineTotal);\n  function("calculateOrderTotal", &calculateOrderTotal);
}
