# Classic Opticals

A complete, production-ready e-commerce website for a real optical shop — customer storefront
+ secure admin dashboard — built as a MERN stack application (MongoDB, Express, React, Node.js).

---

## 1. Tech Stack & Why

| Layer | Choice | Why |
|---|---|---|
| Frontend | **React 18 + Vite** | Fast dev server, component reuse across storefront/admin, huge ecosystem. Vite gives instant HMR and a lean production build. |
| Styling | **Tailwind CSS** | Utility-first = consistent spacing/color system (design tokens), fast to build responsive layouts without fighting a CSS framework's opinions. |
| Routing | **React Router v6** | Standard SPA routing; nested routes used for the admin dashboard shell. |
| Backend | **Node.js + Express** | Lightweight, unopinionated REST API framework; same language as the frontend (JS everywhere), huge middleware ecosystem (helmet, multer, cors). |
| Database | **MongoDB + Mongoose** | Product catalog data (variable attributes, images arrays, nested category refs) fits a flexible document model well. Mongoose adds schema validation, virtuals (e.g. computed `finalPrice`), and indexes on top of it. |
| Auth | **JWT (jsonwebtoken) + bcrypt** | Stateless auth is simple to scale and secure for a single-admin-role dashboard. Passwords are always hashed with bcrypt, never stored in plain text. |
| File uploads | **Multer** | Handles multipart product image uploads straight to disk (swap to S3/Cloudinary in production by changing the storage engine only). |
| Security | **Helmet, express-rate-limit, CORS** | Sets safe HTTP headers, throttles login/API abuse, restricts cross-origin access to the known frontend origin. |

**Why not Next.js?** Next.js is a great choice too (and works well here if you want SSR/SEO out
of the box). This project uses a separate Vite SPA + Express API instead because it keeps the
storefront and admin dashboard as one simple, framework-light React app, and the API is easy to
reuse for a future mobile app. If SEO on product pages is critical, consider migrating the
frontend to Next.js later — the API layer doesn't need to change.

---

## 2. Folder Structure

```
classic-opticals/
├── backend/
│   ├── config/
│   │   └── db.js                  # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js      # admin login
│   │   ├── productController.js   # product CRUD + storefront queries
│   │   ├── categoryController.js  # category CRUD
│   │   └── reviewController.js    # reviews + rating aggregation
│   ├── middleware/
│   │   ├── authMiddleware.js      # JWT verification (protect routes)
│   │   └── uploadMiddleware.js    # Multer image upload config
│   ├── models/
│   │   ├── Admin.js
│   │   ├── Category.js
│   │   ├── Product.js
│   │   └── Review.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── productRoutes.js
│   │   ├── categoryRoutes.js
│   │   └── reviewRoutes.js
│   ├── seed/
│   │   └── seedAdmin.js           # creates the first admin + starter categories
│   ├── uploads/products/          # uploaded product images (served statically)
│   ├── utils/
│   │   └── generateToken.js
│   ├── .env.example
│   ├── package.json
│   └── server.js                  # Express app entry point
│
├── frontend/
│   ├── src/
│   │   ├── components/            # Navbar, Footer, Banner, ProductCard, StarRating,
│   │   │                            ReviewForm, ReviewList, CategoryFilter, SearchSortBar,
│   │   │                            ProtectedRoute
│   │   ├── context/                # AuthContext (admin session), CartContext
│   │   ├── pages/
│   │   │   ├── Home.jsx, Shop.jsx, ProductDetail.jsx, Cart.jsx, NotFound.jsx
│   │   │   ├── AdminLogin.jsx, AdminDashboard.jsx
│   │   │   └── admin/ManageProducts.jsx, ProductForm.jsx, ManageCategories.jsx, ManageReviews.jsx
│   │   ├── services/api.js         # single Axios client, all API calls
│   │   ├── App.jsx                 # routes
│   │   ├── main.jsx                # entry point
│   │   └── index.css               # Tailwind + design tokens
│   ├── index.html
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── package.json
│
└── README.md (this file)
```

---

## 3. Database Schema (MongoDB / Mongoose)

**Admin**: `name, email (unique), password (hashed), role [admin|superadmin]`

**Category**: `name (unique), slug (unique), description`

**Product**:
`name, description, frameType [Full Rim|Half Rim|Rimless], material, gender [Men|Women|Unisex|Kids],
price, discountPercent (0-90), category (ref Category), images[] (admin-uploaded only), stock,
sku, isFeatured, isActive, ratingAverage, ratingCount`
— `finalPrice` and `inStock` are computed **virtuals** (never stored, always in sync with price/discount/stock).

**Review**: `product (ref Product), name, rating (1-5), comment, isApproved`
— submitting a review recalculates the parent product's `ratingAverage`/`ratingCount` automatically via
a MongoDB aggregation, so the storefront always shows a live, accurate average.

All product photos, prices, discounts, stock, and descriptions are **entirely database-driven** —
nothing is hardcoded in the frontend. An admin who hasn't uploaded a photo yet sees a neutral
placeholder icon, never a stand-in stock photo or fake price.

---

## 4. API Reference

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/api/auth/login` | Public (rate-limited) | Admin login → JWT |
| GET | `/api/auth/me` | Admin | Current admin profile |
| GET | `/api/products` | Public | List products — supports `search, category, gender, minPrice, maxPrice, sort, page, limit` |
| GET | `/api/products/featured` | Public | Homepage featured picks |
| GET | `/api/products/:id` | Public | Product detail |
| GET | `/api/products/admin/all` | Admin | All products incl. hidden ones |
| POST | `/api/products` | Admin | Create product (multipart, up to 5 images) |
| PUT | `/api/products/:id` | Admin | Update product / add or remove images |
| DELETE | `/api/products/:id` | Admin | Soft-hide (`?hard=true` = permanent delete) |
| GET | `/api/categories` | Public | List categories |
| POST/PUT/DELETE | `/api/categories/:id?` | Admin | Manage categories |
| GET | `/api/products/:productId/reviews` | Public | Reviews for a product |
| POST | `/api/products/:productId/reviews` | Public | Submit a review (name, rating 1-5, comment) |
| GET | `/api/reviews/admin/all` | Admin | Moderate all reviews |
| DELETE | `/api/reviews/:id` | Admin | Remove a review |

---

## 5. Local Setup

### Prerequisites
- Node.js 18+
- MongoDB running locally, or a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster

### Backend

```bash
cd backend
cp .env.example .env        # then edit MONGO_URI, JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD
npm install
npm run seed:admin          # creates your first admin login + starter categories
npm run dev                 # starts API on http://localhost:5000
```

### Frontend

```bash
cd frontend
npm install
npm run dev                 # starts site on http://localhost:5173
```

Visit `http://localhost:5173` for the storefront and `http://localhost:5173/admin/login` for the
dashboard, using the `ADMIN_EMAIL` / `ADMIN_PASSWORD` you set in `backend/.env`.

**First steps in the dashboard:** add a category (if you want more than the four seeded ones),
then add your first product with real photos, price, and stock — it appears on the storefront
instantly, no code changes or redeploys needed.

---

## 6. Security Notes

- Admin passwords are hashed with bcrypt (12 salt rounds) — never stored or logged in plain text.
- Admin routes require a valid JWT (`Authorization: Bearer <token>`); tokens expire after 7 days by default.
- Login is rate-limited (10 attempts / 15 min) to slow brute-force attempts.
- All API traffic is rate-limited (300 req / 15 min) to blunt scraping/abuse.
- `helmet` sets safe security headers; CORS is locked to `CLIENT_URL`.
- Product image uploads are restricted to JPEG/PNG/WebP, 5MB max, 5 files max per product.
- Change `JWT_SECRET` and the seeded admin password before deploying — never use the example values in production.

---

## 7. Deployment Notes

- **Backend**: deploy to Render, Railway, Fly.io, or a VPS. Set the env vars from `.env.example`
  (use a real MongoDB Atlas URI and a long random `JWT_SECRET`). For production image storage at
  scale, swap Multer's disk storage for an S3/Cloudinary storage engine — the rest of the code
  (`req.files` handling) stays the same.
- **Frontend**: `npm run build` produces a static `dist/` folder — deploy to Vercel, Netlify, or
  any static host. Set `VITE_API_URL` to your deployed backend's URL.
- **Database**: use MongoDB Atlas for a managed, backed-up production database.
- Add a real payment gateway (Razorpay, Stripe, etc.) in `frontend/src/pages/Cart.jsx`'s
  `handleCheckout` before taking real orders — the current checkout is a placeholder that clears
  the cart, ready for you to wire up payment + order persistence.

---

## 8. Feature Checklist

- [x] Responsive homepage: banner, nav, categories, featured products, footer
- [x] Product cards: name, description, price, optional discount, availability, Buy Now + Add to Cart
- [x] All images/prices/discounts are 100% admin-managed via the database — nothing hardcoded
- [x] Review system: 1–5 star rating, name, comment, dynamically computed average rating
- [x] Secure admin login (JWT + bcrypt + rate limiting)
- [x] Admin dashboard: create/edit/delete products, images, prices, categories, stock, review moderation
- [x] All content changes reflect on the storefront instantly (no code edits/redeploys)
- [x] Search, category filters, price sorting, pagination
- [x] Responsive design, hover effects, smooth animations, accessible focus states
- [x] SEO meta tags per page (via `react-helmet-async`)
- [x] Clean, modular, commented code with a professional folder structure
