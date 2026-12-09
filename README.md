# Cairo Bites – Food Ordering and Restaurant Management System

Cairo Bites is a responsive food-ordering and restaurant-management web application focused on traditional Egyptian cuisine. Customers can explore the menu, view item details, customize selected meals, add products to a cart, enter delivery information, and place an order. A separate restaurant dashboard allows staff to review locally stored orders and update their status.

**Course project:** Software Design Patterns  
**Technology:** HTML5, CSS3, Vanilla JavaScript (ES6+), browser localStorage

## Project Team

| Name | Student ID |
|---|---|
| Salma Mohammed | 192200198 |
| Habiba Saad Salem | 192300005 |
| Farah Tamer | 192200073 |
| Nancy Mohammed | 192200204 |
| Shahd Ismail | 192300203 |

## Main Features

### Customer side
- Browse appetizers, main dishes, drinks, and desserts.
- View item details, ratings, and nutrition information.
- Add menu items to the cart and change quantities.
- Customize menu items with add-ons such as extra cheese, sauce, and toppings.
- Enter delivery details and choose a payment demonstration.
- Keep the cart between page visits using localStorage.

### Restaurant side
- Open the Restaurant Dashboard at `admin.html`.
- View orders created in the current browser.
- Update order status: Pending, Preparing, Ready, Delivered, or Cancelled.
- Create food or drink menu items through the dashboard; saved items appear in the customer menu after reloading in the same browser.

> **Prototype note:** The project currently stores cart and restaurant order data in the browser's localStorage. Orders and custom menu items are not synchronized between different devices or users. The dashboard can refresh from another tab in the same browser. There is no staff authentication. Card and mobile-wallet payment options are demonstrations only; no real payment is processed.

## Design Patterns Applied

The project applies five patterns from the course:

| Pattern | Implementation | Where it is used |
|---|---|---|
| Decorator | `MenuItemDecorator`, `AddOnDecorator` | Wraps a menu item with optional extras and extends its price |
| Strategy | `PaymentStrategy`, `CashPaymentStrategy`, `CardDemoPaymentStrategy`, `WalletDemoPaymentStrategy`, `PaymentProcessor` | Selects interchangeable payment behavior at checkout |
| Observer | `OrderStatusSubject`, `CustomerOrderObserver`, `RestaurantDashboardObserver` | Notifies listeners when restaurant staff update an order status |
| Factory Method | `MenuItemCreator`, `FoodItemCreator`, `DrinkItemCreator` | Creates the appropriate concrete menu-item type |
| Singleton | `RestaurantOrderManager` | Provides one shared order manager instance in the browser runtime |

### Why these patterns?
- **Decorator** avoids creating a separate subclass for every combination of meal extras.
- **Strategy** separates payment behavior from the checkout workflow.
- **Observer** allows multiple parts of the application to react to order-status changes without tightly coupling them.
- **Factory Method** separates menu-product creation from the code requesting a product.
- **Singleton** centralizes access to the restaurant's local order collection.

## Pages

- `index.html` – Home page.
- `menu.html` – Browse and filter the menu.
- `item.html` – View item details and customize an item.
- `checkout.html` – Review the cart, enter delivery information, and select a demo payment method.
- `admin.html` – Restaurant dashboard for order-status management and menu-item creation.
- `team.html` – Project team members.

## Project Structure

```
cairo-bites/
├── index.html
├── menu.html
├── item.html
├── checkout.html
├── admin.html
├── team.html
├── css/
│   └── style.css
├── js/
│   ├── classes.js
│   ├── design-patterns.js
│   ├── main.js
│   ├── menu.js
│   ├── item.js
│   ├── checkout.js
│   ├── admin.js
│   └── team.js
├── docs/
│   ├── PROJECT-REPORT.md
│   └── uml-class-diagram.mmd
├── images/
└── README.md
```

## How to Run

1. Clone or download this repository.
2. Open `index.html` in a modern browser, or run it using the VS Code Live Server extension.
3. Browse the menu and add items to the cart.
4. Open the checkout page, fill in the required delivery details, and choose a payment demonstration.
5. Open `admin.html` in the **same browser** to view the order and update its status.

## Course Documentation

- [Project Report](docs/PROJECT-REPORT.md)
- [UML Class Diagram](docs/uml-class-diagram.mmd)

## Existing OOP Concepts

The original application also demonstrates encapsulation, inheritance, and polymorphism in `js/classes.js`. These are object-oriented programming concepts and complement the design patterns implemented for the course project.

## Manual Verification Checklist

- [ ] Add a base item and a customized version; confirm separate cart lines.
- [ ] Change quantities and confirm subtotal and the 15 EGP delivery fee.
- [ ] Place an order and confirm it appears in the dashboard.
- [ ] Test cash, card-demo, and wallet-demo checkout messages.
- [ ] Update order status and confirm the Observer refreshes the dashboard.
- [ ] Open customer checkout and dashboard in separate tabs; confirm storage updates refresh the dashboard.
- [ ] Create a food item and a drink item; reload the customer menu and confirm both appear in their categories.
- [ ] Try invalid item names/prices and confirm they are rejected.
- [ ] Reload pages and confirm cart and orders persist in the same browser.

These are manual checks to perform; they are not claimed as completed automated/browser tests.

## Future Improvements

A production version would require a backend API and database for shared orders, authentication and authorization for restaurant staff, persistent menu management, delivery integration, and a real payment provider.

© Cairo Bites – Software Design Patterns Course Project.
