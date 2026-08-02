import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Eye, EyeOff, ArrowRight } from "lucide-react";
import { reveal } from "../utils/animations";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const { showToast } = useToast();

  const [form, setForm] = useState({ email: "", password: "" });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Redirect to the page the user was trying to visit, or home
  const from = location.state?.from?.pathname || "/";

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(form.email, form.password);
      showToast("Welcome back to Neevar!");
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "Invalid email or password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-art" />
      <div className="auth-form-side">
        <motion.div className="auth-form-wrap" variants={reveal} initial="hidden" animate="visible">
          <Link to="/" className="auth-back">← Back to Neevar</Link>
          <p className="eyebrow"><span /> Welcome back</p>
          <h1>Sign in to<br /><em>your account.</em></h1>
          <p className="auth-subtitle">
            Don&apos;t have an account?{" "}
            <Link to="/register">Create one →</Link>
          </p>

          {error && <div className="auth-error">{error}</div>}

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="login-email">Email address</label>
              <input
                id="login-email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
                autoComplete="email"
              />
            </div>
            <div className="form-group">
              <label htmlFor="login-password">
                Password
                <Link to="/forgot-password" className="forgot-link">Forgot password?</Link>
              </label>
              <div className="input-with-icon">
                <input
                  id="login-password"
                  name="password"
                  type={showPw ? "text" : "password"}
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Your password"
                  required
                  autoComplete="current-password"
                />
                <button type="button" onClick={() => setShowPw((s) => !s)} aria-label="Toggle password">
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            <button type="submit" className="button primary auth-submit" disabled={loading}>
              {loading ? "Signing in…" : <>Sign in <ArrowRight size={15} /></>}
            </button>
          </form>

          {/* Dev shortcut hint */}
          {import.meta.env.DEV && (
            <p style={{ marginTop: 16, fontSize: 11, color: "var(--muted)", textAlign: "center" }}>
              <em>Server not running? The API call will fail gracefully.</em>
            </p>
          )}
        </motion.div>
      </div>
    </div>
  );
}

export default Login;
