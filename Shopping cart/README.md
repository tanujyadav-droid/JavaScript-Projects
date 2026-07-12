# Shopping Cart App 🛒

A simple e-commerce style shopping cart built with vanilla JavaScript. Add products to your cart, increase/decrease quantity, remove items, and checkout — all with cart data saved in localStorage so it doesn't reset on refresh.

## Features

- Product listing with "Add to cart" buttons
- Increase / decrease item quantity right from the cart
- Remove items from cart
- Auto-updating total price
- "Your cart is empty" message when there's nothing in the cart
- Cart persists using localStorage (so refreshing the page doesn't wipe it)
- Checkout button that clears the cart

## Tech Used

- HTML5
- CSS3 (flexbox, box-shadow based card UI)
- JavaScript (event delegation, localStorage, DOM manipulation)

## How to run it

1. Clone or download this repo
2. Open `index.html` in your browser
3. Add products to the cart and play around with quantity/checkout

## How it works (quick overview)

- Products are stored in a `productArray` and rendered dynamically on load
- When you click "Add to cart", it either pushes a new item into `CartItemsArray` or bumps the quantity if it's already there
- Cart is re-rendered every time something changes, and synced to localStorage via `SetLocalStorage()`
- Total is recalculated in `calculateTotal()` every time cart changes

## Known issues / things to improve

- Quantity buttons currently rely on product id math (`id - 1` / `id + 1`) to figure out which item to update — works for now but it's a bit fragile, planning to switch to `data-id` attributes properly
- No real backend, this is all front-end only for practice
- Product images aren't added yet, just text for now

## To-do

- [ ] Add product images
- [ ] Clean up the increase/decrease button logic (use data attributes instead of id math)
- [ ] Add a proper checkout confirmation modal instead of `alert()`
- [ ] Maybe add quantity input field instead of just +/- buttons

---
Built this to practice DOM manipulation, event delegation and localStorage.
