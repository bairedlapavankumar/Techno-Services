import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PhotoSlot from "../components/PhotoSlot";
import ApiStateBanner from "../components/ApiStateBanner";
import http, { getApiErrorMessage } from "../api/http";

export default function SolutionsPage() {
  const [solutions, setSolutions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadSolutions = useCallback(() => {
    setLoading(true);
    setError("");
    http
      .get("/api/solutions")
      .then((res) => {
        if (Array.isArray(res.data)) setSolutions(res.data);
      })
      .catch((err) => setError(getApiErrorMessage(err)))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    loadSolutions();
  }, [loadSolutions]);

  return (
    <>
      <section className="page-banner">
        <div className="hero-motif" aria-hidden="true" />
        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          <div className="breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <span>Solutions</span>
          </div>
          <h1>
            Electronic Security &amp; <span className="text-red">Surveillance Solutions</span>
          </h1>
          <p>
            Customized total security architectures uniting field sensors, access checkpoints, optical screening, and centralized video management across large sensitive campuses.
          </p>
        </div>
      </section>

      <div className="container">
        {loading || error || solutions.length === 0 ? (
          <div style={{ padding: "48px 0" }}>
            <ApiStateBanner
              loading={loading}
              error={error}
              loadingText="Loading security solutions..."
              onRetry={loadSolutions}
            />
          </div>
        ) : (
          solutions.map((sol, idx) => (
            <section className="solution-block" id={sol.slug} key={sol.slug}>
              <div className={`solution-grid ${idx % 2 === 1 ? "solution-grid--reverse" : ""}`}>
                <div className="solution-content">
                  <span className="eyebrow">{sol.eyebrow}</span>
                  <h2 className="section-heading">{sol.title}</h2>
                  <p className="section-lead">{sol.summary}</p>
                  <div className="spec-columns">
                    {sol.specColumns.map((col, cIdx) => (
                      <div className="spec-box" key={cIdx}>
                        <h4>{col.heading}</h4>
                        <ul>
                          {col.items.map((item, iIdx) => (
                            <li key={iIdx}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  {sol.slug === "cables" && (
                    <div style={{ marginTop: 22 }}>
                      <Link className="btn btn-primary" to="/cables">
                        Open Full Techno Cables Catalog
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M5 12h14M13 5l7 7-7 7" />
                        </svg>
                      </Link>
                    </div>
                  )}
                </div>
                <div>
                  <PhotoSlot
                    src={sol.photoSlot.file}
                    badge={sol.photoSlot.badge}
                    title={sol.photoSlot.title}
                    hint={sol.photoSlot.hint}
                    ratio="4x3"
                    variant="light"
                  />
                </div>
              </div>
            </section>
          ))
        )}
      </div>

      <section className="cta-band">
        <div className="container cta-band__inner">
          <div>
            <span className="eyebrow eyebrow--light">Tailored Integration</span>
            <h2 className="section-heading" style={{ marginBottom: 8 }}>
              Need a Custom Multi-System Architecture?
            </h2>
            <p style={{ color: "var(--text-inverse-muted)", margin: 0 }}>
              Our Pelco and IBM certified engineers design custom interfaces across all security subsystems.
            </p>
          </div>
          <Link className="btn btn-primary" to="/contact">
            Contact Engineering Team
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </section>
    </>
  );
}
