# 🌿 Neevar — Full-Stack E-Commerce Platform

> *From Nature, Back to Nature* — Handcrafted organic cow dung products for spirituality, sustainability, and mindful living.

---

## 🏗️ Project Architecture

```
neevar/
├── client/         → React + Vite frontend
└── server/         → Node.js + Express + MongoDB backend
```

---

## ⚡ Quick Start

### 1. Setup Environment
```bash
# Copy the env example
cp server/.env.example server/.env
# Edit server/.env with your MongoDB URI, JWT secret, etc.
```

### 2. Install Dependencies
```bash
# Install both client and server
cd client && npm install
cd ../server && npm install
```

### 3. Run Development Servers
```bash
# Terminal 1 — Frontend (http://localhost:5173)
cd client && npm run dev

# Terminal 2 — Backend (http://localhost:5000)
cd server && npm run dev
```

---

## 🎨 Frontend (`/client`)

| Technology | Purpose |
|---|---|
| React 18 | UI framework |
| Vite 6 | Build tool & dev server |
| React Router DOM | Multi-page routing |
| Framer Motion | Animations |
| Lucide React | Icons |
| Axios | API calls |
| Context API | Global state |

### Folder Structure
```
client/src/
├── components/
│   ├── common/        → Logo, SectionTitle, ProductPhoto, CountUp, TrustBar
│   ├── layout/        → Header, Footer, CartDrawer
│   └── ui/            → ProductCard, QuickView, Newsletter, Toast
├── context/           → CartContext, WishlistContext, AuthContext, ToastContext
├── data/              → products.js, categories.js, constants.js
├── pages/
│   ├── Landing.jsx    → Brand homepage (current design, preserved)
│   ├── Shop.jsx       → Full product catalogue
│   ├── ProductDetail.jsx
│   ├── Wishlist.jsx
│   ├── Checkout.jsx   → 3-step checkout
│   ├── Orders.jsx
│   ├── Profile.jsx
│   ├── About.jsx
│   ├── Contact.jsx
│   ├── Blog.jsx
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── NotFound.jsx
│   └── Admin/
│       ├── AdminLayout.jsx
│       ├── Dashboard.jsx
│       ├── AdminProducts.jsx
│       └── AdminOrders.jsx
├── services/          → axios API wrappers (auth, products, orders, etc.)
├── utils/             → animations.js
├── App.jsx            → Router shell
└── main.jsx           → Entry point + providers
```

### Pages & Routes
| Route | Page |
|---|---|
| `/` | Landing (brand homepage) |
| `/shop` | Shop all products |
| `/product/:id` | Product detail |
| `/wishlist` | Saved products |
| `/checkout` | 3-step checkout |
| `/orders` | Order history |
| `/profile` | User account |
| `/about` | Brand story |
| `/contact` | Contact form |
| `/blog` | Journal |
| `/login` | Login |
| `/register` | Register |
| `/admin` | Admin dashboard |
| `/admin/products` | Manage products |
| `/admin/orders` | Manage orders |

---

## 🛠️ Backend (`/server`)

| Technology | Purpose |
|---|---|
| Node.js + Express | Server framework |
| MongoDB + Mongoose | Database |
| JWT + bcryptjs | Authentication |
| Cloudinary | Image storage |
| Helmet + Rate Limit | Security |
| Morgan | Logging |

### API Endpoints
```
POST   /api/v1/auth/register
POST   /api/v1/auth/login
POST   /api/v1/auth/logout
GET    /api/v1/auth/me
POST   /api/v1/auth/forgot-password
PUT    /api/v1/auth/reset-password/:token

GET    /api/v1/products          (search, filter, sort, paginate)
GET    /api/v1/products/:id
POST   /api/v1/products          (admin)
PUT    /api/v1/products/:id      (admin)
DELETE /api/v1/products/:id      (admin)
POST   /api/v1/products/:id/reviews

GET    /api/v1/categories
POST   /api/v1/categories        (admin)
PUT    /api/v1/categories/:id    (admin)
DELETE /api/v1/categories/:id    (admin)

POST   /api/v1/orders
GET    /api/v1/orders/myorders
GET    /api/v1/orders/:id
PUT    /api/v1/orders/:id/pay
PUT    /api/v1/orders/:id/status (admin)
GET    /api/v1/orders            (admin)

GET    /api/v1/users/profile
PUT    /api/v1/users/profile
PUT    /api/v1/users/change-password
POST   /api/v1/users/addresses
DELETE /api/v1/users/addresses/:id
GET    /api/v1/users/wishlist
POST   /api/v1/users/wishlist/:productId

POST   /api/v1/coupons/validate
GET    /api/v1/coupons           (admin)
POST   /api/v1/coupons           (admin)

GET    /api/v1/health
```

### Database Models
- **User** — auth, addresses, wishlist, JWT methods
- **Product** — images (Cloudinary), variants, specs, embedded reviews
- **Category** — slug, parent (sub-categories), icon
- **Order** — items, address, payment, coupon, status history
- **Coupon** — percentage/fixed, usage limits, expiry

---

## 🌱 Environment Variables (`server/.env`)

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/neevar
JWT_SECRET=your_secret_here
JWT_EXPIRE=30d
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
CLIENT_URL=http://localhost:5173
```

---

## 🎯 Design System

| Token | Value |
|---|---|
| Primary | `#244a35` (deep forest green) |
| Gold | `#c79a4b` |
| Cream | `#fbf8f1` |
| Serif | Libre Baskerville |
| Sans | DM Sans |

---

*Made with reverence in India 🙏*
