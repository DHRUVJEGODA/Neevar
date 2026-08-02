import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, CircleUserRound, Heart, Package, Settings, Plus, Trash2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { userService } from "../services";
import SectionTitle from "../components/common/SectionTitle";
import { reveal } from "../utils/animations";

function Profile() {
  const { user, logout } = useAuth();
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState("profile");
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [editForm, setEditForm] = useState({ name: "", phone: "" });
  const [editing, setEditing] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);
  const [pwForm, setPwForm] = useState({ currentPassword: "", newPassword: "", confirmNew: "" });
  const [savingPw, setSavingPw] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true);
      try {
        const { data } = await userService.getProfile();
        setProfile(data.data);
        setEditForm({ name: data.data.name, phone: data.data.phone || "" });
      } catch {
        // Use auth context user as fallback
        setProfile(user);
        setEditForm({ name: user?.name || "", phone: user?.phone || "" });
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      await userService.updateProfile(editForm);
      setProfile((p) => ({ ...p, ...editForm }));
      setEditing(false);
      showToast("Profile updated successfully!");
    } catch {
      showToast("Failed to update profile.");
    } finally {
      setSavingProfile(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (pwForm.newPassword !== pwForm.confirmNew) {
      showToast("New passwords do not match.");
      return;
    }
    setSavingPw(true);
    try {
      await userService.changePassword({
        currentPassword: pwForm.currentPassword,
        newPassword: pwForm.newPassword,
      });
      showToast("Password changed successfully!");
      setPwForm({ currentPassword: "", newPassword: "", confirmNew: "" });
    } catch (err) {
      showToast(err.response?.data?.message || "Failed to change password.");
    } finally {
      setSavingPw(false);
    }
  };

  const displayUser = profile || user;

  const tabs = [
    { id: "profile",  label: "My Profile",  icon: CircleUserRound },
    { id: "orders",   label: "Orders",       icon: Package },
    { id: "wishlist", label: "Wishlist",     icon: Heart },
    { id: "settings", label: "Settings",     icon: Settings },
  ];

  if (!user) {
    return (
      <div className="profile-page">
        <div className="shell" style={{ textAlign: "center", paddingTop: 60 }}>
          <CircleUserRound size={64} strokeWidth={1} color="var(--green-600)" />
          <h1>Please sign in</h1>
          <Link className="button primary" to="/login">Sign in to your account</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <div className="page-hero">
        <div className="shell">
          <SectionTitle kicker="My account" title={<>Hello, <em>{displayUser?.name?.split(" ")[0]}.</em></>} />
        </div>
      </div>

      <div className="shell profile-layout">
        {/* Sidebar */}
        <aside className="profile-sidebar">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button key={id} className={`profile-tab ${activeTab === id ? "active" : ""}`} onClick={() => setActiveTab(id)}>
              <Icon size={16} /> {label}
            </button>
          ))}
          <button className="profile-tab profile-logout" onClick={logout}>Sign out</button>
        </aside>

        {/* Content */}
        <motion.div key={activeTab} className="profile-content" variants={reveal} initial="hidden" animate="visible">

          {activeTab === "profile" && (
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
                <h2 style={{ margin: 0 }}>Personal Information</h2>
                <button className="button outline" onClick={() => setEditing((v) => !v)} style={{ padding: "8px 16px", fontSize: 12 }}>
                  {editing ? "Cancel" : "Edit Profile"}
                </button>
              </div>

              {editing ? (
                <form onSubmit={handleSaveProfile} className="auth-form" style={{ maxWidth: 440 }}>
                  <div className="form-group">
                    <label htmlFor="profile-name">Full Name</label>
                    <input id="profile-name" value={editForm.name} onChange={(e) => setEditForm((f) => ({ ...f, name: e.target.value }))} required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="profile-phone">Phone</label>
                    <input id="profile-phone" value={editForm.phone} onChange={(e) => setEditForm((f) => ({ ...f, phone: e.target.value }))} placeholder="+91 XXXXX XXXXX" />
                  </div>
                  <button type="submit" className="button primary" disabled={savingProfile}>
                    {savingProfile ? "Saving…" : <>Save Changes <ArrowRight size={14} /></>}
                  </button>
                </form>
              ) : (
                <div className="profile-info-grid">
                  {[
                    { label: "Full Name",    value: displayUser?.name },
                    { label: "Email",        value: displayUser?.email },
                    { label: "Phone",        value: displayUser?.phone || "Not set" },
                    { label: "Member Since", value: displayUser?.createdAt ? new Date(displayUser.createdAt).toLocaleDateString("en-IN", { month: "long", year: "numeric" }) : "—" },
                  ].map(({ label, value }) => (
                    <div key={label} className="profile-info-item">
                      <label>{label}</label>
                      <p>{value}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === "orders" && (
            <div>
              <h2>My Orders</h2>
              <p style={{ color: "var(--muted)", marginBottom: 24, fontSize: 14 }}>
                View all your past and current orders.
              </p>
              <Link className="button primary" to="/orders">
                View All Orders <ArrowRight size={14} />
              </Link>
            </div>
          )}

          {activeTab === "wishlist" && (
            <div>
              <h2>My Wishlist</h2>
              <p style={{ color: "var(--muted)", marginBottom: 24, fontSize: 14 }}>
                Products you've saved for later.
              </p>
              <Link className="button primary" to="/wishlist">
                View Wishlist <ArrowRight size={14} />
              </Link>
            </div>
          )}

          {activeTab === "settings" && (
            <div>
              <h2>Change Password</h2>
              <form onSubmit={handleChangePassword} className="auth-form" style={{ maxWidth: 440, marginBottom: 48 }}>
                <div className="form-group">
                  <label htmlFor="pw-current">Current Password</label>
                  <input id="pw-current" type="password" value={pwForm.currentPassword} onChange={(e) => setPwForm((f) => ({ ...f, currentPassword: e.target.value }))} required />
                </div>
                <div className="form-group">
                  <label htmlFor="pw-new">New Password</label>
                  <input id="pw-new" type="password" value={pwForm.newPassword} onChange={(e) => setPwForm((f) => ({ ...f, newPassword: e.target.value }))} minLength={8} required />
                </div>
                <div className="form-group">
                  <label htmlFor="pw-confirm">Confirm New Password</label>
                  <input id="pw-confirm" type="password" value={pwForm.confirmNew} onChange={(e) => setPwForm((f) => ({ ...f, confirmNew: e.target.value }))} required />
                </div>
                <button type="submit" className="button primary" disabled={savingPw}>
                  {savingPw ? "Updating…" : <>Update Password <ArrowRight size={14} /></>}
                </button>
              </form>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}

export default Profile;
