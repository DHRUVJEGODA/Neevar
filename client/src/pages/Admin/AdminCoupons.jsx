import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Plus, RefreshCw, Tag, Trash2, X } from "lucide-react";
import { couponService } from "../../services";

const INITIAL_FORM = {
  code: "",
  description: "",
  discountType: "percentage",
  discountValue: "",
  minOrderValue: "",
  maxDiscount: "",
  usageLimit: "",
  expiresAt: "",
  isActive: true,
};

function AdminCoupons() {
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(INITIAL_FORM);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const fetchCoupons = async () => {
    setLoading(true);
    try {
      const { data } = await couponService.getAll();
      setCoupons(data.data);
    } catch {
      // Demo fallback
      setCoupons([
        {
          _id: "1",
          code: "NATURE10",
          description: "10% off on all orders",
          discountType: "percentage",
          discountValue: 10,
          minOrderValue: 500,
          maxDiscount: 200,
          usageLimit: 100,
          usageCount: 42,
          isActive: true,
          expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        },
        {
          _id: "2",
          code: "FLAT50",
          description: "Flat ₹50 off",
          discountType: "fixed",
          discountValue: 50,
          minOrderValue: 300,
          maxDiscount: null,
          usageLimit: 50,
          usageCount: 50,
          isActive: false,
          expiresAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        },
        {
          _id: "3",
          code: "WELCOME20",
          description: "20% off for new users",
          discountType: "percentage",
          discountValue: 20,
          minOrderValue: 0,
          maxDiscount: 300,
          usageLimit: 200,
          usageCount: 118,
          isActive: true,
          expiresAt: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchCoupons(); }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.code || !form.discountValue) {
      setError("Code and discount value are required.");
      return;
    }
    setSaving(true);
    try {
      const payload = {
        ...form,
        code: form.code.toUpperCase().replace(/\s+/g, ""),
        discountValue: Number(form.discountValue),
        minOrderValue: Number(form.minOrderValue) || 0,
        maxDiscount: form.maxDiscount ? Number(form.maxDiscount) : undefined,
        usageLimit: Number(form.usageLimit) || 1000,
      };
      const { data } = await couponService.create(payload);
      setCoupons((c) => [data.data, ...c]);
      setForm(INITIAL_FORM);
      setShowForm(false);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create coupon.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this coupon? This action cannot be undone.")) return;
    try {
      await couponService.remove(id);
      setCoupons((c) => c.filter((cp) => cp._id !== id));
    } catch {
      alert("Failed to delete coupon.");
    }
  };

  const handleToggleActive = async (coupon) => {
    try {
      const { data } = await couponService.update(coupon._id, { isActive: !coupon.isActive });
      setCoupons((c) => c.map((cp) => (cp._id === coupon._id ? data.data : cp)));
    } catch {
      // optimistic UI fallback
      setCoupons((c) =>
        c.map((cp) => (cp._id === coupon._id ? { ...cp, isActive: !cp.isActive } : cp))
      );
    }
  };

  const isExpired = (date) => date && new Date(date) < new Date();

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1>Coupons</h1>
          <p>{coupons.length} discount code{coupons.length !== 1 ? "s" : ""}</p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button className="button outline" onClick={fetchCoupons}>
            <RefreshCw size={14} /> Refresh
          </button>
          <button className="button primary" onClick={() => setShowForm((v) => !v)}>
            {showForm ? <X size={14} /> : <Plus size={14} />}
            {showForm ? "Cancel" : "New Coupon"}
          </button>
        </div>
      </div>

      {/* Create Coupon Form */}
      {showForm && (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="admin-form-panel"
          style={{
            background: "var(--card)",
            border: "1px solid var(--line)",
            borderRadius: 12,
            padding: 28,
            marginBottom: 28,
          }}
        >
          <h3 style={{ marginBottom: 20, color: "var(--green-800)", fontFamily: "var(--serif)" }}>
            <Tag size={16} style={{ verticalAlign: "middle", marginRight: 8 }} />
            Create New Coupon
          </h3>
          {error && (
            <p style={{ color: "#a95745", fontSize: 13, marginBottom: 16 }}>{error}</p>
          )}
          <form onSubmit={handleCreate}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
                gap: 16,
                marginBottom: 20,
              }}
            >
              {[
                { name: "code", label: "Coupon Code *", placeholder: "SUMMER20", type: "text" },
                { name: "description", label: "Description", placeholder: "20% off all orders", type: "text" },
                { name: "discountValue", label: "Discount Value *", placeholder: "20", type: "number" },
                { name: "minOrderValue", label: "Min Order Value (₹)", placeholder: "500", type: "number" },
                { name: "maxDiscount", label: "Max Discount (₹)", placeholder: "300 (optional)", type: "number" },
                { name: "usageLimit", label: "Usage Limit", placeholder: "100", type: "number" },
              ].map(({ name, label, placeholder, type }) => (
                <div className="form-group" key={name} style={{ marginBottom: 0 }}>
                  <label style={{ fontSize: 12, fontWeight: 600, color: "var(--green-800)" }}>{label}</label>
                  <input
                    type={type}
                    name={name}
                    value={form[name]}
                    onChange={handleChange}
                    placeholder={placeholder}
                    min={type === "number" ? "0" : undefined}
                    style={{ marginTop: 6 }}
                  />
                </div>
              ))}

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label style={{ fontSize: 12, fontWeight: 600, color: "var(--green-800)" }}>Discount Type</label>
                <select
                  name="discountType"
                  value={form.discountType}
                  onChange={handleChange}
                  style={{ marginTop: 6, width: "100%" }}
                >
                  <option value="percentage">Percentage (%)</option>
                  <option value="fixed">Fixed Amount (₹)</option>
                </select>
              </div>

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label style={{ fontSize: 12, fontWeight: 600, color: "var(--green-800)" }}>Expires At</label>
                <input
                  type="date"
                  name="expiresAt"
                  value={form.expiresAt}
                  onChange={handleChange}
                  min={new Date().toISOString().split("T")[0]}
                  style={{ marginTop: 6 }}
                />
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 10, paddingTop: 28 }}>
                <input
                  type="checkbox"
                  id="coupon-active"
                  name="isActive"
                  checked={form.isActive}
                  onChange={handleChange}
                  style={{ width: 16, height: 16, accentColor: "var(--green-700)" }}
                />
                <label htmlFor="coupon-active" style={{ fontSize: 13, color: "var(--green-800)", cursor: "pointer" }}>
                  Active immediately
                </label>
              </div>
            </div>

            <button type="submit" className="button primary" disabled={saving}>
              {saving ? "Creating…" : <><Plus size={14} /> Create Coupon</>}
            </button>
          </form>
        </motion.div>
      )}

      {/* Coupons Table */}
      {loading ? (
        <div className="page-loader"><div className="page-loader-leaf">❧</div></div>
      ) : coupons.length === 0 ? (
        <div
          style={{
            textAlign: "center",
            padding: "60px 0",
            color: "var(--muted)",
            fontSize: 14,
          }}
        >
          <Tag size={40} strokeWidth={1} style={{ marginBottom: 12, opacity: 0.4 }} />
          <p>No coupons yet. Create your first one!</p>
        </div>
      ) : (
        <div className="admin-table">
          <div
            className="admin-table-head"
            style={{
              gridTemplateColumns: "1.5fr 1fr 1fr 1fr 1fr 1fr 80px",
            }}
          >
            <span>Code</span>
            <span>Type</span>
            <span>Value</span>
            <span>Min Order</span>
            <span>Usage</span>
            <span>Status</span>
            <span>Actions</span>
          </div>

          {coupons.map((coupon, i) => {
            const expired = isExpired(coupon.expiresAt);
            const exhausted = coupon.usageCount >= coupon.usageLimit;
            const badStatus = expired ? "Expired" : exhausted ? "Exhausted" : coupon.isActive ? "Active" : "Inactive";
            const badColor = {
              Active: { bg: "rgba(36,74,53,0.10)", color: "#244a35" },
              Inactive: { bg: "rgba(0,0,0,0.06)", color: "var(--muted)" },
              Expired: { bg: "rgba(169,87,69,0.10)", color: "#a95745" },
              Exhausted: { bg: "rgba(199,154,75,0.12)", color: "#8a6a1f" },
            }[badStatus];

            return (
              <motion.div
                key={coupon._id}
                className="admin-table-row"
                style={{ gridTemplateColumns: "1.5fr 1fr 1fr 1fr 1fr 1fr 80px" }}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
              >
                <div>
                  <strong style={{ fontFamily: "monospace", fontSize: 14, color: "var(--green-800)", letterSpacing: 1 }}>
                    {coupon.code}
                  </strong>
                  {coupon.description && (
                    <small style={{ display: "block", color: "var(--muted)", fontSize: 11, marginTop: 2 }}>
                      {coupon.description}
                    </small>
                  )}
                </div>
                <span style={{ textTransform: "capitalize", fontSize: 13 }}>{coupon.discountType}</span>
                <span style={{ fontSize: 13, fontWeight: 600, color: "var(--green-700)" }}>
                  {coupon.discountType === "percentage" ? `${coupon.discountValue}%` : `₹${coupon.discountValue}`}
                </span>
                <span style={{ fontSize: 13 }}>
                  {coupon.minOrderValue > 0 ? `₹${coupon.minOrderValue}` : "—"}
                </span>
                <span style={{ fontSize: 13 }}>
                  {coupon.usageCount || 0} / {coupon.usageLimit || "∞"}
                </span>
                <span>
                  <button
                    onClick={() => handleToggleActive(coupon)}
                    disabled={expired || exhausted}
                    title={expired || exhausted ? "" : `Click to ${coupon.isActive ? "deactivate" : "activate"}`}
                    style={{
                      padding: "3px 10px",
                      borderRadius: 20,
                      fontSize: 11,
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: 0.5,
                      border: "none",
                      cursor: expired || exhausted ? "default" : "pointer",
                      background: badColor.bg,
                      color: badColor.color,
                      transition: "opacity 0.2s",
                    }}
                  >
                    {badStatus}
                  </button>
                </span>
                <div className="admin-actions">
                  <button
                    className="admin-action-btn delete"
                    onClick={() => handleDelete(coupon._id)}
                    aria-label="Delete coupon"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default AdminCoupons;
