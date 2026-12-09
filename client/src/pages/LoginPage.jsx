import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getApiErrorMessage } from "../api/http";

export default function LoginPage() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || "/admin/inquiries";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  if (isAuthenticated) {
    return <Navigate to={from} replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      await login(email.trim(), password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(getApiErrorMessage(err, "Authentication failed."));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section className="page-banner">
        <div className="hero-motif" aria-hidden="true" />
        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          <div className="breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <span>Staff Portal Login</span>
          </div>
          <h1>
            Administrator <span className="text-red">Sign In</span>
          </h1>
          <p>Authorized portal for Techno Services &amp; Techno Cables engineering and sales coordinators.</p>
        </div>
      </section>

      <section className="section bg-cultured">
        <div className="container" style={{ maxWidth: 520 }}>
          <form className="contact-form" onSubmit={handleSubmit}>
            <span className="eyebrow">Protected Access</span>
            <h2 style={{ fontSize: "1.5rem", marginBottom: 8 }}>Inquiry Management Portal</h2>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.92rem", marginBottom: 22 }}>
              Sign in with your administrator credentials to review, track, and update client inquiries.
            </p>

            <div className="form-group">
              <label htmlFor="admin-email">Administrator Email</label>
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="username"
                placeholder="admin@technoindia.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="admin-password">Password</label>
              <div style={{ position: "relative" }}>
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={{ paddingRight: 80 }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  style={{
                    position: "absolute",
                    right: 10,
                    top: "50%",
                    transform: "translateY(-50%)",
                    border: "none",
                    background: "transparent",
                    color: "var(--brand-navy)",
                    fontWeight: 600,
                    fontSize: "0.8rem"
                  }}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {error && (
              <div className="form-status error" role="alert" style={{ marginBottom: 16 }}>
                {error}
              </div>
            )}

            <button className="btn btn-primary" type="submit" style={{ width: "100%" }} disabled={submitting}>
              {submitting ? "Signing In..." : "Sign In to Dashboard"}
            </button>

            <div style={{ marginTop: 18, fontSize: "0.84rem", color: "var(--text-muted)", textAlign: "center" }}>
              <Link to="/" style={{ color: "var(--brand-navy)", fontWeight: 600 }}>
                &larr; Return to Public Website
              </Link>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
