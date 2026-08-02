import React, { useEffect, useState } from "react";
import { Trash2, RefreshCw } from "lucide-react";
import { userService } from "../../services";

function AdminCustomers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const { data } = await userService.getAllUsers();
      setUsers(data.data);
    } catch {
      // fallback demo data
      setUsers([
        { _id: "1", name: "Meera Joshi",  email: "meera@example.com",  role: "user",  createdAt: new Date().toISOString() },
        { _id: "2", name: "Arjun Mehta",  email: "arjun@example.com",  role: "user",  createdAt: new Date().toISOString() },
        { _id: "3", name: "Ananya Rao",   email: "ananya@example.com", role: "user",  createdAt: new Date().toISOString() },
        { _id: "4", name: "Admin Neevar", email: "admin@neevar.in",    role: "admin", createdAt: new Date().toISOString() },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchUsers(); }, []);

  const filtered = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this user?")) return;
    try {
      await userService.deleteUser(id);
      setUsers((u) => u.filter((user) => user._id !== id));
    } catch {
      alert("Failed to delete user.");
    }
  };

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1>Customers</h1>
          <p>{users.length} registered users</p>
        </div>
        <button className="button outline" onClick={fetchUsers}>
          <RefreshCw size={14} /> Refresh
        </button>
      </div>

      <div className="admin-toolbar">
        <label className="product-search" style={{ border: "1px solid var(--line)", padding: "6px 12px", borderRadius: 8 }}>
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name or email…" style={{ width: 260 }} />
        </label>
      </div>

      {loading ? (
        <div className="page-loader"><div className="page-loader-leaf">❧</div></div>
      ) : (
        <div className="admin-table">
          <div className="admin-table-head customers-head">
            <span>Name</span>
            <span>Email</span>
            <span>Role</span>
            <span>Joined</span>
            <span>Actions</span>
          </div>
          {filtered.map((user) => (
            <div key={user._id} className="admin-table-row customers-row">
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span className="user-avatar" style={{ flexShrink: 0, fontSize: 13, width: 32, height: 32, borderRadius: "50%", background: "var(--green-700)", color: "#fff", display: "grid", placeItems: "center" }}>
                  {user.name[0].toUpperCase()}
                </span>
                <strong>{user.name}</strong>
              </div>
              <span style={{ color: "var(--muted)", fontSize: 13 }}>{user.email}</span>
              <span>
                <span style={{
                  padding: "3px 8px",
                  borderRadius: 4,
                  fontSize: 10,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  background: user.role === "admin" ? "rgba(36,74,53,0.12)" : "rgba(199,154,75,0.12)",
                  color: user.role === "admin" ? "var(--green-800)" : "#8a6a1f",
                }}>
                  {user.role}
                </span>
              </span>
              <span style={{ color: "var(--muted)", fontSize: 12 }}>
                {new Date(user.createdAt).toLocaleDateString("en-IN")}
              </span>
              {user.role !== "admin" && (
                <button className="admin-action-btn delete" onClick={() => handleDelete(user._id)} aria-label="Delete user">
                  <Trash2 size={14} />
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AdminCustomers;
