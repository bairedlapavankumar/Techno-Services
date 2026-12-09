import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import http, { getApiErrorMessage } from "../api/http";
import { useAuth } from "../context/AuthContext";
import ApiStateBanner from "../components/ApiStateBanner";

const STATUS_LABELS = {
  new: "New",
  in_progress: "In Progress",
  resolved: "Resolved"
};

export default function AdminInquiriesPage() {
  const { user, logout } = useAuth();
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [savingId, setSavingId] = useState("");
  const [notesDraft, setNotesDraft] = useState({});
  const [toast, setToast] = useState("");

  const fetchInquiries = useCallback(() => {
    setLoading(true);
    setError("");
    const params = {};
    if (departmentFilter !== "all") params.department = departmentFilter;
    if (statusFilter !== "all") params.status = statusFilter;
    if (searchTerm.trim()) params.q = searchTerm.trim();

    http
      .get("/api/inquiries", { params })
      .then((res) => {
        const rows = Array.isArray(res.data) ? res.data : [];
        setInquiries(rows);
        const initialNotes = {};
        rows.forEach((item) => {
          initialNotes[item._id] = item.adminNotes || "";
        });
        setNotesDraft(initialNotes);
      })
      .catch((err) => setError(getApiErrorMessage(err)))
      .finally(() => setLoading(false));
  }, [departmentFilter, statusFilter, searchTerm]);

  useEffect(() => {
    fetchInquiries();
  }, [fetchInquiries]);

  const stats = useMemo(() => {
    return {
      total: inquiries.length,
      newCount: inquiries.filter((i) => (i.status || "new") === "new").length,
      inProgress: inquiries.filter((i) => i.status === "in_progress").length,
      resolved: inquiries.filter((i) => i.status === "resolved").length
    };
  }, [inquiries]);

  const handleStatusChange = async (id, nextStatus) => {
    setSavingId(id);
    setToast("");
    try {
      const res = await http.patch(`/api/inquiries/${id}`, { status: nextStatus });
      setInquiries((prev) => prev.map((item) => (item._id === id ? res.data : item)));
      setToast(`Updated status to "${STATUS_LABELS[nextStatus]}".`);
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setSavingId("");
    }
  };

  const handleSaveNotes = async (id) => {
    setSavingId(id);
    setToast("");
    try {
      const res = await http.patch(`/api/inquiries/${id}`, { adminNotes: notesDraft[id] || "" });
      setInquiries((prev) => prev.map((item) => (item._id === id ? res.data : item)));
      setToast("Saved coordinator notes.");
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setSavingId("");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this inquiry permanently?")) return;
    setSavingId(id);
    setToast("");
    try {
      await http.delete(`/api/inquiries/${id}`);
      setInquiries((prev) => prev.filter((item) => item._id !== id));
      setToast("Inquiry deleted.");
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setSavingId("");
    }
  };

  return (
    <>
      <section className="page-banner">
        <div className="hero-motif" aria-hidden="true" />
        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          <div className="breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <span>Admin Portal</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 16, flexWrap: "wrap" }}>
            <div>
              <h1>
                Inquiry Management <span className="text-red">Dashboard</span>
              </h1>
              <p>
                Signed in as <strong>{user?.name}</strong> ({user?.email}) &bull; Protected division routing for Techno Services &amp; Techno Cables
              </p>
            </div>
            <button className="btn btn-outline-light" type="button" onClick={logout}>
              Sign Out
            </button>
          </div>
        </div>
      </section>

      <section className="section bg-cultured">
        <div className="container">
          {/* Summary Stats */}
          <div className="admin-stats-grid">
            <div className="admin-stat-card">
              <span>Visible Inquiries</span>
              <strong>{stats.total}</strong>
            </div>
            <div className="admin-stat-card">
              <span>New</span>
              <strong style={{ color: "var(--brand-red)" }}>{stats.newCount}</strong>
            </div>
            <div className="admin-stat-card">
              <span>In Progress</span>
              <strong style={{ color: "var(--brand-navy)" }}>{stats.inProgress}</strong>
            </div>
            <div className="admin-stat-card">
              <span>Resolved</span>
              <strong style={{ color: "#1d5d2b" }}>{stats.resolved}</strong>
            </div>
          </div>

          {/* Filter Toolbar */}
          <div className="admin-toolbar">
            <input
              type="search"
              placeholder="Search name, organization, email, solution..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <select value={departmentFilter} onChange={(e) => setDepartmentFilter(e.target.value)}>
              <option value="all">All Divisions</option>
              <option value="Techno Services">Techno Services</option>
              <option value="Techno Cables">Techno Cables</option>
            </select>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="all">All Statuses</option>
              <option value="new">New</option>
              <option value="in_progress">In Progress</option>
              <option value="resolved">Resolved</option>
            </select>
            <button className="btn btn-outline-dark" type="button" onClick={fetchInquiries}>
              Refresh
            </button>
          </div>

          {toast && (
            <div className="form-status success" role="status" style={{ marginBottom: 18 }}>
              {toast}
            </div>
          )}

          {loading || error ? (
            <ApiStateBanner loading={loading} error={error} loadingText="Loading inquiries..." onRetry={fetchInquiries} />
          ) : inquiries.length === 0 ? (
            <div className="loading-banner">No matching inquiries found.</div>
          ) : (
            <div className="admin-inquiry-list">
              {inquiries.map((inq) => {
                const statusVal = inq.status || "new";
                return (
                  <article className="admin-inquiry-card" key={inq._id}>
                    <div className="admin-inquiry-head">
                      <div>
                        <span className={`status-pill status-pill--${statusVal}`}>{STATUS_LABELS[statusVal]}</span>
                        <span className="status-pill status-pill--dept">{inq.department}</span>
                        <span className="status-pill status-pill--mail">Email: {inq.emailStatus}</span>
                      </div>
                      <div style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
                        {new Date(inq.createdAt).toLocaleString()}
                      </div>
                    </div>

                    <div className="admin-inquiry-body">
                      <div>
                        <h3>
                          {inq.name} &mdash; <span>{inq.organization}</span>
                        </h3>
                        <p className="admin-meta-line">
                          <strong>Requested:</strong> {inq.solution}
                        </p>
                        <p className="admin-meta-line">
                          <strong>Contact:</strong> <a href={`mailto:${inq.email}`}>{inq.email}</a> &bull;{" "}
                          <a href={`tel:${inq.phone}`}>{inq.phone}</a>
                        </p>
                        <p className="admin-meta-line">
                          <strong>Routed To:</strong> {(inq.routedTo || []).join(" / ")}
                        </p>
                        {inq.message && <div className="admin-message-box">{inq.message}</div>}
                      </div>

                      <div className="admin-actions-col">
                        <div className="form-group" style={{ marginBottom: 12 }}>
                          <label htmlFor={`status-${inq._id}`}>Workflow Status</label>
                          <select
                            id={`status-${inq._id}`}
                            value={statusVal}
                            disabled={savingId === inq._id}
                            onChange={(e) => handleStatusChange(inq._id, e.target.value)}
                          >
                            <option value="new">New</option>
                            <option value="in_progress">In Progress</option>
                            <option value="resolved">Resolved</option>
                          </select>
                        </div>

                        <div className="form-group" style={{ marginBottom: 12 }}>
                          <label htmlFor={`notes-${inq._id}`}>Coordinator Notes</label>
                          <textarea
                            id={`notes-${inq._id}`}
                            rows={2}
                            placeholder="Internal follow-up notes..."
                            value={notesDraft[inq._id] ?? ""}
                            onChange={(e) => setNotesDraft((prev) => ({ ...prev, [inq._id]: e.target.value }))}
                          />
                        </div>

                        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                          <button
                            className="btn btn-outline-dark"
                            type="button"
                            disabled={savingId === inq._id}
                            onClick={() => handleSaveNotes(inq._id)}
                            style={{ padding: "8px 14px", fontSize: "0.82rem" }}
                          >
                            Save Notes
                          </button>
                          <button
                            className="btn btn-danger-outline"
                            type="button"
                            disabled={savingId === inq._id}
                            onClick={() => handleDelete(inq._id)}
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
