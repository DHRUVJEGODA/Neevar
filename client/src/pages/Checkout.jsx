import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Tag, Truck } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { orderService, couponService } from "../services";
import SectionTitle from "../components/common/SectionTitle";

const STEPS = ["Address", "Review", "Payment"];

function Checkout() {
  const { cart, cartTotal, cartCount, clearCart } = useCart();
  const { user } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [couponDiscount, setCouponDiscount] = useState(0);
  const [couponLoading, setCouponLoading] = useState(false);
  const [address, setAddress] = useState({
    fullName: user?.name || "",
    phone: user?.phone || "",
    line1: "", line2: "", city: "", state: "", pincode: "",
  });
  const [paymentMethod, setPaymentMethod] = useState("Razorpay");

  const shippingPrice = cartTotal >= 799 ? 0 : 60;
  const taxPrice      = Math.round(cartTotal * 0.05);
  const finalTotal    = cartTotal + shippingPrice + taxPrice - couponDiscount;

  const handleAddressChange = (e) =>
    setAddress((a) => ({ ...a, [e.target.name]: e.target.value }));

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) return;
    setCouponLoading(true);
    try {
      const { data } = await couponService.validate(couponCode, cartTotal);
      setCouponDiscount(data.discount);
      showToast(`Coupon applied! You save ₹${data.discount}`);
    } catch (err) {
      showToast(err.response?.data?.message || "Invalid coupon code");
    } finally {
      setCouponLoading(false);
    }
  };

  const handlePlaceOrder = async () => {
    setLoading(true);
    try {
      const orderItems = cart.map((item) => ({
        product: item.id,
        name: item.name,
        image: item.image,
        price: item.price,
        quantity: item.quantity,
      }));
      await orderService.create({
        orderItems,
        shippingAddress: address,
        paymentMethod,
        couponCode: couponCode || undefined,
      });
      clearCart();
      showToast("Order placed successfully! 🎉");
      navigate("/orders");
    } catch (err) {
      showToast(err.response?.data?.message || "Failed to place order. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (cartCount === 0) {
    return (
      <div className="checkout-page">
        <div className="shell" style={{ textAlign: "center", paddingTop: 60 }}>
          <h1>Your cart is empty</h1>
          <p style={{ color: "var(--muted)", marginBottom: 24 }}>
            Add some products before checking out.
          </p>
          <Link className="button primary" to="/shop">Continue Shopping</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="shell">
        <SectionTitle kicker="Almost there" title={<>Complete your<br /><em>order.</em></>} />
        <div className="checkout-grid">

          {/* LEFT — steps */}
          <div className="checkout-form">
            <div className="checkout-steps">
              {STEPS.map((s, i) => (
                <div key={s} className={`checkout-step ${step >= i + 1 ? "active" : ""}`}>
                  <span>{i + 1}</span> {s}
                </div>
              ))}
            </div>

            {/* STEP 1 — Address */}
            {step === 1 && (
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
                <h3 className="checkout-section-title">Delivery Address</h3>
                <div className="checkout-form-grid">
                  {[
                    { name: "fullName",  label: "Full Name",              placeholder: "Your full name" },
                    { name: "phone",     label: "Phone Number",           placeholder: "+91 XXXXX XXXXX" },
                    { name: "line1",     label: "Address Line 1",         placeholder: "House / Flat / Street" },
                    { name: "line2",     label: "Address Line 2 (optional)", placeholder: "Area, Landmark" },
                    { name: "city",      label: "City",                   placeholder: "City" },
                    { name: "state",     label: "State",                  placeholder: "State" },
                    { name: "pincode",   label: "Pincode",                placeholder: "6-digit pincode" },
                  ].map(({ name, label, placeholder }) => (
                    <div className="form-group" key={name}>
                      <label htmlFor={`co-${name}`}>{label}</label>
                      <input
                        id={`co-${name}`}
                        name={name}
                        value={address[name]}
                        onChange={handleAddressChange}
                        placeholder={placeholder}
                        required={name !== "line2"}
                      />
                    </div>
                  ))}
                </div>
                <button
                  className="button primary"
                  style={{ marginTop: 24 }}
                  onClick={() => {
                    if (!address.fullName || !address.phone || !address.line1 || !address.city || !address.state || !address.pincode) {
                      showToast("Please fill in all required address fields.");
                      return;
                    }
                    setStep(2);
                  }}
                >
                  Continue to Review <ArrowRight size={15} />
                </button>
              </motion.div>
            )}

            {/* STEP 2 — Review */}
            {step === 2 && (
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
                <h3 className="checkout-section-title">Order Review</h3>
                <div className="checkout-items">
                  {cart.map((item) => (
                    <div className="checkout-item" key={item.id}>
                      <div className={`cart-thumb ${item.art}`}>
                        <img src={item.image} alt={item.name} />
                      </div>
                      <div>
                        <strong>{item.name}</strong>
                        <span style={{ color: "var(--muted)", fontSize: 12 }}>Qty: {item.quantity}</span>
                      </div>
                      <strong>₹{item.price * item.quantity}</strong>
                    </div>
                  ))}
                </div>
                <div className="checkout-coupon">
                  <label><Tag size={14} /> Coupon Code</label>
                  <div className="coupon-input">
                    <input
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                      placeholder="Enter coupon code"
                      onKeyDown={(e) => e.key === "Enter" && handleApplyCoupon()}
                    />
                    <button className="button outline" onClick={handleApplyCoupon} disabled={couponLoading}>
                      {couponLoading ? "…" : "Apply"}
                    </button>
                  </div>
                  {couponDiscount > 0 && (
                    <small style={{ color: "var(--green-600)", fontWeight: 700 }}>
                      ✓ ₹{couponDiscount} discount applied!
                    </small>
                  )}
                </div>
                <div className="checkout-nav-buttons">
                  <button className="button outline" onClick={() => setStep(1)}>← Back</button>
                  <button className="button primary" onClick={() => setStep(3)}>
                    Continue to Payment <ArrowRight size={15} />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 3 — Payment */}
            {step === 3 && (
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
                <h3 className="checkout-section-title">Payment Method</h3>
                <div className="payment-methods">
                  {["Razorpay", "Cash on Delivery"].map((method) => (
                    <label key={method} className={`payment-option ${paymentMethod === method ? "active" : ""}`}>
                      <input
                        type="radio"
                        name="payment"
                        value={method}
                        checked={paymentMethod === method}
                        onChange={() => setPaymentMethod(method)}
                      />
                      <span>{method === "Razorpay" ? "Razorpay — UPI / Cards / NetBanking" : "Cash on Delivery"}</span>
                    </label>
                  ))}
                </div>
                {paymentMethod === "Razorpay" && (
                  <p style={{ fontSize: 12, color: "var(--muted)", marginBottom: 20 }}>
                    You will be redirected to Razorpay's secure payment gateway after placing your order.
                  </p>
                )}
                <div className="checkout-nav-buttons">
                  <button className="button outline" onClick={() => setStep(2)}>← Back</button>
                  <button
                    className="button primary"
                    onClick={handlePlaceOrder}
                    disabled={loading}
                  >
                    {loading ? "Placing Order…" : <>Place Order · ₹{finalTotal} <ArrowRight size={15} /></>}
                  </button>
                </div>
              </motion.div>
            )}
          </div>

          {/* RIGHT — Summary */}
          <div className="checkout-summary">
            <h3>Order Summary</h3>
            <div className="summary-line">
              <span>Subtotal ({cartCount} item{cartCount !== 1 ? "s" : ""})</span>
              <span>₹{cartTotal}</span>
            </div>
            <div className="summary-line">
              <span><Truck size={13} /> Shipping</span>
              <span>{shippingPrice === 0 ? <em style={{ color: "var(--green-600)", fontWeight: 700 }}>Free</em> : `₹${shippingPrice}`}</span>
            </div>
            <div className="summary-line"><span>GST (5%)</span><span>₹{taxPrice}</span></div>
            {couponDiscount > 0 && (
              <div className="summary-line discount">
                <span>Coupon Discount</span>
                <span>−₹{couponDiscount}</span>
              </div>
            )}
            <div className="summary-line total">
              <strong>Total</strong>
              <strong>₹{finalTotal}</strong>
            </div>
            {shippingPrice === 0 && (
              <p className="free-ship-note">🎉 You qualify for free shipping!</p>
            )}
            {cart.slice(0, 3).map((item) => (
              <div key={item.id} style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 12, fontSize: 12, color: "var(--muted)" }}>
                <span style={{ fontSize: 10, background: "var(--line)", padding: "2px 6px", borderRadius: 3 }}>×{item.quantity}</span>
                {item.name}
              </div>
            ))}
            {cart.length > 3 && (
              <p style={{ fontSize: 12, color: "var(--muted)", marginTop: 6 }}>
                +{cart.length - 3} more item{cart.length - 3 !== 1 ? "s" : ""}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
