import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronRight, Package, RefreshCw } from "lucide-react";
import { orderService } from "../services";
import SectionTitle from "../components/common/SectionTitle";
import { reveal } from "../utils/animations";

const statusColors = {
  Pending: "#c79a4b", Confirmed: "#326344", Processing: "#477b56",
  Shipped: "#244a35", Delivered: "#1c3d2c", Cancelled: "#a95745", Refunded: "#7b5b3d",
};

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchOrders = async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await orderService.getMyOrders();
      setOrders(data.data);
    } catch {
      setError("Could not load orders. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="orders-page">
      <div className="page-hero">
        <div className="shell">
          <SectionTitle kicker="Your purchases" title={<>My<br /><em>Orders.</em></>} />
        </div>
      </div>

      <div className="shell" style={{ padding: "60px 0 100px" }}>
        {loading ? (
          <div className="page-loader"><div className="page-loader-leaf">❧</div></div>
        ) : error ? (
          <div className="empty-state">
            <p style={{ color: "#a95745" }}>{error}</p>
            <button className="button outline" onClick={fetchOrders}>
              <RefreshCw size={14} /> Retry
            </button>
          </div>
        ) : orders.length === 0 ? (
          <motion.div className="empty-state" variants={reveal} initial="hidden" animate="visible">
            <Package size={48} strokeWidth={1} color="var(--green-600)" />
            <h2>No orders yet</h2>
            <p>Once you place an order, it will appear here.</p>
            <Link className="button primary" to="/shop">Start shopping</Link>
          </motion.div>
        ) : (
          <div className="orders-list">
            {orders.map((order, i) => (
              <motion.div
                key={order._id}
                className="order-card"
                variants={reveal}
                initial="hidden"
                animate="visible"
                transition={{ delay: i * 0.07 }}
              >
                <div className="order-card-header">
                  <div>
                    <p className="order-id">{order.orderId || order._id.slice(-8).toUpperCase()}</p>
                    <p className="order-date">
                      {new Date(order.createdAt).toLocaleDateString("en-IN", {
                        day: "numeric", month: "short", year: "numeric",
                      })}
                    </p>
                  </div>
                  <div className="order-status" style={{ color: statusColors[order.orderStatus] || "#244a35" }}>
                    {order.orderStatus}
                  </div>
                </div>
                <div className="order-items-preview">
                  {order.orderItems?.slice(0, 3).map((item) => (
                    <div key={item._id} className="order-item-row">
                      <span>{item.name}</span>
                      <span>×{item.quantity}</span>
                      <strong>₹{item.price * item.quantity}</strong>
                    </div>
                  ))}
                  {order.orderItems?.length > 3 && (
                    <p style={{ color: "var(--muted)", fontSize: 12 }}>
                      +{order.orderItems.length - 3} more item{order.orderItems.length - 3 !== 1 ? "s" : ""}
                    </p>
                  )}
                </div>
                <div className="order-card-footer">
                  <strong>Total: ₹{order.totalPrice}</strong>
                  <span className="link-arrow" style={{ fontSize: 13 }}>
                    {order.trackingNumber && (
                      <small style={{ color: "var(--muted)" }}>Tracking: {order.trackingNumber}</small>
                    )}
                    <span>View details <ChevronRight size={14} /></span>
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Orders;
