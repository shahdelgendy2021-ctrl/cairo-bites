# Cairo Bites C++17 Design Patterns

The C++ implementation is compiled to WebAssembly (Wasm), allowing the existing web-based GUI to call C++ functions in the browser.

## Patterns implemented in C++
- **Decorator:** `MenuItemComponent`, `BaseMenuComponent`, and `AddOnDecorator` compose optional menu extras.
- **Strategy:** `PaymentStrategy` with cash, card-demo, and wallet-demo implementations.
- **Observer:** `OrderStatusSubject` notifies customer and dashboard observers.
- **Factory Method:** `MenuItemCreator`, `FoodItemCreator`, and `DrinkItemCreator`.
- **Singleton:** `RestaurantOrderManager` uses a function-local static instance.

## Build the browser module

Install and activate the Emscripten SDK (emsdk), then from the repository root run:

```bash
cd cpp
emcmake cmake -S . -B build
cmake --build build
```

Copy the generated `build/cairo_bites_patterns.js` and `build/cairo_bites_patterns.wasm` into the repository's `cpp/` directory (the HTML loads `cpp/cairo_bites_patterns.js`). The generated JavaScript loader and Wasm binary are build outputs and are intentionally not committed as source files.

Open the repository through a local HTTP server (for example VS Code Live Server), then open `cpp-patterns.html`. Do not use file:// because browsers restrict WebAssembly loading from local files.

## Important scope note

The C++/Wasm lab is an interactive demonstration of the five C++ pattern implementations. The existing legacy customer pages still contain their original JavaScript business logic; they are not yet fully migrated to call this C++ module. The GUI is web-based, while the pattern implementations in this lab are C++17. A complete production migration would route the live cart, checkout, and dashboard workflows through the C++ module or a C++ backend.
