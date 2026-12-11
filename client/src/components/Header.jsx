import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import http from "../api/http";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const searchInputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    document.body.style.overflow = mobileOpen || searchOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen, searchOpen]);

  useEffect(() => {
    if (!searchOpen) return;
    const timer = setTimeout(() => searchInputRef.current?.focus(), 60);
    const controller = new AbortController();
    setSearching(true);
    http
      .get("/api/search", { params: { q: query }, signal: controller.signal })
      .then((res) => setResults(Array.isArray(res.data) ? res.data : []))
      .catch(() => {})
      .finally(() => setSearching(false));
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [searchOpen, query]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const closeAll = () => {
    setMobileOpen(false);
    setMobileSubmenu("");
  };

  const toggleSubmenu = (key) => {
    setMobileSubmenu((prev) => (prev === key ? "" : key));
  };

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <Link className="brand-logo" to="/" onClick={closeAll} aria-label="Techno Services Pvt. Ltd. Home">
            <div className="brand-mark" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M3 18L10 6H14L7 18H3Z" fill="#ffffff" />
                <path d="M11 18L16 9.5H20L15 18H11Z" fill="#E31837" />
              </svg>
            </div>
            <div className="brand-text">
              <span className="brand-name">
                TECHNO <span>SERVICES</span>
              </span>
              <span className="brand-sub">Pvt. Ltd. &bull; Est. 1999</span>
            </div>
          </Link>

          <nav className={`main-nav ${mobileOpen ? "open" : ""}`} aria-label="Primary Navigation">
            <div className="nav-item">
              <NavLink className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`} to="/" onClick={closeAll}>
                Home
              </NavLink>
            </div>

            <div className={`nav-item ${mobileSubmenu === "solutions" ? "mobile-sub-open" : ""}`}>
              <div className="nav-item-row">
                <NavLink className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`} to="/solutions" onClick={closeAll}>
                  Solutions
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </NavLink>
                <button
                  type="button"
                  className="mobile-sub-toggle"
                  aria-label="Toggle Solutions submenu"
                  aria-expanded={mobileSubmenu === "solutions"}
                  onClick={() => toggleSubmenu("solutions")}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </button>
              </div>
              <div className="dropdown-menu">
                <div className="dropdown-label">Security &amp; Surveillance Modules</div>
                <Link className="dropdown-link" to="/solutions#vms" onClick={closeAll}>
                  <strong>Video Surveillance System (VMS)</strong>
                  <span>IP/PTZ Cameras, Network Storage &amp; Video Walls</span>
                </Link>
                <Link className="dropdown-link" to="/solutions#acs" onClick={closeAll}>
                  <strong>Access Control Systems</strong>
                  <span>Biometric, RFID &amp; iButton Multi-Layer Access</span>
                </Link>
                <Link className="dropdown-link" to="/solutions#cuvss" onClick={closeAll}>
                  <strong>Under Vehicle Surveillance (CUVSS)</strong>
                  <span>High-Resolution Colour Undercarriage Inspection</span>
                </Link>
                <Link className="dropdown-link" to="/solutions#pids" onClick={closeAll}>
                  <strong>Perimeter Intrusion Detection (PIDS)</strong>
                  <span>Digital Microphonic Triboelectric Fence Sensors</span>
                </Link>
                <Link className="dropdown-link" to="/solutions#cod" onClick={closeAll}>
                  <strong>Concealed Object Detection (COD)</strong>
                  <span>GEN 2 Non-Contact Real-Time Body Screening</span>
                </Link>
                <Link className="dropdown-link" to="/solutions#network" onClick={closeAll}>
                  <strong>Communication Backbone Network</strong>
                  <span>FOC / Ethernet / Wireless &amp; Quick Reaction</span>
                </Link>
              </div>
            </div>

            <div className={`nav-item ${mobileSubmenu === "cables" ? "mobile-sub-open" : ""}`}>
              <div className="nav-item-row">
                <NavLink className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`} to="/cables" onClick={closeAll}>
                  Techno Cables
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </NavLink>
                <button
                  type="button"
                  className="mobile-sub-toggle"
                  aria-label="Toggle Techno Cables submenu"
                  aria-expanded={mobileSubmenu === "cables"}
                  onClick={() => toggleSubmenu("cables")}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </button>
              </div>
              <div className="dropdown-menu">
                <div className="dropdown-label">Range of Cables &amp; Technical Data</div>
                <Link className="dropdown-link" to="/cables?category=coaxial" onClick={closeAll}>
                  <strong>Coaxial Cables</strong>
                  <span>RF Transmission up to 1.5 GHz &amp; PTFE</span>
                </Link>
                <Link className="dropdown-link" to="/cables?category=control" onClick={closeAll}>
                  <strong>Control Cables</strong>
                  <span>0.5 / 0.75 / 1.0 mm² (3 to 100 Cores)</span>
                </Link>
                <Link className="dropdown-link" to="/cables?category=instrumentation" onClick={closeAll}>
                  <strong>Instrumentation Cables</strong>
                  <span>Multi-Pair Screened &amp; Armoured</span>
                </Link>
                <Link className="dropdown-link" to="/cables?category=cctv-data" onClick={closeAll}>
                  <strong>CC TV Cables Data</strong>
                  <span>PTFE, Armoured Multipair &amp; Triaxial (Lists B/C/D)</span>
                </Link>
                <Link className="dropdown-link" to="/cables?category=coaxial-cctv" onClick={closeAll}>
                  <strong>Coaxial / CC TV Cables</strong>
                  <span>75Ω CCTV &amp; Multi-Core Signal (Lists A &amp; E)</span>
                </Link>
                <Link className="dropdown-link" to="/cables?category=assemblies" onClick={closeAll}>
                  <strong>Cable Assemblies</strong>
                  <span>Lemo NIM-CAMAC / MINAX RF Harnesses</span>
                </Link>
                <Link className="dropdown-link" to="/cables?category=ex-stock" onClick={closeAll}>
                  <strong>Ex-Stock Specialty Cables</strong>
                  <span>Multi-Core, Multi-Pair &amp; Ready Stock</span>
                </Link>
                <Link className="dropdown-link" to="/cables#technical-data" onClick={closeAll}>
                  <strong>Technical Data (H1&ndash;H8)</strong>
                  <span>AWG, Basic Formulae, Construction &amp; Insulation</span>
                </Link>
              </div>
            </div>

            <div className={`nav-item ${mobileSubmenu === "clients" ? "mobile-sub-open" : ""}`}>
              <div className="nav-item-row">
                <NavLink className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`} to="/clients" onClick={closeAll}>
                  Clients
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </NavLink>
                <button
                  type="button"
                  className="mobile-sub-toggle"
                  aria-label="Toggle Clients submenu"
                  aria-expanded={mobileSubmenu === "clients"}
                  onClick={() => toggleSubmenu("clients")}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </button>
              </div>
              <div className="dropdown-menu">
                <div className="dropdown-label">Trusted Across Strategic Domains</div>
                <Link className="dropdown-link" to="/clients?sector=defence" onClick={closeAll}>
                  <strong>Defence &amp; Space Research</strong>
                  <span>DRDO Labs (RCI, GAETEC, CHESS), ADRIN, SHAR</span>
                </Link>
                <Link className="dropdown-link" to="/clients?sector=energy" onClick={closeAll}>
                  <strong>Energy, Oil &amp; Atomic</strong>
                  <span>MRPL, IOCL, ECIL, NTRO</span>
                </Link>
                <Link className="dropdown-link" to="/clients?sector=industrial" onClick={closeAll}>
                  <strong>Industrial &amp; Enterprise</strong>
                  <span>BHEL-GE, ABB India, Schneider Electric &amp; More</span>
                </Link>
              </div>
            </div>

            <div className="nav-item">
              <NavLink className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`} to="/about" onClick={closeAll}>
                About Us
              </NavLink>
            </div>

            <div className="nav-item">
              <NavLink className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`} to="/contact" onClick={closeAll}>
                Contact Us
              </NavLink>
            </div>

            <div className="mobile-nav-cta">
              <Link className="btn btn-primary" to="/contact" onClick={closeAll} style={{ width: "100%" }}>
                Request Consultation
              </Link>
              <Link className="btn btn-outline-dark" to="/admin/inquiries" onClick={closeAll} style={{ width: "100%" }}>
                Admin Portal
              </Link>
            </div>
          </nav>

          <div className="header-actions">
            <button
              className="icon-btn"
              type="button"
              aria-label="Search site"
              onClick={() => setSearchOpen(true)}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
            </button>
            <Link className="btn btn-primary header-cta" to="/contact">
              Request Consultation
            </Link>
            <button
              className="icon-btn mobile-toggle"
              type="button"
              aria-label="Toggle Menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 6h18M3 12h18M3 18h18" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {searchOpen && (
        <div
          className="search-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="searchModalTitle"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSearchOpen(false);
          }}
        >
          <div className="search-modal__box">
            <div className="search-modal__head">
              <h3 id="searchModalTitle" style={{ fontSize: "1.15rem" }}>
                Search Techno Services &amp; Techno Cables
              </h3>
              <button
                className="icon-btn"
                type="button"
                aria-label="Close search"
                onClick={() => setSearchOpen(false)}
              >
                &times;
              </button>
            </div>
            <input
              ref={searchInputRef}
              className="search-modal__input"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search VMS, PIDS, CUVSS, RG 58/U, PTFE, DRDO, Pelco..."
            />
            <div className="search-results">
              {searching && results.length === 0 ? (
                <div className="search-result-item">
                  <span>Searching database...</span>
                </div>
              ) : results.length === 0 ? (
                <div className="search-result-item">
                  <span>No matching items found for "{query}"</span>
                </div>
              ) : (
                results.map((item, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className="search-result-item"
                    style={{ border: "none", width: "100%", textAlign: "left" }}
                    onClick={() => {
                      setSearchOpen(false);
                      navigate(item.route);
                    }}
                  >
                    <strong>{item.title}</strong>
                    <span>{item.category} &rarr;</span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
