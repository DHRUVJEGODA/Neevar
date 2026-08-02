import React, { useState } from "react";
import { Eye } from "lucide-react";

const orders = [
  { id: "NVR-20260801-A1B2C", customer: "Meera Joshi", date: "01 Aug 2026", total: 1398, status: "Delivered", items: 3 },
  { id: "NVR-20260801-D3E4F", customer: "Arjun Mehta", date: "01 Aug 2026", total: 899, status: "Shipped", items: 1 },
  { id: "NVR-20260801-G5H6I", customer: "Ananya Rao", date: "31 Jul 2026", total: 549, status: "Processing", items: 1 },
  { id: "NVR-20260801-J7K8L", customer: "Rahul Verma", date: "31 Jul 2026", total: 1299, status: "Confirmed", items: 1 },
  { id: "NVR-20260801-M9N0O", customer: "Priya Shah", date: "30 Jul 2026", total: 649, status: "Pending", items: 1 },
];

const statusColors = { Pending: "#c79a4b", Confirmed: "#477b56", Processing: "#326344", Shipped: "#244a35", Delivered: "#1c3d2c", Cancelled: "#a95745" };

function AdminOrders() {
  const [filter, setFilter] = useState("All");
  const statuses = ["All", "Pending", "Confirmed", "Processing", "Shipped", "Delivered", "Cancelled"];
  const filtered = filter === "All" ? orders : orders.filter((o) => o.status === filter);

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1>Orders</h1>
          <p>{orders.length} total orders</p>
        </div>
      </div>

      <div className="admin-toolbar">
        <div className="filter-tabs">
          {statuses.map((s) => (
            <button key={s} onClick={() => setFilter(s)} className={filter === s ? "active" : ""}>{s}</button>
          ))}
        </div>
      </div>

      <div className="admin-table">
        <div className="admin-table-head orders-head">
          <span>Order ID</span>
          <span>Customer</span>
          <span>Date</span>
          <span>Items</span>
          <span>Total</span>
          <span>Status</span>
          <span>Actions</span>
        </div>
        {filtered.map((order) => (
          <div key={order.id} className="admin-table-row orders-row">
            <span className="order-id">{order.id}</span>
            <span>{order.customer}</span>
            <span>{order.date}</span>
            <span>{order.items}</span>
            <span>₹{order.total}</span>
            <span>
              <select
                defaultValue={order.status}
                className="status-select"
                style={{ color: statusColors[order.status] }}
              >
                {["Pending","Confirmed","Processing","Shipped","Delivered","Cancelled"].map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </span>
            <button className="admin-action-btn edit" aria-label="View order"><Eye size={14} /></button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminOrders;
