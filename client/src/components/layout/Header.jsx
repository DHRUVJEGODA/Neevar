import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  CircleUserRound,
  Heart,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  Search,
  ShoppingBag,
  User,
  X,
} from "lucide-react";
import Logo from "../common/Logo";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";

function Header({ onOpenCart }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef(null);
  const { cartCount } = useCart();
  const { user, isLoggedIn, isAdmin, logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", update);
    update();
    return () => window.removeEventListener("scroll", update);
  }, []);

  // Close user dropdown on outside click
  useEffect(() => {
    const handleClick = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const closeMenu = () => setOpen(false);

  const handleLogout = async () => {
    await logout();
    setUserMenuOpen(false);
    showToast("You've been signed out.");
    navigate("/");
  };

  return (
    <>
      <div className="announcement">
        <span>Free shipping on orders above ₹799</span>
        <span>100% Organic • Handmade • Biodegradable</span>
      </div>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <Logo />
        <nav className="desktop-nav" aria-label="Main navigation">
          <NavLink to="/shop">Shop <ChevronDown size={13} /></NavLink>
          <NavLink to="/about">Our Story</NavLink>
          <a href="/#impact">Our Impact</a>
          <NavLink to="/blog">Journal</NavLink>
        </nav>
        <div className="header-actions">
          <Link to="/shop" aria-label="Search"><Search size={19} /></Link>
          <Link className="desktop-icon" to="/wishlist" aria-label="Wishlist">
            <Heart size={19} />
          </Link>

          {/* User menu */}
          <div className="user-menu-wrap desktop-icon" ref={userMenuRef}>
            <button
              onClick={() => isLoggedIn ? setUserMenuOpen((v) => !v) : navigate("/login")}
              aria-label="Account"
              className="user-menu-trigger"
            >
              {isLoggedIn ? (
                <span className="user-avatar">{user?.name?.[0]?.toUpperCase()}</span>
              ) : (
                <CircleUserRound size={19} />
              )}
            </button>
            <AnimatePresence>
              {userMenuOpen && (
                <motion.div
                  className="user-dropdown"
                  initial={{ opacity: 0, y: 8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.97 }}
                  transition={{ duration: 0.15 }}
                >
                  <div className="user-dropdown-header">
                    <strong>{user?.name}</strong>
                    <span>{user?.email}</span>
                  </div>
                  <Link to="/profile" onClick={() => setUserMenuOpen(false)}>
                    <User size={14} /> My Profile
                  </Link>
                  <Link to="/orders" onClick={() => setUserMenuOpen(false)}>
                    <Package size={14} /> My Orders
                  </Link>
                  <Link to="/wishlist" onClick={() => setUserMenuOpen(false)}>
                    <Heart size={14} /> Wishlist
                  </Link>
                  {isAdmin && (
                    <Link to="/admin" onClick={() => setUserMenuOpen(false)} className="admin-link">
                      <LayoutDashboard size={14} /> Admin Panel
                    </Link>
                  )}
                  <button onClick={handleLogout} className="dropdown-logout">
                    <LogOut size={14} /> Sign out
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button onClick={onOpenCart} aria-label={`Cart with ${cartCount} items`}>
            <ShoppingBag size={19} />
            {cartCount > 0 && <span className="cart-bubble">{cartCount}</span>}
          </button>
          <button className="menu-button" onClick={() => setOpen(true)} aria-label="Open menu">
            <Menu size={22} />
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 24, stiffness: 220 }}
          >
            <div className="mobile-menu-top">
              <Logo />
              <button onClick={closeMenu} aria-label="Close menu"><X /></button>
            </div>
            <nav>
              <NavLink to="/shop" onClick={closeMenu}>Shop</NavLink>
              <NavLink to="/about" onClick={closeMenu}>Our Story</NavLink>
              <a href="/#impact" onClick={closeMenu}>Our Impact</a>
              <NavLink to="/blog" onClick={closeMenu}>Journal</NavLink>
              <NavLink to="/wishlist" onClick={closeMenu}>Wishlist</NavLink>
              {isLoggedIn ? (
                <>
                  <NavLink to="/profile" onClick={closeMenu}>My Profile</NavLink>
                  <NavLink to="/orders" onClick={closeMenu}>My Orders</NavLink>
                  {isAdmin && <NavLink to="/admin" onClick={closeMenu}>Admin Panel</NavLink>}
                  <button
                    onClick={() => { handleLogout(); closeMenu(); }}
                    style={{ background: "none", border: "none", color: "var(--green-700)", fontWeight: 700, cursor: "pointer", padding: "14px 0", textAlign: "left" }}
                  >
                    Sign out
                  </button>
                </>
              ) : (
                <NavLink to="/login" onClick={closeMenu}>Login / Register</NavLink>
              )}
            </nav>
            <p>Mindful living, made sacred.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Header;
