import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Minus, Plus, ShoppingBag, X } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";

function CartDrawer({ open, onClose }) {
  const { cart, cartTotal, changeQuantity } = useCart();

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="cart-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            className="cart-drawer"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 26, stiffness: 240 }}
          >
            <div className="drawer-head">
              <h2>Your cart</h2>
              <button onClick={onClose} aria-label="Close cart"><X size={20} /></button>
            </div>
            {cart.length === 0 ? (
              <div className="empty-cart">
                <ShoppingBag size={27} />
                <h3>Your cart is empty</h3>
                <p>Bring a little nature home.</p>
                <button className="button primary" onClick={onClose}>Continue shopping</button>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map((item) => (
                    <div className="cart-item" key={item.id}>
                      <div className={`cart-thumb ${item.art}`}>
                        <img src={item.image} alt={item.name} />
                      </div>
                      <div>
                        <strong>{item.name}</strong>
                        <span>₹{item.price}</span>
                        <div className="quantity">
                          <button
                            onClick={() => changeQuantity(item.id, -1)}
                            aria-label="Decrease quantity"
                          >
                            <Minus size={12} />
                          </button>
                          {item.quantity}
                          <button
                            onClick={() => changeQuantity(item.id, 1)}
                            aria-label="Increase quantity"
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="cart-total">
                  <span>Subtotal</span>
                  <strong>₹{cartTotal}</strong>
                </div>
                <Link
                  to="/checkout"
                  className="button primary checkout"
                  onClick={onClose}
                >
                  Proceed to checkout <ArrowRight size={15} />
                </Link>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

export default CartDrawer;
