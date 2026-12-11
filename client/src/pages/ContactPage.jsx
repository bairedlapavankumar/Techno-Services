import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import PhotoSlot from "../components/PhotoSlot";
import http, { getApiErrorMessage } from "../api/http";
import { getGoogleMapsDirectionsUrl, HEAD_OFFICE_ADDRESS } from "../utils/maps";

const SOLUTION_OPTIONS = [
  {
    value: "Integrated Security & Surveillance",
    label: "Techno Services — Integrated Total Security & Surveillance",
    department: "Techno Services",
    emails: ["info@technoindia.com", "victor@technoindia.com"]
  },
  {
    value: "Video Management Surveillance System (VMS)",
    label: "Techno Services — Video Management Surveillance System (VMS)",
    department: "Techno Services",
    emails: ["info@technoindia.com", "victor@technoindia.com"]
  },
  {
    value: "Access Control Systems",
    label: "Techno Services — Access Control Systems (Biometric / RFID / iButton)",
    department: "Techno Services",
    emails: ["info@technoindia.com", "victor@technoindia.com"]
  },
  {
    value: "Colour Under Vehicle Surveillance System (CUVSS)",
    label: "Techno Services — Colour Under Vehicle Surveillance System (CUVSS)",
    department: "Techno Services",
    emails: ["info@technoindia.com", "victor@technoindia.com"]
  },
  {
    value: "Perimeter Intrusion Detection System (PIDS)",
    label: "Techno Services — Perimeter Intrusion Detection System (PIDS)",
    department: "Techno Services",
    emails: ["info@technoindia.com", "victor@technoindia.com"]
  },
  {
    value: "Concealed Object Detection System (COD)",
    label: "Techno Services — Concealed Object Detection System (COD)",
    department: "Techno Services",
    emails: ["info@technoindia.com", "victor@technoindia.com"]
  },
  {
    value: "Communication Backbone Network (FOC / Ethernet / Wireless)",
    label: "Techno Services — Communication Backbone Network",
    department: "Techno Services",
    emails: ["info@technoindia.com", "victor@technoindia.com"]
  },
  {
    value: "Techno Cables — RF Coaxial / Tri-Axial / PTFE",
    label: "Techno Cables — RF Coaxial / Tri-Axial / PTFE Cables",
    department: "Techno Cables",
    emails: ["nshankar@technocables.com", "genl@technocables.com"]
  },
  {
    value: "Techno Cables — Control / Instrumentation / Assemblies",
    label: "Techno Cables — Control / Instrumentation / RF Assemblies",
    department: "Techno Cables",
    emails: ["nshankar@technocables.com", "genl@technocables.com"]
  },
  {
    value: "Techno Cables — Ex-Stock Specialty Cables",
    label: "Techno Cables — Ex-Stock Specialty Cables",
    department: "Techno Cables",
    emails: ["nshankar@technocables.com", "genl@technocables.com"]
  }
];

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialService =
    searchParams.get("service") === "cables"
      ? "Techno Cables — RF Coaxial / Tri-Axial / PTFE"
      : "Integrated Security & Surveillance";

  const [form, setForm] = useState({
    name: "",
    organization: "",
    email: "",
    phone: "",
    solution: initialService,
    message: ""
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    if (searchParams.get("service") === "cables") {
      setForm((prev) => ({
        ...prev,
        solution: "Techno Cables — RF Coaxial / Tri-Axial / PTFE"
      }));
    }
  }, [searchParams]);

  const activeRoute =
    SOLUTION_OPTIONS.find((opt) => opt.value === form.solution) || SOLUTION_OPTIONS[0];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);
    try {
      const res = await http.post("/api/inquiries", { ...form, sourcePage: "contact" });
      const data = res.data;

      setStatus({
        type: "success",
        emailStatus: data.emailStatus,
        department: data.department,
        routedTo: data.routedTo || activeRoute.emails,
        inquiryId: data.inquiryId,
        mailtoUrl: data.mailtoUrl,
        name: form.name,
        solution: form.solution
      });
      setForm({
        name: "",
        organization: "",
        email: "",
        phone: "",
        solution: activeRoute.value,
        message: ""
      });
    } catch (err) {
      setStatus({ type: "error", text: getApiErrorMessage(err, "Unable to submit inquiry.") });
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
            <Link to="/">Home</Link> <span>/</span> <span>Contact Us</span>
          </div>
          <h1>
            Connect With <span className="text-red">Techno Services &amp; Cables</span>
          </h1>
          <p>
            Reach our Secunderabad headquarters for customized electronic security system design, turnkey installation, or Techno Cables specialty orders.
          </p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container contact-grid">
          <div>
            <div className="contact-card">
              <span className="eyebrow">Headquarters</span>
              <h2 style={{ fontSize: "1.6rem", marginBottom: 8 }}>Techno Services Pvt. Ltd.</h2>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.94rem" }}>
                Design, installation, and maintenance of integrated security &amp; surveillance solutions across India.
              </p>

              <div className="contact-list">
                <div className="contact-row">
                  <div className="contact-row__icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <div>
                    <strong>Address</strong>
                    <div>
                      <a
                        className="map-address-link"
                        href={getGoogleMapsDirectionsUrl(HEAD_OFFICE_ADDRESS)}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Open in Google Maps for navigation"
                      >
                        9-1-164, 4th Floor, Amsri Plaza, S.D. Road,<br />
                        Secunderabad &ndash; 500 003, India
                        <span className="map-address-cue">Navigate in Google Maps &rarr;</span>
                      </a>
                    </div>
                  </div>
                </div>

                <div className="contact-row">
                  <div className="contact-row__icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </div>
                  <div>
                    <strong>Phone &amp; Fax</strong>
                    <div>
                      Tel: <a href="tel:+914027701047">+91-40-27701047</a> / <a href="tel:+914027701282">27701282</a>
                    </div>
                    <div>Fax: +91-40-27703262</div>
                  </div>
                </div>

                <div className="contact-row">
                  <div className="contact-row__icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  </div>
                  <div>
                    <strong>Email</strong>
                    <div>
                      Techno Services: <a href="mailto:info@technoindia.com" style={{ color: "var(--brand-red)", fontWeight: 600 }}>info@technoindia.com</a> / <a href="mailto:victor@technoindia.com" style={{ color: "var(--brand-red)", fontWeight: 600 }}>victor@technoindia.com</a>
                    </div>
                    <div>
                      Techno Cables: <a href="mailto:nshankar@technocables.com" style={{ color: "var(--brand-red)", fontWeight: 600 }}>nshankar@technocables.com</a> / <a href="mailto:genl@technocables.com" style={{ color: "var(--brand-red)", fontWeight: 600 }}>genl@technocables.com</a>
                    </div>
                  </div>
                </div>

                <div className="contact-row">
                  <div className="contact-row__icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="2" y1="12" x2="22" y2="12" />
                    </svg>
                  </div>
                  <div>
                    <strong>Group Manufacturing &amp; Branches</strong>
                    <div>
                      <Link to="/cables" style={{ color: "var(--brand-red)", fontWeight: 600 }}>
                        Techno Cables Pvt. Ltd. (Secunderabad, Bangalore &amp; Visakhapatnam) &rarr;
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div style={{ marginTop: 24 }}>
              <a
                href={getGoogleMapsDirectionsUrl(HEAD_OFFICE_ADDRESS)}
                target="_blank"
                rel="noopener noreferrer"
                title="Open Secunderabad Head Office in Google Maps"
                style={{ display: "block" }}
              >
                <PhotoSlot
                  src="/images/office-secunderabad.jpg"
                  badge="Photo Slot • Office Location"
                  title="Amsri Plaza, S.D. Road, Secunderabad"
                  ratio="16x9"
                  variant="light"
                />
              </a>
            </div>
          </div>

          <form className="contact-form" id="inquiryForm" onSubmit={handleSubmit}>
            <span className="eyebrow">Request Consultation</span>
            <h2 style={{ fontSize: "1.6rem", marginBottom: 8 }}>Project &amp; Cable Inquiry</h2>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.94rem", marginBottom: 24 }}>
              Inquiries are saved to MongoDB and automatically routed by division to Techno Services or Techno Cables.
            </p>

            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  id="name"
                  type="text"
                  required
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label htmlFor="org">Organization / Agency *</label>
                <input
                  id="org"
                  type="text"
                  required
                  placeholder="Organization name"
                  value={form.organization}
                  onChange={(e) => setForm({ ...form, organization: e.target.value })}
                />
              </div>
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="email">Work Email *</label>
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="name@organization.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone Number *</label>
                <input
                  id="phone"
                  type="tel"
                  required
                  placeholder="+91-XXXXXXXXXX"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="solution">Primary Solution / Product *</label>
              <select
                id="solution"
                value={form.solution}
                onChange={(e) => setForm({ ...form, solution: e.target.value })}
              >
                {SOLUTION_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <div
                style={{
                  marginTop: 6,
                  padding: "10px 12px",
                  background: "var(--surface-cultured)",
                  borderLeft: "3px solid var(--brand-red)",
                  fontSize: "0.84rem",
                  color: "var(--text-secondary)"
                }}
              >
                <strong>Email Routing:</strong> {activeRoute.department} &rarr;{" "}
                <span style={{ color: "var(--brand-navy)", fontWeight: 600 }}>
                  {activeRoute.emails.join(" / ")}
                </span>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="message">Site Scope / Cable Specifications</label>
              <textarea
                id="message"
                rows={5}
                placeholder="Describe campus size, number of gates/buildings, or cable part numbers and lengths..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
            </div>

            <button className="btn btn-primary" type="submit" style={{ width: "100%" }} disabled={submitting}>
              {submitting ? "Sending & Saving Inquiry..." : `Send Inquiry to ${activeRoute.department}`}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </button>

            {status?.type === "success" && (
              <div className="form-status success">
                <div>
                  Thank you, <strong>{status.name}</strong>. Your inquiry for <strong>{status.solution}</strong> has been saved (Ref: <code>{status.inquiryId}</code>) and routed to <strong>{status.department}</strong> ({status.routedTo.join(" / ")}).
                </div>
                {status.emailStatus === "sent" ? (
                  <div style={{ marginTop: 8 }}>
                    Email dispatch succeeded automatically via SMTP.
                  </div>
                ) : (
                  <div style={{ marginTop: 10, display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
                    <a
                      className="btn btn-primary"
                      style={{ padding: "8px 14px", fontSize: "0.82rem" }}
                      href={status.mailtoUrl}
                    >
                      Send via Email App ({status.routedTo.join(", ")})
                    </a>
                    <span style={{ fontSize: "0.8rem", color: "#2d5a36" }}>
                      (Configure SMTP in <code>server/.env</code> for automatic background email delivery.)
                    </span>
                  </div>
                )}
              </div>
            )}

            {status?.type === "error" && <div className="form-status error">{status.text}</div>}
          </form>
        </div>
      </section>
    </>
  );
}
