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

The live menu-item customization, checkout calculations and validation, payment strategy selection, Singleton order numbering, dashboard menu-item factory, and order-status observer now call the C++/Wasm core through `js/cpp-core.js`. JavaScript continues to own the browser UI, localStorage persistence, and DOM rendering. This is not a server-side C++ backend: data remains browser-local, and there is no multi-user synchronization or authentication. Card and wallet remain demo-only.
