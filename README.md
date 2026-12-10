# Cairo Bites – Food Ordering and Restaurant Management System

Cairo Bites is a responsive Egyptian food ordering website with a customer GUI, restaurant dashboard, and a separate C++17/WebAssembly Design Patterns Lab.

**GUI:** HTML5, CSS3, Vanilla JavaScript. **C++ implementation:** C++17 compiled with Emscripten to WebAssembly.

## Team
| Name | Student ID |
|---|---|
| Salma Mohammed | 192200198 |
| Habiba Saad Salem | 192300005 |
| Farah Tamer | 192200073 |
| Nancy Mohammed | 192200204 |
| Shahd Ismail | 192300203 |

## C++ Design Patterns
- **Decorator:** `MenuItemComponent`, `BaseMenuComponent`, `AddOnDecorator` — cheese (+20 EGP), sauce (+10 EGP), toppings (+15 EGP).
- **Strategy:** `PaymentStrategy`, `CashPayment`, `CardDemoPayment`, `WalletDemoPayment`.
- **Observer:** `OrderStatusSubject`, `CustomerObserver`, `DashboardObserver`.
- **Factory Method:** `MenuItemCreator`, `FoodItemCreator`, `DrinkItemCreator`.
- **Singleton:** `RestaurantOrderManager` with a function-local static instance.

The interactive web GUI is `cpp-patterns.html`; C++ source is `cpp/cairo_bites_patterns.cpp`; JavaScript-to-Wasm adapter is `js/cpp-patterns-demo.js`.

## Important scope
The browser app now loads the C++17/WebAssembly core on the menu, item, checkout, and restaurant dashboard pages. Live customer interactions call C++ for add-on pricing (Decorator), customer/menu validation, cart line and order totals, payment strategy selection, order sequence (Singleton), menu item creation (Factory Method), and order-status notifications (Observer). JavaScript still handles the DOM, browser localStorage persistence, and rendering. This is a C++ business-logic integration, not a C++ backend: orders and custom menu items remain local to the browser, there is no cross-device synchronization or staff authentication, and card/wallet payments are demo-only.

## Build C++ WebAssembly
Install Emscripten SDK and CMake, then from the repository root:
```bash
cd cpp
emcmake cmake -S . -B build
cmake --build build
```
Copy `build/cairo_bites_patterns.js` and `build/cairo_bites_patterns.wasm` into `cpp/`. Serve the repository over HTTP (for example VS Code Live Server) and open `cpp-patterns.html`; do not use `file://`. See [C++ build notes](cpp/README.md).

## Pages
`index.html` home · `menu.html` menu · `item.html` item details · `checkout.html` checkout · `admin.html` dashboard · `team.html` team · `cpp-patterns.html` C++ patterns lab.

## Documentation
- [Project Report](docs/PROJECT-REPORT.md)
- [UML Class Diagram](docs/uml-class-diagram.mmd)

## Verification
The C++/Wasm build and initial five-pattern Playwright browser suite passed in GitHub Actions. The extended end-to-end suite for customized customer checkout and dashboard status updates is being run for the current integration branch. The post-merge asset publishing workflow has also successfully generated and committed the browser loader and Wasm binary.

© Cairo Bites – Software Design Patterns Course Project.
