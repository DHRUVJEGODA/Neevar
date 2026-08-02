import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ShoppingBag, Star, X } from "lucide-react";
import ProductPhoto from "../common/ProductPhoto";
import { useCart } from "../../context/CartContext";
import { useToast } from "../../context/ToastContext";

function QuickView({ product, onClose }) {
  const { addToCart } = useCart();
  const { showToast } = useToast();

  if (!product) return null;

  const handleAdd = () => {
    addToCart(product);
    showToast(`${product.name} added to your cart`);
    onClose();
  };

  return (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="quick-modal"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose} aria-label="Close quick view">
          <X size={20} />
        </button>
        <ProductPhoto product={product} className="modal-product-image" loading="eager" />
        <div className="modal-copy">
          <p className="eyebrow"><span /> {product.eyebrow}</p>
          <h2>{product.name}</h2>
          <div className="rating">
            <Star size={13} fill="currentColor" /> {product.rating}{" "}
            <span>({product.reviews} reviews)</span>
          </div>
          <p>
            {product.description ||
              "Pure, handcrafted, and thoughtfully made from natural cow dung to bring sacred tradition into a more conscious home."}
          </p>
          <div className="modal-price">
            <strong>₹{product.price}</strong>
            <del>₹{product.oldPrice}</del>
          </div>
          <button className="button primary" onClick={handleAdd}>
            Add to cart <ShoppingBag size={16} />
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default QuickView;
