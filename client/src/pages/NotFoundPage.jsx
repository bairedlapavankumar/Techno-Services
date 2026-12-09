import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <section className="section bg-cultured">
      <div className="container" style={{ textAlign: "center", maxWidth: 640, padding: "48px 24px" }}>
        <span className="eyebrow">404 Error</span>
        <h1 className="section-heading" style={{ marginBottom: 14 }}>
          Page Not Found
        </h1>
        <p className="section-lead" style={{ margin: "0 auto 28px" }}>
          The page you requested could not be located on Techno Services Pvt. Ltd. or Techno Cables Pvt. Ltd.
        </p>
        <div style={{ display: "flex", justifyContent: "center", gap: 14, flexWrap: "wrap" }}>
          <Link className="btn btn-primary" to="/">
            Go to Homepage
          </Link>
          <Link className="btn btn-outline-dark" to="/solutions">
            Explore Solutions
          </Link>
          <Link className="btn btn-outline-dark" to="/cables">
            Techno Cables
          </Link>
        </div>
      </div>
    </section>
  );
}
