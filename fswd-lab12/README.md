# Lab 12: Full-Stack Integration — Connecting React Frontend to NestJS Backend (Kaarigar Store)

**Muhammad Abdullah Khan · Roll No. 241921 · Full Stack Web Development**

This lab upgrades the **Lab 11 React Component & State Management Storefront** into a **full-stack connected application** wired live to the **Kaarigar NestJS REST API** (`http://localhost:3010/api`).

> **Folder Separation:** `fswd-lab10`, `fswd-lab11`, and `fswd-lab12` are maintained in completely separate directories.

---

## Architecture (`fswd-lab12/`)

```text
fswd-lab12/
├── backend/       ← NestJS 11 REST API (port 3010, CORS + X-Request-Flow headers, 8 seeded crafts)
└── frontend/      ← React 18 + Vite 5 Storefront (port 5173, /api proxy -> http://localhost:3010)
```

---

## Live Frontend ↔ Backend API Endpoints Connected

| Feature | Frontend Action | Backend Endpoint | Headers |
|---|---|---|---|
| **Catalogue Search / Filter / Sort** | `FilterBar` → `refreshProducts()` | `GET /api/products?q=&category=&sort=&inStock=&maxPrice=` | — |
| **Product Reviews** | `ProductDetailModal` → `loadReviews()` / `addReview()` | `GET / POST /api/products/:id/reviews` | `x-role: customer`, `x-customer-id` |
| **Per-Customer Cart** | `ProductCard` & `CartDrawer` → `addToCart` / `updateCartQty` / `removeCartItem` | `GET / POST / PATCH / DELETE /api/cart/items` | `x-role: customer`, `x-customer-id` |
| **Checkout & Orders** | `CartDrawer` & `OrdersPanel` → `placeOrder` / `cancelOrder` / `updateOrderStatus` | `POST / GET /api/orders`, `POST /api/orders/:id/cancel`, `PATCH /api/orders/:id/status` | `x-role: customer \| admin` |
| **Admin Product CRUD** | `AdminPanel` → `createProduct` / `updateProduct` / `deleteProduct` | `POST / PATCH / DELETE /api/products/:id` | `x-role: admin` |

Every request displays real-time feedback in the **Live API Connection & Request Trace Bar** (`ApiTraceBar.jsx`), including HTTP status, `X-Response-Time`, and NestJS `X-Request-Flow` headers.

---

## How to Run Both Services

### 1. Start the Backend API (Terminal 1)
```bash
cd fswd-lab12/backend
npm install
npm start         # Builds & runs NestJS API on http://localhost:3010/api
```

### 2. Start the React Frontend (Terminal 2)
```bash
cd fswd-lab12/frontend
npm install
npm run dev       # Starts Vite dev server on http://localhost:5173 (proxied to /api)
```

### 3. Run Backend Integration Tests
```bash
cd fswd-lab12/backend
npm test
```
