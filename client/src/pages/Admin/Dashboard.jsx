import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Box, DollarSign, ShoppingBag, TrendingUp, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { products } from "../../data/products";
import CountUp from "../../components/common/CountUp";

const stats = [
  { label: "Total Revenue", value: 248600, suffix: "", prefix: "₹", icon: DollarSign, color: "#244a35" },
  { label: "Total Orders", value: 312, suffix: "", icon: ShoppingBag, color: "#477b56" },
  { label: "Total Products", value: products.length, suffix: "", icon: Box, color: "#c79a4b" },
  { label: "Total Customers", value: 284, suffix: "", icon: Users, color: "#7b5b3d" },
];

const recentOrders = [
  { id: "NVR-20260801-A1B2C", customer: "Meera Joshi", total: 1398, status: "Delivered" },
  { id: "NVR-20260801-D3E4F", customer: "Arjun Mehta", total: 899, status: "Shipped" },
  { id: "NVR-20260801-G5H6I", customer: "Ananya Rao", total: 549, status: "Processing" },
  { id: "NVR-20260801-J7K8L", customer: "Rahul Verma", total: 1299, status: "Confirmed" },
  { id: "NVR-20260801-M9N0O", customer: "Priya Shah", total: 649, status: "Pending" },
];

const statusColor = { Pending: "#c79a4b", Confirmed: "#477b56", Processing: "#326344", Shipped: "#244a35", Delivered: "#1c3d2c", Cancelled: "#a95745" };

function Dashboard() {
  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <h1>Dashboard</h1>
        <p>Welcome back. Here's what's happening with Neevar today.</p>
      </div>

      {/* Stats */}
      <div className="admin-stats-grid">
        {stats.map(({ label, value, suffix, prefix, icon: Icon, color }, i) => (
          <motion.div
            key={label}
            className="admin-stat-card"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <div className="admin-stat-icon" style={{ background: `${color}18`, color }}>
              <Icon size={22} />
            </div>
            <div>
              <p className="admin-stat-label">{label}</p>
              <p className="admin-stat-value">
                {prefix && <span>{prefix}</span>}
                <CountUp value={value} suffix={suffix} />
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Quick links */}
      <div className="admin-quick-links">
        <Link to="/admin/products" className="admin-quick-link">
          <Box size={16} /> Manage Products <ArrowRight size={14} />
        </Link>
        <Link to="/admin/orders" className="admin-quick-link">
          <ShoppingBag size={16} /> View Orders <ArrowRight size={14} />
        </Link>
        <Link to="/admin/customers" className="admin-quick-link">
          <Users size={16} /> Customers <ArrowRight size={14} />
        </Link>
        <Link to="/admin/analytics" className="admin-quick-link">
          <TrendingUp size={16} /> Analytics <ArrowRight size={14} />
        </Link>
      </div>

      {/* Recent Orders */}
      <div className="admin-section">
        <h2>Recent Orders</h2>
        <div className="admin-table">
          <div className="admin-table-head">
            <span>Order ID</span>
            <span>Customer</span>
            <span>Total</span>
            <span>Status</span>
          </div>
          {recentOrders.map((order) => (
            <div key={order.id} className="admin-table-row">
              <span className="order-id">{order.id}</span>
              <span>{order.customer}</span>
              <span>₹{order.total}</span>
              <span className="order-status-badge" style={{ color: statusColor[order.status] }}>
                {order.status}
              </span>
            </div>
          ))}
        </div>
        <Link to="/admin/orders" className="link-arrow" style={{ marginTop: 16, display: "inline-flex" }}>
          View all orders <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}

export default Dashboard;
