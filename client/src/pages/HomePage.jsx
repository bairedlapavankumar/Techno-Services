import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PhotoSlot from "../components/PhotoSlot";
import ApiStateBanner from "../components/ApiStateBanner";
import http, { getApiErrorMessage } from "../api/http";

const HERO_SLIDES = [
  {
    kicker: "Techno Services Pvt. Ltd. • Est. 1999",
    titleStart: "Electronic Security &",
    titleHighlight: "Surveillance Solutions",
    desc: "We design, install, and maintain customized, multi-layer integrated security and surveillance systems for small establishments to sprawling, highly sensitive campuses spanning thousands of acres.",
    primaryLabel: "Explore Solutions",
    primaryTo: "/solutions",
    secondaryLabel: "View Our Clients",
    secondaryTo: "/clients",
    photo: {
      src: "/images/hero-surveillance.jpg",
      badge: "Photo Slot • Hero 01",
      title: "Command & Surveillance Control Room",
      hint: "Recommended: 1600 x 1000 px wide-angle operations center or enterprise IP camera deployment"
    }
  },
  {
    kicker: "Multi-Layer Defence & Perimeter Protection",
    titleStart: "Impregnable Campus &",
    titleHighlight: "Perimeter Security",
    desc: "Combining Perimeter Intrusion Detection (PIDS), Colour Under Vehicle Surveillance (CUVSS), Biometric/RFID Access Control, and Non-Contact Concealed Object Detection into one unified command interface.",
    primaryLabel: "Perimeter & Gate Systems",
    primaryTo: "/solutions#pids",
    secondaryLabel: "Schedule Site Assessment",
    secondaryTo: "/contact",
    photo: {
      src: "/images/hero-perimeter.jpg",
      badge: "Photo Slot • Hero 02",
      title: "Perimeter Fence & Entry Gate Checkpoint",
      hint: "Recommended: 1600 x 1000 px perimeter sensor fencing or CUVSS vehicle inspection bay"
    }
  },
  {
    kicker: "Techno Cables Pvt. Ltd. • Est. 1986",
    titleStart: "Specialty RF, Control &",
    titleHighlight: "Data Cables",
    desc: "In-house manufacturing of RF Coaxial cables up to 1.5 GHz, Tri-Axial EMC, PTFE, Control, and Instrumentation cables approved by LSCO (Defence), C-DOT, TEC, and CACT.",
    primaryLabel: "Explore Techno Cables",
    primaryTo: "/cables",
    secondaryLabel: "Our Certifications",
    secondaryTo: "/about#certifications",
    photo: {
      src: "/images/hero-analytics.jpg",
      badge: "Photo Slot • Hero 03",
      title: "Video Analytics, PTZ & Specialty Cabling",
      hint: "Recommended: 1600 x 1000 px outdoor PTZ cameras, video wall, or Techno Cables manufacturing"
    }
  }
];

export default function HomePage() {
  const [slideIdx, setSlideIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [solutions, setSolutions] = useState([]);
  const [activeSlug, setActiveSlug] = useState("vms");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadSolutions = useCallback(() => {
    setLoading(true);
    setError("");
    http
      .get("/api/solutions")
      .then((res) => {
        const data = res.data;
        if (Array.isArray(data) && data.length) {
          setSolutions(data);
          setActiveSlug(data[0].slug);
        }
      })
      .catch((err) => setError(getApiErrorMessage(err)))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    loadSolutions();
  }, [loadSolutions]);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(id);
  }, [paused]);

  const activeSolution = solutions.find((s) => s.slug === activeSlug) || solutions[0];

  return (
    <>
      {/* Hero Carousel */}
      <section
        className="hero-section"
        aria-label="Featured Security & Surveillance Solutions"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="hero-motif" aria-hidden="true" />
        <div className="hero-slides">
          {HERO_SLIDES.map((slide, idx) => (
            <div key={idx} className={`hero-slide ${idx === slideIdx ? "active" : ""}`}>
              <div className="container hero-grid">
                <div>
                  <div className="hero-kicker">{slide.kicker}</div>
                  <h1 className="hero-title">
                    {slide.titleStart} <span>{slide.titleHighlight}</span>
                  </h1>
                  <p className="hero-desc">{slide.desc}</p>
                  <div className="hero-actions">
                    <Link className="btn btn-primary" to={slide.primaryTo}>
                      {slide.primaryLabel}
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M5 12h14M13 5l7 7-7 7" />
                      </svg>
                    </Link>
                    <Link className="btn btn-outline-light" to={slide.secondaryTo}>
                      {slide.secondaryLabel}
                    </Link>
                  </div>
                </div>
                <div className="hero-visual">
                  <PhotoSlot
                    src={slide.photo.src}
                    badge={slide.photo.badge}
                    title={slide.photo.title}
                    hint={slide.photo.hint}
                    ratio="16x10"
                    variant="dark"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="hero-controls">
          <div className="container hero-controls-inner">
            <div className="hero-tabs" role="tablist" aria-label="Hero slides">
              <button
                className={`hero-tab ${slideIdx === 0 ? "active" : ""}`}
                type="button"
                onClick={() => setSlideIdx(0)}
              >
                <span>01</span> Total Security Solutions
              </button>
              <button
                className={`hero-tab ${slideIdx === 1 ? "active" : ""}`}
                type="button"
                onClick={() => setSlideIdx(1)}
              >
                <span>02</span> Multi-Layer Perimeter Protection
              </button>
              <button
                className={`hero-tab ${slideIdx === 2 ? "active" : ""}`}
                type="button"
                onClick={() => setSlideIdx(2)}
              >
                <span>03</span> Techno Cables &amp; Integration
              </button>
            </div>
            <div className="hero-arrows">
              <button
                className="hero-arrow-btn"
                type="button"
                aria-label="Previous slide"
                onClick={() => setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>
              <button
                className="hero-arrow-btn"
                type="button"
                aria-label="Next slide"
                onClick={() => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Promise & Heritage Split */}
      <section className="section bg-white">
        <div className="container split-grid">
          <div>
            <span className="eyebrow">Customized Total Security</span>
            <h2 className="section-heading">
              Securing Critical Infrastructure Across <span className="text-red">Every Layer</span>
            </h2>
            <p className="section-lead">
              Our integrated perimeter intrusion detection, video surveillance, and access control systems—along with specialized detection and communication subsystems—deliver high-end, multi-layer, impregnable security coverage for sensitive organizations across India.
            </p>
            <p style={{ color: "var(--text-secondary)" }}>
              From compact establishments to expansive defence, space, and industrial campuses spanning thousands of acres with numerous buildings and multi-point entry/exit gates, Techno Services Pvt. Ltd. and Techno Cables Pvt. Ltd. engineer end-to-end protection.
            </p>
            <div style={{ marginTop: 24, display: "flex", gap: 24, flexWrap: "wrap" }}>
              <Link className="link-arrow" to="/about">
                Our Heritage Since 1980
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </Link>
              <Link className="link-arrow" to="/cables">
                Explore Techno Cables Pvt. Ltd.
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            <div className="metrics-strip">
              <div>
                <div className="metric-card__val">1980</div>
                <div className="metric-card__label">Group Founded in Hyderabad</div>
              </div>
              <div>
                <div className="metric-card__val">1986</div>
                <div className="metric-card__label">Techno Cables Mfg. Est.</div>
              </div>
              <div>
                <div className="metric-card__val">1999</div>
                <div className="metric-card__label">Techno Services Pvt. Ltd.</div>
              </div>
              <div>
                <div className="metric-card__val">18+</div>
                <div className="metric-card__label">Defence, Space &amp; PSU Clients</div>
              </div>
            </div>
          </div>

          <div>
            <PhotoSlot
              src="/images/about-company.jpg"
              badge="Photo Slot • Corporate"
              title="Techno Services Office or Field Installation"
              hint="Recommended: 1200 x 900 px Secunderabad office, engineering team, or live campus deployment"
              ratio="4x3"
              variant="light"
            />
          </div>
        </div>
      </section>

      {/* Capabilities Interactive Showcase */}
      <section className="section bg-cultured" id="capabilities">
        <div className="container">
          <span className="eyebrow">Capabilities &amp; Subsystems</span>
          <h2 className="section-heading">Integrated Security, Surveillance &amp; Cable Modules</h2>
          <p className="section-lead">
            Powered by live specifications from our engineering database—every module integrates seamlessly into a unified control room architecture.
          </p>

          {loading || error || solutions.length === 0 ? (
            <ApiStateBanner
              loading={loading}
              error={error}
              loadingText="Loading security & cable capabilities..."
              onRetry={loadSolutions}
            />
          ) : (
            <div className="capabilities-layout">
              <div className="cap-tabs" role="tablist" aria-label="Security Capabilities">
                {solutions.map((item) => (
                  <button
                    key={item.slug}
                    className={`cap-tab-btn ${item.slug === activeSlug ? "active" : ""}`}
                    type="button"
                    role="tab"
                    aria-selected={item.slug === activeSlug}
                    onClick={() => setActiveSlug(item.slug)}
                  >
                    <span>{item.tabLabel}</span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M13 5l7 7-7 7" />
                    </svg>
                  </button>
                ))}
              </div>

              {activeSolution && (
                <article className="cap-panel" key={activeSolution.slug}>
                  <div className="cap-panel-grid">
                    <div>
                      <span className="eyebrow eyebrow--red">{activeSolution.eyebrow}</span>
                      <h3>{activeSolution.title}</h3>
                      <p style={{ color: "var(--text-secondary)" }}>{activeSolution.summary}</p>
                      <ul className="cap-bullets">
                        {activeSolution.highlights.map((h, i) => (
                          <li key={i}>{h}</li>
                        ))}
                      </ul>
                      <Link className="link-arrow" to={activeSolution.detailRoute}>
                        {activeSolution.slug === "cables"
                          ? "Open Techno Cables Catalog & Specs"
                          : "View Full Specifications"}
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M5 12h14M13 5l7 7-7 7" />
                        </svg>
                      </Link>
                    </div>
                    <PhotoSlot
                      src={activeSolution.photoSlot.file}
                      badge={activeSolution.photoSlot.badge}
                      title={activeSolution.photoSlot.title}
                      hint={activeSolution.photoSlot.hint}
                      ratio="4x3"
                      variant="light"
                    />
                  </div>
                </article>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Dark Architecture Spotlight */}
      <section className="section bg-dark">
        <div className="container">
          <div className="split-grid" style={{ marginBottom: 42 }}>
            <div>
              <span className="eyebrow eyebrow--light">Unified Command Architecture</span>
              <h2 className="section-heading">Custom-Tailored Subsystem Interfacing</h2>
              <p className="section-lead">
                True security isn’t isolated hardware. We specialize in 3rd-party system integration—connecting perimeter sensors, gates, cameras, specialty cables, and alarms into a single intelligent command post.
              </p>
            </div>
            <PhotoSlot
              src="/images/command-center.jpg"
              badge="Photo Slot • Command Center"
              title="Integrated Security Operations & Video Wall"
              hint="Recommended: 1600 x 900 px control room workstation & mapping display"
              ratio="16x9"
              variant="dark"
            />
          </div>

          <div className="arch-grid">
            <div className="arch-card">
              <div className="arch-card__num">LAYER 01 &bull; PERIMETER</div>
              <h3>Fence &amp; Outer Boundary</h3>
              <p>Digital microphonic triboelectric fence sensors detect cutting, climbing, or lifting with adaptive false-alarm rejection.</p>
            </div>
            <div className="arch-card">
              <div className="arch-card__num">LAYER 02 &bull; CHECKPOINT</div>
              <h3>Gate &amp; Undercarriage Screening</h3>
              <p>CUVSS undercarriage imaging paired with GEN 2 non-contact concealed object detection and Biometric/RFID access control.</p>
            </div>
            <div className="arch-card">
              <div className="arch-card__num">LAYER 03 &bull; COMMAND &amp; CABLING</div>
              <h3>VMS, Analytics &amp; RF Backbone</h3>
              <p>Centralized Network Storage, GIS alarm mapping, IBM Video Analytics, and Techno Cables armoured/coaxial transport.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Critical Sectors */}
      <section className="section bg-white">
        <div className="container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 20 }}>
            <div>
              <span className="eyebrow">Industries &amp; Strategic Trust</span>
              <h2 className="section-heading">Trusted by India’s Most Sensitive Organizations</h2>
              <p className="section-lead">
                From national defence R&amp;D laboratories and space launch centers to petrochemical refineries and global industrial campuses.
              </p>
            </div>
            <Link className="btn btn-outline-dark" to="/clients">
              View All 18 Clients
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          <div className="sectors-grid">
            <div className="sector-card">
              <div>
                <div className="sector-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </div>
                <h3>Defence R&amp;D (DRDO)</h3>
                <p>High-security multi-layer perimeter, VMS, access systems, and LSCO-approved specialty cables.</p>
              </div>
              <div className="sector-orgs">RCI &bull; GAETEC &bull; CHESS &bull; CCE R&amp;D Estates</div>
            </div>

            <div className="sector-card">
              <div>
                <div className="sector-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>
                </div>
                <h3>Space &amp; Aerospace</h3>
                <p>Mission-critical surveillance and integrated command coverage for India’s space research and launch centers.</p>
              </div>
              <div className="sector-orgs">ADRIN (Dept. of Space) &bull; SHAR Centre Sriharikota</div>
            </div>

            <div className="sector-card">
              <div>
                <div className="sector-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                  </svg>
                </div>
                <h3>Oil, Gas &amp; Refineries</h3>
                <p>Hazardous-zone perimeter protection, vehicle screening, and armoured instrumentation cable networks.</p>
              </div>
              <div className="sector-orgs">MRPL (ONGC) &bull; Indian Oil Corp. Ltd. (IOCL)</div>
            </div>

            <div className="sector-card">
              <div>
                <div className="sector-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="3" />
                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.77 1.02 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
                  </svg>
                </div>
                <h3>Atomic Energy &amp; National Security</h3>
                <p>Impregnable multi-layered monitoring and NIM-CAMAC / RF cable assemblies for nuclear &amp; research agencies.</p>
              </div>
              <div className="sector-orgs">ECIL (Dept. of Atomic Energy) &bull; NTRO New Delhi</div>
            </div>

            <div className="sector-card">
              <div>
                <div className="sector-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4" />
                  </svg>
                </div>
                <h3>Power &amp; Global Engineering</h3>
                <p>Enterprise-grade surveillance, access governance, and process control cabling for turbine &amp; automation plants.</p>
              </div>
              <div className="sector-orgs">BHEL-GE &bull; ABB India &bull; Schneider Electric</div>
            </div>

            <div className="sector-card">
              <div>
                <div className="sector-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                    <path d="M6 12v5c3 3 9 3 12 0v-5" />
                  </svg>
                </div>
                <h3>Education &amp; Technology Parks</h3>
                <p>Safe campus monitoring, entry governance, and high-reliability data networking for schools and tech firms.</p>
              </div>
              <div className="sector-orgs">Vidyaniketan &bull; Nirlab &bull; Radiv Global &bull; SV Network</div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="section bg-cultured" id="certifications">
        <div className="container">
          <span className="eyebrow">Technology Credentials</span>
          <h2 className="section-heading">Certified Global Partnerships</h2>
          <p className="section-lead">
            Official design, technical, and deployment certifications from global leaders in IP surveillance and video analytics.
          </p>

          <div className="cert-grid">
            <div className="cert-card">
              <PhotoSlot
                src="/images/partner-pelco.png"
                badge="Logo Slot"
                title="Pelco Partner Logo"
                ratio="logo"
                variant="light"
                logo
              />
              <div>
                <h3>Pelco Certified System Integrator</h3>
                <ul className="cert-list">
                  <li>Pelco Certified System Designers</li>
                  <li>Pelco Certified System Technicians</li>
                  <li>16+ Years of Experience in IP Video Surveillance</li>
                  <li>Specialization in 3rd-Party System Integration</li>
                </ul>
              </div>
            </div>

            <div className="cert-card">
              <PhotoSlot
                src="/images/partner-ibm.png"
                badge="Logo Slot"
                title="IBM Partner Logo"
                ratio="logo"
                variant="light"
                logo
              />
              <div>
                <h3>IBM Business Partner &mdash; Intelligent Video Analytics</h3>
                <ul className="cert-list">
                  <li>IBM Certified Intelligent Video Analytics &mdash; Technical Professionals</li>
                  <li>IBM Certified Intelligent Video Analytics &mdash; Sales Professionals</li>
                  <li>Real-time automated event detection &amp; forensic video search</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Band */}
      <section className="cta-band">
        <div className="container cta-band__inner">
          <div>
            <span className="eyebrow eyebrow--light">Custom-Engineered Protection</span>
            <h2 className="section-heading" style={{ marginBottom: 8 }}>
              Ready to Secure Your Campus or Source Specialty Cables?
            </h2>
            <p style={{ color: "var(--text-inverse-muted)", margin: 0, maxWidth: 640 }}>
              Connect with our Secunderabad engineering team for a customized security architecture design, site survey, or Techno Cables technical quote.
            </p>
          </div>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <Link className="btn btn-primary" to="/contact">
              Request Site Assessment
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </Link>
            <a className="btn btn-outline-light" href="tel:+914027701047">
              +91-40-27701047
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
