import React from "react";
import { motion } from "framer-motion";
import { Heart, ShoppingBag, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";
import ProductPhoto from "../common/ProductPhoto";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import { useToast } from "../../context/ToastContext";
import { reveal } from "../../utils/animations";

function ProductCard({ product, onQuickView }) {
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleAddToCart = () => {
    addToCart(product);
    showToast(`${product.name} added to your cart`);
  };

  return (
    <motion.article
      className="product-card"
      layout
      variants={reveal}
      initial="hidden"
      animate="visible"
      exit="hidden"
    >
      <ProductPhoto product={product}>
        <span className="product-label">{product.eyebrow}</span>
        <button
          className={`wish-button ${isWishlisted(product.id) ? "active" : ""}`}
          onClick={() => toggleWishlist(product.id)}
          aria-label={`${isWishlisted(product.id) ? "Remove from" : "Add to"} wishlist`}
        >
          <Heart size={16} fill={isWishlisted(product.id) ? "currentColor" : "none"} />
        </button>
        <button className="quick-view" onClick={() => onQuickView(product)}>
          Quick view
        </button>
      </ProductPhoto>
      <div className="product-info">
        <div className="product-meta">
          <div className="rating">
            <Star size={13} fill="currentColor" /> {product.rating}{" "}
            <span>({product.reviews})</span>
          </div>
          <span>{product.category}</span>
        </div>
        <h3
          style={{ cursor: "pointer" }}
          onClick={() => navigate(`/product/${product.id}`)}
        >
          {product.name}
        </h3>
        <div className="product-buy">
          <p>
            <strong>₹{product.price}</strong>
            <del>₹{product.oldPrice}</del>
          </p>
          <button onClick={handleAddToCart} aria-label={`Add ${product.name} to cart`}>
            Add to cart <ShoppingBag size={15} />
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export default ProductCard;
