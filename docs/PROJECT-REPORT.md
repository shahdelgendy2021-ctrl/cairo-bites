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

## 1. Problem Description
Customers need a convenient way to browse a restaurant menu, customize meals, submit delivery details, and follow an order. Restaurant staff need a way to review orders and update preparation status. Cairo Bites provides a web-based GUI for an Egyptian restaurant ordering prototype and a separate interactive lab for demonstrating the course Design Patterns in C++.

## 2. Application Overview
Cairo Bites contains the original customer-facing website and restaurant dashboard, plus a C++17 Design Patterns Lab. The lab page (`cpp-patterns.html`) is a browser GUI. Its JavaScript adapter loads an Emscripten-generated WebAssembly module and calls functions implemented in C++.

The customer and dashboard pages load a shared JavaScript-to-WebAssembly bridge. Live workflows invoke C++ for decorated item pricing, input validation, cart-line and order-total calculations, payment strategy selection, order numbering, factory-based menu item creation, and order-status observer notifications. JavaScript remains responsible for DOM rendering and browser localStorage persistence.

## 3. Technology Stack
- **GUI:** HTML5, CSS3, Vanilla JavaScript.
- **C++ implementation:** C++17.
- **Browser execution:** WebAssembly generated with Emscripten.
- **Build system:** CMake with the Emscripten toolchain.
- **Legacy prototype persistence:** browser localStorage.

## 4. C++ Design Patterns
### 4.1 Decorator
**Classes:** `MenuItemComponent`, `BaseMenuComponent`, and `AddOnDecorator`.
The component interface defines price and description operations. The concrete base component represents a menu item. The decorator owns another component and adds an extra name and price without changing the wrapped component's interface. The browser lab demonstrates extra cheese (+20 EGP), extra sauce (+10 EGP), and extra toppings (+15 EGP).

### 4.2 Strategy
**Classes:** `PaymentStrategy`, `CashPayment`, `CardDemoPayment`, and `WalletDemoPayment`.
The strategy interface defines the payment operation. Concrete strategies implement cash-on-delivery, card-demo, and wallet-demo behavior. The C++ function selects the appropriate strategy and invokes it. Card and wallet modes are simulations only; no real charge or transfer is made.

### 4.3 Observer
**Classes:** `OrderObserver`, `CustomerObserver`, `DashboardObserver`, and `OrderStatusSubject`.
The subject maintains observer objects. When a status update is requested, it notifies both customer and restaurant-dashboard observers. Each observer returns its own notification message, demonstrating loose coupling between the subject and its listeners.

### 4.4 Factory Method
**Classes:** `MenuItem`, `FoodItem`, `DrinkItem`, `MenuItemCreator`, `FoodItemCreator`, and `DrinkItemCreator`.
The creator abstraction declares object creation. Concrete creators instantiate the corresponding food or drink product. The browser lab accepts a product type and displays the created product's type, name, price, and category.

### 4.5 Singleton
**Class:** `RestaurantOrderManager`.
The constructor is private, copying is disabled, and the static `instance()` method returns a function-local static object. The lab calls this manager to register demo orders and display the instance's order count.

## 5. Component Interaction
1. The user opens the web-based C++ Patterns Lab.
2. The JavaScript adapter loads the Emscripten-generated module.
3. The user selects one of the five patterns and enters sample values.
4. JavaScript calls the exported C++ function through the WebAssembly module.
5. The C++ implementation executes the selected pattern and returns a result.
6. The browser GUI displays that result.

This is a browser-to-C++ call path for the pattern lab. The existing customer checkout flow still uses the legacy JavaScript implementation.

## 6. Architecture and Source Files
- `cpp/cairo_bites_patterns.cpp` – C++17 classes and exported pattern functions.
- `cpp/CMakeLists.txt` – Emscripten/CMake build configuration.
- `js/cpp-patterns-demo.js` – JavaScript-to-Wasm adapter for the GUI.
- `cpp-patterns.html` – Interactive web GUI for the C++ patterns.
- `js/design-patterns.js` – Original JavaScript pattern implementation used by the existing customer website.
- `docs/uml-class-diagram.mmd` – Pattern class relationships.

## 7. Benefits
The C++ implementation demonstrates polymorphism and composition through Decorator, interchangeable algorithms through Strategy, event notification through Observer, encapsulated object creation through Factory Method, and a single shared manager through Singleton. WebAssembly allows the browser GUI to invoke compiled C++ without replacing the existing web interface.

## 8. Limitations and Scope
- The C++ patterns are currently exposed through a dedicated interactive lab, not yet integrated into the live menu, cart, checkout, and dashboard business workflows.
- The generated `cairo_bites_patterns.js` and `.wasm` build outputs are not committed. Emscripten must be installed and the build instructions completed before the lab runs.
- The original customer workflow continues to use JavaScript and localStorage. Orders and custom menu items are browser-local and are not synchronized between devices or users.
- There is no staff authentication or authorization.
- Card and wallet payments are demonstrations only.

## 9. Build and Run
Install Emscripten SDK and CMake. From the repository root:
```bash
cd cpp
emcmake cmake -S . -B build
cmake --build build
```
Copy the generated `build/cairo_bites_patterns.js` and `build/cairo_bites_patterns.wasm` into `cpp/`. Serve the repository through a local HTTP server (such as VS Code Live Server) and open `cpp-patterns.html`. Do not use the browser's `file://` protocol for the Wasm page.

## 10. Verification Plan and Status
The initial Emscripten build and Playwright browser smoke tests for all five patterns passed in GitHub Actions. The current integration branch extends those tests to the live customer checkout and dashboard flows; its end-to-end run is pending. The main branch post-merge publishing workflow successfully generated and committed the `.js` loader and `.wasm` binary. The extended suite verifies:
1. The Emscripten build completes and generates both loader and Wasm binary.
2. The browser loads the module without console or network errors.
3. Decorator returns base price plus the selected add-on.
4. Strategy displays the selected cash/card-demo/wallet-demo behavior.
5. Factory Method creates the requested food or drink type.
6. Observer returns notifications for both registered observers.
7. Singleton increments the count through the same manager instance.

## 11. Future Work
The next development phase should migrate the real customer ordering lifecycle and restaurant dashboard to call the C++/Wasm core, or expose the C++ core through a hosted backend. Production deployment, shared database storage, staff authentication, delivery integration, and real payment processing are separate future requirements.

## 12. Conclusion
Cairo Bites retains its web-based GUI and now includes a C++17 implementation of all five required Design Patterns exposed to the browser through a WebAssembly interface. The dedicated C++ lab is the current implementation scope; full workflow migration and runtime testing remain outstanding.
