import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUp,
  BarChart2,
  ShoppingBag,
  TrendingUp,
  Users,
} from "lucide-react";
import CountUp from "../../components/common/CountUp";

/* ── Demo data ─────────────────────────────────────────────────── */

const MONTHLY_REVENUE = [
  { month: "Jan", value: 12400 },
  { month: "Feb", value: 18600 },
  { month: "Mar", value: 14200 },
  { month: "Apr", value: 22800 },
  { month: "May", value: 19500 },
  { month: "Jun", value: 28300 },
  { month: "Jul", value: 32600 },
  { month: "Aug", value: 24800 },
];

const ORDER_STATUS_DIST = [
  { label: "Delivered",  value: 48, color: "#244a35" },
  { label: "Shipped",    value: 18, color: "#477b56" },
  { label: "Processing", value: 14, color: "#c79a4b" },
  { label: "Confirmed",  value: 12, color: "#7b5b3d" },
  { label: "Pending",    value:  5, color: "#a95745" },
  { label: "Cancelled",  value:  3, color: "#aaa"    },
];

const TOP_PRODUCTS = [
  { name: "Panchagavya Dhoop Cones",   units: 84, revenue: 25116 },
  { name: "Sacred Cow Dung Diya Set",  units: 71, revenue: 21229 },
  { name: "Agnihotra Havan Samagri",   units: 60, revenue: 20940 },
  { name: "Organic Gomutra Ark",       units: 55, revenue: 13695 },
  { name: "Neevar Cow Dung Fertiliser",units: 49, revenue:  8281 },
];

const SUMMARY_CARDS = [
  {
    label: "Total Revenue",
    value: 248600,
    prefix: "₹",
    icon: TrendingUp,
    change: +14.2,
    color: "#244a35",
    subLabel: "vs last 30 days",
  },
  {
    label: "Total Orders",
    value: 312,
    icon: ShoppingBag,
    change: +8.7,
    color: "#477b56",
    subLabel: "all time",
  },
  {
    label: "Total Customers",
    value: 284,
    icon: Users,
    change: +22.1,
    color: "#c79a4b",
    subLabel: "registered users",
  },
  {
    label: "Avg. Order Value",
    value: 796,
    prefix: "₹",
    icon: BarChart2,
    change: -3.5,
    color: "#7b5b3d",
    subLabel: "per order",
  },
];

/* ── Inline Bar Chart ────────────────────────────────────────────── */
function BarChartInline({ data }) {
  const max = Math.max(...data.map((d) => d.value));
  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-end",
        gap: 8,
        height: 180,
        padding: "0 4px",
      }}
    >
      {data.map((d, i) => (
        <div
          key={d.month}
          style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}
        >
          <span
            style={{
              fontSize: 10,
              color: "var(--green-700)",
              fontWeight: 700,
              opacity: 0.8,
            }}
          >
            ₹{(d.value / 1000).toFixed(1)}k
          </span>
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: `${(d.value / max) * 140}px` }}
            transition={{ delay: i * 0.06, duration: 0.5, ease: "easeOut" }}
            style={{
              width: "100%",
              background: `linear-gradient(180deg, var(--green-700), var(--green-800))`,
              borderRadius: "4px 4px 0 0",
              minHeight: 4,
            }}
          />
          <span style={{ fontSize: 10, color: "var(--muted)", textAlign: "center" }}>
            {d.month}
          </span>
        </div>
      ))}
    </div>
  );
}

/* ── Donut Chart ─────────────────────────────────────────────────── */
function DonutChart({ data }) {
  const total = data.reduce((s, d) => s + d.value, 0);
  let offset = 0;
  const r = 60;
  const circ = 2 * Math.PI * r;

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap" }}>
      <svg width={160} height={160} viewBox="0 0 160 160">
        <circle cx={80} cy={80} r={r} fill="none" stroke="var(--line)" strokeWidth={24} />
        {data.map((d, i) => {
          const pct = d.value / total;
          const dash = pct * circ;
          const gap = circ - dash;
          const rotate = (offset / total) * 360 - 90;
          offset += d.value;
          return (
            <circle
              key={d.label}
              cx={80}
              cy={80}
              r={r}
              fill="none"
              stroke={d.color}
              strokeWidth={24}
              strokeDasharray={`${dash} ${gap}`}
              strokeLinecap="butt"
              transform={`rotate(${rotate} 80 80)`}
              style={{ transition: "stroke-dasharray 0.5s ease" }}
            />
          );
        })}
        <text x={80} y={76} textAnchor="middle" fontSize={11} fill="var(--muted)" fontFamily="var(--sans)">
          Total
        </text>
        <text x={80} y={94} textAnchor="middle" fontSize={20} fontWeight="700" fill="var(--green-800)" fontFamily="var(--serif)">
          {total}%
        </text>
      </svg>

      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {data.map((d) => (
          <div key={d.label} style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                background: d.color,
                flexShrink: 0,
              }}
            />
            <span style={{ fontSize: 12, color: "var(--muted)" }}>{d.label}</span>
            <span style={{ fontSize: 12, fontWeight: 700, color: "var(--green-800)", marginLeft: "auto" }}>
              {d.value}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Main Component ──────────────────────────────────────────────── */
function AdminAnalytics() {
  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1>Analytics</h1>
          <p>Performance overview — all-time data</p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="admin-stats-grid" style={{ marginBottom: 32 }}>
        {SUMMARY_CARDS.map(({ label, value, prefix, icon: Icon, change, color, subLabel }, i) => (
          <motion.div
            key={label}
            className="admin-stat-card"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
          >
            <div className="admin-stat-icon" style={{ background: `${color}18`, color }}>
              <Icon size={22} />
            </div>
            <div>
              <p className="admin-stat-label">{label}</p>
              <p className="admin-stat-value">
                {prefix && <span>{prefix}</span>}
                <CountUp value={value} />
              </p>
              <p style={{ fontSize: 11, marginTop: 4, display: "flex", alignItems: "center", gap: 4 }}>
                {change >= 0 ? (
                  <ArrowUp size={11} color="#244a35" />
                ) : (
                  <ArrowDown size={11} color="#a95745" />
                )}
                <span style={{ color: change >= 0 ? "#244a35" : "#a95745", fontWeight: 700 }}>
                  {Math.abs(change)}%
                </span>
                <span style={{ color: "var(--muted)" }}>{subLabel}</span>
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: 24,
          marginBottom: 32,
        }}
      >
        {/* Revenue Bar Chart */}
        <motion.div
          className="admin-stat-card"
          style={{ flexDirection: "column", alignItems: "stretch", padding: 24 }}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <p
            style={{
              fontFamily: "var(--serif)",
              fontSize: 15,
              fontWeight: 700,
              color: "var(--green-800)",
              marginBottom: 20,
            }}
          >
            Monthly Revenue
          </p>
          <BarChartInline data={MONTHLY_REVENUE} />
        </motion.div>

        {/* Order Status Donut */}
        <motion.div
          className="admin-stat-card"
          style={{ flexDirection: "column", alignItems: "stretch", padding: 24 }}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.28 }}
        >
          <p
            style={{
              fontFamily: "var(--serif)",
              fontSize: 15,
              fontWeight: 700,
              color: "var(--green-800)",
              marginBottom: 20,
            }}
          >
            Order Status Distribution
          </p>
          <DonutChart data={ORDER_STATUS_DIST} />
        </motion.div>
      </div>

      {/* Top Products */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.36 }}
      >
        <h2 style={{ fontFamily: "var(--serif)", fontSize: 17, marginBottom: 16, color: "var(--green-800)" }}>
          Top Performing Products
        </h2>
        <div className="admin-table">
          <div
            className="admin-table-head"
            style={{ gridTemplateColumns: "40px 2fr 1fr 1fr 200px" }}
          >
            <span>#</span>
            <span>Product</span>
            <span>Units Sold</span>
            <span>Revenue</span>
            <span>Share of Revenue</span>
          </div>
          {(() => {
            const maxRev = Math.max(...TOP_PRODUCTS.map((p) => p.revenue));
            return TOP_PRODUCTS.map((product, i) => (
              <motion.div
                key={product.name}
                className="admin-table-row"
                style={{ gridTemplateColumns: "40px 2fr 1fr 1fr 200px" }}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.06 }}
              >
                <span
                  style={{
                    fontWeight: 700,
                    color: i === 0 ? "var(--gold)" : "var(--muted)",
                    fontSize: i === 0 ? 16 : 13,
                  }}
                >
                  {i + 1}
                </span>
                <span style={{ fontWeight: 600, fontSize: 13 }}>{product.name}</span>
                <span style={{ fontSize: 13 }}>{product.units}</span>
                <span style={{ fontSize: 13, fontWeight: 700, color: "var(--green-700)" }}>
                  ₹{product.revenue.toLocaleString("en-IN")}
                </span>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div
                    style={{
                      flex: 1,
                      height: 6,
                      background: "var(--line)",
                      borderRadius: 99,
                      overflow: "hidden",
                    }}
                  >
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(product.revenue / maxRev) * 100}%` }}
                      transition={{ delay: 0.5 + i * 0.06, duration: 0.6, ease: "easeOut" }}
                      style={{
                        height: "100%",
                        background: `linear-gradient(90deg, var(--green-600), var(--green-800))`,
                        borderRadius: 99,
                      }}
                    />
                  </div>
                  <span style={{ fontSize: 11, color: "var(--muted)", width: 36, textAlign: "right" }}>
                    {Math.round((product.revenue / maxRev) * 100)}%
                  </span>
                </div>
              </motion.div>
            ));
          })()}
        </div>
      </motion.div>
    </div>
  );
}

export default AdminAnalytics;
