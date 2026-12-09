# Cairo Bites – Food Ordering and Restaurant Management System
## Software Design Patterns Course Project Report (Working Draft)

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
Cairo Bites is a browser-based ordering and restaurant-management prototype for Egyptian cuisine. Customers browse categories, inspect item details, add items to a cart, select optional add-ons, provide delivery details, and choose a payment demonstration. Restaurant staff can view locally stored orders, update statuses, and create custom menu-item records. Data is stored in the browser's localStorage; this is a front-end prototype, not a shared production backend.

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
5. OrderStatusSubject updates the status and notifies its registered observers.

### 9. Benefits
The patterns isolate changing behaviors from stable workflows, reduce conditional logic and subclass combinations, and make it easier to add payment methods, menu add-ons, product types, or status listeners. This supports lower coupling and higher cohesion than placing all responsibilities in page scripts.

### 10. Limitations and Future Work
localStorage is browser-specific and does not synchronize orders between different customers' and restaurant staff's devices. Real authentication, database persistence, inventory synchronization, delivery integration, and payment gateway integration require a backend and external services.

### 11. Conclusion
Cairo Bites demonstrates a customer ordering flow and a basic restaurant dashboard while applying five course design patterns to practical problems in the application.
