import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart, ShoppingBag, Trash2 } from "lucide-react";
import { products } from "../data/products";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import SectionTitle from "../components/common/SectionTitle";
import { reveal } from "../utils/animations";

function Wishlist() {
  const { wishlisted, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const wishlistProducts = products.filter((p) => wishlisted.includes(p.id));

  const handleAddToCart = (product) => {
    addToCart(product);
    showToast(`${product.name} added to cart`);
  };

  return (
    <div className="wishlist-page">
      <div className="page-hero">
        <div className="shell">
          <SectionTitle
            kicker="Saved for later"
            title={<>Your<br /><em>Wishlist.</em></>}
          />
        </div>
      </div>
      <div className="shell" style={{ padding: "60px 0 100px" }}>
        {wishlistProducts.length === 0 ? (
          <motion.div
            className="empty-state"
            variants={reveal}
            initial="hidden"
            animate="visible"
          >
            <Heart size={48} strokeWidth={1} color="var(--green-600)" />
            <h2>Your wishlist is empty</h2>
            <p>Save products you love and come back to them anytime.</p>
            <Link className="button primary" to="/shop">Explore products</Link>
          </motion.div>
        ) : (
          <div className="products-grid">
            {wishlistProducts.map((product) => (
              <motion.article
                key={product.id}
                className="product-card"
                variants={reveal}
                initial="hidden"
                animate="visible"
              >
                <div className={`product-image ${product.art}`}>
                  <img className="product-photo" src={product.image} alt={product.name} loading="lazy" />
                  <span className="product-label">{product.eyebrow}</span>
                  <button
                    className="wish-button active"
                    onClick={() => toggleWishlist(product.id)}
                    aria-label="Remove from wishlist"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
                <div className="product-info">
                  <h3>{product.name}</h3>
                  <div className="product-buy">
                    <p>
                      <strong>₹{product.price}</strong>
                      <del>₹{product.oldPrice}</del>
                    </p>
                    <button onClick={() => handleAddToCart(product)}>
                      Add to cart <ShoppingBag size={15} />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Wishlist;
