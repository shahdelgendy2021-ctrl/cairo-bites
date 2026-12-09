# Cairo Bites – Food Ordering and Restaurant Management System
## Software Design Patterns Course Project Report

### Project Team
| Name | Student ID |
|---|---|
| Salma Mohammed | 192200198 |
| Habiba Saad Salem | 192300005 |
| Farah Tamer | 192200073 |
| Nancy Mohammed | 192200204 |
| Shahd Ismail | 192300203 |

### 1. Problem Description
Customers need a convenient way to browse a restaurant menu, customize meals, submit delivery details, and follow an order. Restaurant staff need a way to review incoming orders and update preparation status. The original Cairo Bites application mainly supported menu browsing and a browser-based cart; this project extends it with order tracking and a basic restaurant dashboard.

### 2. Application Overview
Cairo Bites is a browser-based ordering and restaurant-management prototype for Egyptian cuisine. Customers browse categories, inspect item details, add items to a cart, select optional add-ons, provide delivery details, and choose a payment demonstration. Restaurant staff can view locally stored orders, update statuses, and create custom food/drink items. Custom items are loaded into the customer menu on page load in the same browser. Data is stored in the browser's localStorage; this is a front-end prototype, not a shared production backend.

### 3. Selected Design Patterns
- **Decorator:** MenuItemDecorator and AddOnDecorator wrap a menu item and add options such as extra cheese, sauce, or toppings while retaining the wrapped item's interface.
- **Strategy:** PaymentStrategy defines a payment operation. CashPaymentStrategy, CardDemoPaymentStrategy, and WalletDemoPaymentStrategy provide interchangeable payment behaviors selected by PaymentProcessor.
- **Observer:** OrderStatusSubject manages observers and notifies them when an order status changes. CustomerOrderObserver stores the latest customer-facing status; RestaurantDashboardObserver emits an event for dashboard listeners.
- **Factory Method:** MenuItemCreator declares createItem; FoodItemCreator and DrinkItemCreator instantiate the corresponding concrete menu item classes.
- **Singleton:** RestaurantOrderManager.getInstance() provides one shared manager instance for the restaurant order collection in the current browser runtime.

### 4. Design Problems Addressed
Decorator avoids creating a separate subclass for every meal/add-on combination. Strategy keeps payment behavior separate from checkout and makes payment methods interchangeable. Observer avoids coupling the order-status workflow to each recipient of updates. Factory Method separates menu-product creation from the code requesting the product. Singleton centralizes access to the local order collection in one browser runtime.

### 5. Pattern Components and Roles
| Pattern | Component | Responsibility |
|---|---|---|
| Decorator | MenuItemDecorator | Holds and delegates to the wrapped menu item |
| Decorator | AddOnDecorator | Adds an add-on and its price |
| Strategy | PaymentStrategy | Common payment operation |
| Strategy | CashPaymentStrategy, CardDemoPaymentStrategy, WalletDemoPaymentStrategy | Concrete payment behaviors |
| Strategy | PaymentProcessor | Uses the selected payment strategy |
| Observer | OrderStatusSubject | Owns order status and manages observers |
| Observer | CustomerOrderObserver, RestaurantDashboardObserver | React to status changes |
| Factory Method | MenuItemCreator | Declares the factory method |
| Factory Method | FoodItemCreator, DrinkItemCreator | Create concrete menu products |
| Singleton | RestaurantOrderManager | Single access point for locally stored orders |

### 6. UML Class Diagram
See docs/uml-class-diagram.mmd.

### 7. Implementation
The application uses HTML5, CSS3, and vanilla JavaScript ES6 classes. Pattern implementations are in js/design-patterns.js; the restaurant dashboard is admin.html and js/admin.js. Existing menu/cart classes remain in js/classes.js. Card and wallet options are simulations only: no real charge or transfer is processed.

### 8. Component Interaction
1. The customer chooses a menu item and optional add-ons. AddOnDecorator wraps the base item and calculates the combined price.
2. During checkout, PaymentProcessor receives a concrete strategy based on the selected method and invokes its pay operation.
3. After successful demo checkout, RestaurantOrderManager creates and stores an order.
4. Restaurant staff open the dashboard and change the order status.
5. OrderStatusSubject updates the status and notifies its registered observers. The dashboard listens for the status-change event and refreshes; a storage listener also refreshes it when an order is created or changed in another tab of the same browser.

### 9. Benefits
The patterns isolate changing behaviors from stable workflows, reduce conditional logic and subclass combinations, and make it easier to add payment methods, menu add-ons, product types, or status listeners. This supports lower coupling and higher cohesion than placing all responsibilities in page scripts.

### 10. Limitations and Future Work
localStorage is browser-specific: the dashboard can refresh across tabs in the same browser, but it does not synchronize orders between different devices or different users. Custom menu items are also browser-local. There is no staff authentication or authorization, and card/wallet options are simulations only. Real multi-user order management, shared inventory, secure staff access, delivery integration, and payment processing require a backend, database, and external services.

### 11. Verification and Manual Test Plan
The source code was reviewed for script dependencies, pattern wiring, and the customer-to-dashboard data flow. A full interactive browser test has not been executed as part of this repository review. Before submission, manually verify: (1) add a base meal and a customized version and confirm they remain separate cart lines; (2) change quantities and confirm subtotal plus the 15 EGP delivery fee; (3) place a cash order and confirm it appears in the dashboard; (4) repeat with card and wallet demo methods and confirm the interface clearly states no real payment occurs; (5) update an order through Preparing, Ready, and Delivered and confirm the Observer event refreshes the dashboard and latest-status record; (6) open checkout and dashboard in separate tabs of the same browser and confirm storage changes refresh the dashboard; (7) create a food item and a drink item in the dashboard and confirm each appears in the matching customer-menu category after reloading; (8) try invalid item names/prices and confirm invalid entries are rejected; and (9) reload pages to confirm cart and orders persist in the same browser.

### 12. Conclusion
Cairo Bites demonstrates a customer ordering flow and a basic restaurant dashboard while applying five course design patterns to practical problems in the application.
