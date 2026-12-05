import { Link } from "react-router-dom";
import PhotoSlot from "../components/PhotoSlot";

export default function AboutPage() {
  return (
    <>
      <section className="page-banner">
        <div className="hero-motif" aria-hidden="true" />
        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          <div className="breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <span>About Us</span>
          </div>
          <h1>
            Group Background &amp; <span className="text-red">Engineering Legacy</span>
          </h1>
          <p>
            Over four decades of electronics, specialty cable manufacturing, IT, and mission-critical security &amp; surveillance expertise originating in Hyderabad in 1980.
          </p>
        </div>
      </section>

      <section className="section bg-white" id="background">
        <div className="container split-grid">
          <div>
            <span className="eyebrow">Since 1980</span>
            <h2 className="section-heading">From Electronics Pioneers to Integrated Security Leaders</h2>
            <p className="section-lead">
              The activities of the Techno Group started in 1980 in Hyderabad in South India. Today, the group’s capabilities span manufacturing, marketing, and consultancy across electronics, computer education, Digitization, GIS, AVLS, Biometric &amp; Image Processing, Security &amp; Surveillance Solutions, and specialty cables.
            </p>
            <p style={{ color: "var(--text-secondary)" }}>
              Techno Services Pvt. Ltd. was established in 1999 to focus on Electronic Security &amp; Surveillance Solutions, Digitization, Data Conversion, Transaction Processing, and IT Training—complementing our manufacturing arm Techno Cables Pvt. Ltd. (established 1986).
            </p>
            <div style={{ marginTop: 20 }}>
              <Link className="link-arrow" to="/cables">
                Explore Techno Cables Pvt. Ltd.
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>

          <PhotoSlot
            src="/images/about-team.jpg"
            badge="Photo Slot • Leadership / Team"
            title="Techno Services Engineering & Leadership"
            hint="Recommended: 1200 x 900 px team portrait or Secunderabad office photo"
            ratio="4x3"
            variant="light"
          />
        </div>

        <div className="container">
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-year">1980</div>
              <h3>Techno Services Founded</h3>
              <p>Set up in Hyderabad as a specialized marketing &amp; consultancy organization in electronics components, specialty wires &amp; cables, and organic chemicals.</p>
            </div>
            <div className="timeline-item">
              <div className="timeline-year">1986</div>
              <h3>Techno Systems Established</h3>
              <p>Marketing footprint enlarged with Techno Systems specializing in electronics-related systems, later consolidated into Techno Services.</p>
            </div>
            <div className="timeline-item">
              <div className="timeline-year">1986</div>
              <h3>Techno Cables Pvt. Ltd.</h3>
              <p>
                Dedicated manufacturing unit promoted for specialty wires, coaxial cables, and data &amp; communication cables (<Link to="/cables" style={{ color: "var(--brand-red)", fontWeight: 600 }}>View Techno Cables</Link>).
              </p>
            </div>
            <div className="timeline-item">
              <div className="timeline-year">1999</div>
              <h3>Techno Services Pvt. Ltd.</h3>
              <p>Established to focus on Security &amp; Surveillance Solutions, Digitization, BPO / Transaction Processing, and IT Training &amp; Soft Skills Development.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-cultured" id="certifications">
        <div className="container">
          <span className="eyebrow">Certified Expertise</span>
          <h2 className="section-heading">System Integration &amp; Analytics Credentials</h2>
          <p className="section-lead">
            Recognized for engineering precision in IP Video Surveillance, third-party subsystem interfacing, and intelligent video analytics.
          </p>

          <div className="cert-grid">
            <div className="cert-card">
              <PhotoSlot src="/images/partner-pelco.png" badge="Logo Slot" title="Pelco Partner Logo" ratio="logo" variant="light" logo />
              <div>
                <h3>Certified System Integrator</h3>
                <ul className="cert-list">
                  <li>Pelco Certified System Designers</li>
                  <li>Pelco Certified System Technicians</li>
                  <li>16+ Years of Experience in IP Video Surveillance</li>
                  <li>Specialization in 3rd-Party System Integration</li>
                </ul>
              </div>
            </div>

            <div className="cert-card">
              <PhotoSlot src="/images/partner-ibm.png" badge="Logo Slot" title="IBM Partner Logo" ratio="logo" variant="light" logo />
              <div>
                <h3>IBM Business Partner &mdash; Video Analytics</h3>
                <ul className="cert-list">
                  <li>IBM Certified Intelligent Video Analytics &mdash; Technical Professionals</li>
                  <li>IBM Certified Intelligent Video Analytics &mdash; Sales Professionals</li>
                  <li>Enterprise-grade real-time surveillance analytics</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
