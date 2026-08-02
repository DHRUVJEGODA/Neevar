import React, { lazy, Suspense, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import CartDrawer from "./components/layout/CartDrawer";
import Toast from "./components/ui/Toast";
import PrivateRoute from "./components/common/PrivateRoute";

// ── Public Pages ──
const Landing       = lazy(() => import("./pages/Landing"));
const Shop          = lazy(() => import("./pages/Shop"));
const ProductDetail = lazy(() => import("./pages/ProductDetail"));
const About         = lazy(() => import("./pages/About"));
const Contact       = lazy(() => import("./pages/Contact"));
const Blog          = lazy(() => import("./pages/Blog"));
const NotFound      = lazy(() => import("./pages/NotFound"));

// ── Auth Pages (no header/footer) ──
const Login    = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));

// ── Protected Pages ──
const Wishlist  = lazy(() => import("./pages/Wishlist"));
const Checkout  = lazy(() => import("./pages/Checkout"));
const Orders    = lazy(() => import("./pages/Orders"));
const Profile   = lazy(() => import("./pages/Profile"));

// ── Admin Pages (no header/footer, own layout) ──
const AdminLayout    = lazy(() => import("./pages/Admin/AdminLayout"));
const Dashboard      = lazy(() => import("./pages/Admin/Dashboard"));
const AdminProducts  = lazy(() => import("./pages/Admin/AdminProducts"));
const AdminOrders    = lazy(() => import("./pages/Admin/AdminOrders"));
const AdminCustomers = lazy(() => import("./pages/Admin/AdminCustomers"));
const AdminCoupons   = lazy(() => import("./pages/Admin/AdminCoupons"));
const AdminAnalytics = lazy(() => import("./pages/Admin/AdminAnalytics"));

function PageLoader() {
  return (
    <div className="page-loader">
      <div className="page-loader-leaf">❧</div>
    </div>
  );
}

const AUTH_PATHS  = ["/login", "/register", "/forgot-password"];
const ADMIN_PATHS = ["/admin"];

function App() {
  const [cartOpen, setCartOpen] = useState(false);
  const location = useLocation();

  const isAuthPage  = AUTH_PATHS.some((p)  => location.pathname.startsWith(p));
  const isAdminPage = ADMIN_PATHS.some((p) => location.pathname.startsWith(p));
  const showLayout  = !isAuthPage && !isAdminPage;

  return (
    <>
      {showLayout && <Header onOpenCart={() => setCartOpen(true)} />}

      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* ── Public ── */}
          <Route path="/"            element={<Landing />} />
          <Route path="/shop"        element={<Shop />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/about"       element={<About />} />
          <Route path="/contact"     element={<Contact />} />
          <Route path="/blog"        element={<Blog />} />
          <Route path="/blog/:slug"  element={<Blog />} />

          {/* ── Auth ── */}
          <Route path="/login"    element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* ── Protected ── */}
          <Route path="/wishlist" element={<PrivateRoute><Wishlist /></PrivateRoute>} />
          <Route path="/checkout" element={<PrivateRoute><Checkout /></PrivateRoute>} />
          <Route path="/orders"   element={<PrivateRoute><Orders /></PrivateRoute>} />
          <Route path="/profile"  element={<PrivateRoute><Profile /></PrivateRoute>} />

          {/* ── Admin (nested, admin-only) ── */}
          <Route path="/admin" element={<PrivateRoute adminOnly><AdminLayout /></PrivateRoute>}>
            <Route index           element={<Dashboard />} />
            <Route path="products" element={<AdminProducts />} />
            <Route path="orders"   element={<AdminOrders />} />
            <Route path="customers" element={<AdminCustomers />} />
            <Route path="coupons"  element={<AdminCoupons />} />
            <Route path="analytics" element={<AdminAnalytics />} />
          </Route>

          {/* ── 404 ── */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>

      {showLayout && <Footer />}

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      <Toast />
    </>
  );
}

export default App;
