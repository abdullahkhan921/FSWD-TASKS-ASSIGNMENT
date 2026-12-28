# Lab 11: Component Architecture & State Management (Kaarigar E-Commerce Store)

**Muhammad Abdullah Khan · Roll No. 241921 · Full Stack Web Development**

This lab upgrades the **Kaarigar Pakistani Handicrafts E-Commerce Store** (built on the Lab 10 catalogue, per-customer cart, reviews, and order rules) into a modular **React + Vite** single-page application focused on **Component Architecture & State Management**.

> **Note:** `fswd-lab10` (NestJS + TypeORM + PostgreSQL API) and `fswd-lab11` (React Component & State Management Storefront) are kept strictly separate.

---

## Component Architecture

```text
<StoreProvider>                     ← Global Context API + useReducer + localStorage persistence
 └── <App />
      ├── <Navbar />                ← Tabs (Storefront / Orders / Admin), Role & Customer Switcher, Theme, Cart Badge
      ├── <HeroBanner />            ← Live Catalogue KPIs & Reset Demo State
      ├── <FilterBar />             ← Controlled inputs + lifted filter state (search, category, sort, maxPrice, inStock)
      ├── <ProductGrid />           ← Maps filtered crafts into presentational cards
      │    └── <ProductCard />      ← Reusable card with <CraftArtwork />, wishlist toggle, stock & cart qty
      ├── <OrdersPanel />           ← Order history (KG-1001+), cancel w/ stock restore, Admin status progression
      ├── <AdminPanel />            ← Role-guarded (x-role: admin) Create / Edit / Delete product CRUD
      ├── <CartDrawer />            ← Per-customer cart, qty steppers (1–10), free shipping bar (>= Rs. 5,000), Checkout form
      ├── <ProductDetailModal />    ← Product details + Reviews + Controlled review form (unique per customer)
      └── <ToastContainer />        ← Global toast notification stack
```

---

## State Management Highlights

| Concept | Implementation in `fswd-lab11` |
|---|---|
| **Global State (`Context API` + `useReducer`)** | `src/context/StoreContext.jsx` & `src/context/storeReducer.js` manage products, reviews, per-customer carts, orders, wishlist, session (`x-role` / `x-customer-id`), filters, theme, and toasts. |
| **Custom Hooks & Memoized Derived State** | `useFilteredProducts` (`useMemo`) computes average ratings, search, category, price, and sort; `useCartTotals` (`useMemo`) computes per-customer subtotal, free-shipping threshold (`>= Rs. 5,000`), and total. |
| **Lifted State & Props Down / Events Up** | `App.jsx` lifts filter, cart, and wishlist handlers and passes props down to `FilterBar`, `ProductGrid`, and `ProductCard`. |
| **Local Component State (`useState`)** | Controlled forms in `CartDrawer` (Checkout), `ProductDetailModal` (Reviews), and `AdminPanel` (Create/Edit Product) with inline validation. |
| **Side Effects (`useEffect`)** | Persists state to `localStorage`, syncs light/dark theme to `document.documentElement`, and probes the Lab 10 API (`http://localhost:3010/api`) with automatic fallback to local reducer state. |

---

## Run Locally

```bash
cd fswd-lab11
npm install
npm run dev       # Starts Vite dev server at http://localhost:5173
npm run build     # Verifies production bundle
```

If your **Lab 10** NestJS API is running on `http://localhost:3010/api`, `fswd-lab11` automatically detects it via the Vite `/api` proxy and switches the navbar badge to **`Live Lab 10 API`**. Otherwise, it runs seamlessly in **`Local State Store`** mode with the full seeded Kaarigar catalogue.
