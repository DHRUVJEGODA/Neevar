import React, { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft, ArrowRight, Heart, ShoppingBag, Share2, Star, Truck, ShieldCheck
} from "lucide-react";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useToast } from "../context/ToastContext";
import ProductCard from "../components/ui/ProductCard";
import SectionTitle from "../components/common/SectionTitle";

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === Number(id));
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { showToast } = useToast();
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="not-found-page shell">
        <h1>Product not found</h1>
        <Link className="button primary" to="/shop">Back to Shop</Link>
      </div>
    );
  }

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) addToCart(product);
    showToast(`${product.name} added to your cart`);
  };

  const discount = Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);

  return (
    <>
      <div className="product-detail-page shell">
        {/* Breadcrumb */}
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/shop">Shop</Link>
          <span>/</span>
          <span>{product.name}</span>
        </nav>

        <button className="back-button" onClick={() => navigate(-1)} aria-label="Go back">
          <ArrowLeft size={16} /> Back
        </button>

        <div className="product-detail-grid">
          {/* Image */}
          <motion.div
            className="product-detail-image"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className={`product-detail-photo ${product.art}`}>
              <img src={product.image} alt={product.name} />
              {discount > 0 && (
                <span className="discount-badge">{discount}% OFF</span>
              )}
            </div>
          </motion.div>

          {/* Info */}
          <motion.div
            className="product-detail-info"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="eyebrow"><span /> {product.eyebrow}</p>
            <h1>{product.name}</h1>

            <div className="product-detail-rating">
              <div className="rating">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={15}
                    fill={i < Math.round(product.rating) ? "currentColor" : "none"}
                  />
                ))}
                {product.rating}
              </div>
              <span>{product.reviews} reviews</span>
            </div>

            <div className="product-detail-price">
              <strong>₹{product.price}</strong>
              <del>₹{product.oldPrice}</del>
              <span className="savings-badge">Save ₹{product.oldPrice - product.price}</span>
            </div>

            <p className="product-detail-description">{product.description}</p>

            {/* Quantity */}
            <div className="product-detail-quantity">
              <label>Quantity</label>
              <div className="qty-control">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                >−</button>
                <span>{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                >+</button>
              </div>
            </div>

            {/* Actions */}
            <div className="product-detail-actions">
              <button className="button primary" onClick={handleAddToCart}>
                <ShoppingBag size={16} /> Add to Cart
              </button>
              <button
                className={`wish-button-lg ${isWishlisted(product.id) ? "active" : ""}`}
                onClick={() => toggleWishlist(product.id)}
                aria-label="Add to wishlist"
              >
                <Heart size={18} fill={isWishlisted(product.id) ? "currentColor" : "none"} />
              </button>
              <button
                className="share-button"
                onClick={() => navigator.share?.({ title: product.name, url: window.location.href })}
                aria-label="Share product"
              >
                <Share2 size={18} />
              </button>
            </div>

            {/* Trust */}
            <div className="product-detail-trust">
              <span><Truck size={14} /> Pan-India Delivery</span>
              <span><ShieldCheck size={14} /> 100% Natural</span>
            </div>
          </motion.div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="related-products">
            <SectionTitle
              kicker="You may also like"
              title={<>More from<br /><em>{product.category}.</em></>}
            />
            <div className="products-grid">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} onQuickView={() => {}} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}

export default ProductDetail;
