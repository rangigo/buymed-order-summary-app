This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.


## Production page

I have deployed this project on Vercel and a live production app can be accessed on https://buymed-order-summary-app.vercel.app/

## App explanation
- I decided to use Tailwind for this app since the base template from create-next-app already included the set up for Tailwind and TypeScript. 
- Tailwind design philosophy follows mobile-first design. So it is a perfect match to support apps that need to be responsive on mobile, tablet and desktop.
-  For state management, it is quite straightforward:
   - ### Let's go over the simpler UI states:
     - `searchTerm`: controlled text input to search for a product. Used in `SearchBar`
     -  `selectedCategory`: selected category from `CategoryFilter`
     - `showCart`: controls the cart mobile overlay visibility. 
     - `filteredProducts`: show the current products filtered via `searchTerm` and `selectedCategory`.
     - `isCheckingOut`, `checkOutStatus`: handle the loading, error message state when `Checkout` button is pressed.
   - ### Now focus on the main business-logic state, which is `cart`
      - The `cart` state is a mapping from product id -> quantity (integers). It only stores reference to the product via id, and the quantity of the product. Not a full product object
      - `cart` is shaped this way because:
        1. We can keep product data from a single source of truth (in this case the `PRODUCTS` variable, which can come from a back-end for example). If you need to update the price, you only need to update it once without reaching for the `cart` state which is client only.
        2. We are only storing what changes on the UI only (quantities). We don't need to duplicate static data that already exists. (like product's prices, category, etc...)
        3. We can also prevent stale data, for example the prices could change by fetching new data from back-end. When this happens, cart items will be updated accordingly via the memo computing functions without the need to update the cart state.
      - Mutations are done via
        1. `updateQuantity(productId: number, amount: number)` which increments/decrements a product quantity:
            - removes the product from `Cart` state if quantity becomes 0 by using object rest and destructuring.
            - otherwise return a new cart object with updated quantity.
        2. `setQuantity(productId: number, amount: number)`
            - parse numeric amount input and constraint the amount limit to 0..99
            - update `Cart` state similar to `updateQuantity` (remove product if quantity is 0)
   - ### Last are the derived states
     - `cartItems` (computed with `useMemo`) converts the `cart` product id->qty map into an array of full product objects with additional `quantity` and `subtotal` fields by looking up product details from the data `PRODUCTS` variable.
     - `totalItems` and `grandTotal` are all computed from `cartItems` with `useMemo`
     - Derivation ensures the primary data source to display the cart items come from `cart` state, avoids duplicating product data across state.
- Component structure:
  - Pharmacy passes the state and handlers down as props:
    - `Header` is just a component with header title, with an optional `ShoppingCart` button that only visible on mobile. When click show the `OrderSummary` via `showCart` state.
    - `ProductCard` receives `product`, `quantity`, `onUpdateQuantity`, `onSetQuantity`.
    - `QuantityControl` is a controlled input: value comes from quantity prop; changes flow upward via `onIncrement`/`onDecrement`/`onChangeQuantity`.
    - `OrderSummary` receives `cartItems` and `grandTotal` to render the summary; the mobile overlay toggles with `showCart`; `isCheckingOut` is used to control the loading state of `Checkout` button, and `checkoutStatus` is for showing error/success message based on the API simulation request status. `orderId` is just there to show a simulation when a new order is created.; `onCheckout` handles the API simulation request upward.