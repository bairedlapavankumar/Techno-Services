import { Link } from "react-router-dom";
import { getGoogleMapsDirectionsUrl, HEAD_OFFICE_ADDRESS } from "../utils/maps";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="brand-logo">
              <div className="brand-mark" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M3 18L10 6H14L7 18H3Z" fill="#ffffff" />
                  <path d="M11 18L16 9.5H20L15 18H11Z" fill="#E31837" />
                </svg>
              </div>
              <div className="brand-text">
                <span className="brand-name" style={{ color: "#fff" }}>
                  TECHNO <span>SERVICES</span>
                </span>
                <span className="brand-sub" style={{ color: "rgba(255,255,255,0.65)" }}>
                  Private Limited &bull; Est. 1999
                </span>
              </div>
            </div>
            <p>
              Designing, installing, and maintaining integrated electronic security, surveillance, and specialty cable solutions for India’s most critical institutions (Group est. 1980).
            </p>
          </div>

          <div className="footer-col">
            <h4>Security Solutions</h4>
            <ul className="footer-links">
              <li><Link to="/solutions#vms">Video Surveillance (VMS)</Link></li>
              <li><Link to="/solutions#acs">Access Control Systems</Link></li>
              <li><Link to="/solutions#cuvss">Under Vehicle Surveillance</Link></li>
              <li><Link to="/solutions#pids">Perimeter Intrusion (PIDS)</Link></li>
              <li><Link to="/solutions#cod">Concealed Object Detection</Link></li>
              <li><Link to="/solutions#network">Communication Networks</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Group &amp; Cables</h4>
            <ul className="footer-links">
              <li><Link to="/cables">Techno Cables Pvt. Ltd.</Link></li>
              <li><Link to="/cables?category=coaxial">RF Coaxial &amp; Tri-Axial Cables</Link></li>
              <li><Link to="/cables?category=ex-stock">Ex-Stock Specialty Cables</Link></li>
              <li><Link to="/cables#technical-data">Technical Data (AWG &amp; Polymers)</Link></li>
              <li><Link to="/about">Group Background (1980)</Link></li>
              <li><Link to="/about#certifications">Pelco &amp; IBM Certifications</Link></li>
              <li><Link to="/clients">Our Clients (18)</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Secunderabad Head Office</h4>
            <ul className="footer-links" style={{ color: "rgba(255,255,255,0.74)", fontSize: "0.88rem" }}>
              <li>
                <a
                  className="map-address-link map-address-link--inverse"
                  href={getGoogleMapsDirectionsUrl(HEAD_OFFICE_ADDRESS)}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Navigate to Secunderabad Head Office on Google Maps"
                >
                  9-1-164, 4th Floor, Amsri Plaza, S.D. Road,<br />
                  Secunderabad &ndash; 500 003, India
                  <span className="map-address-cue">Navigate in Maps &rarr;</span>
                </a>
              </li>
              <li>
                Tel: <a href="tel:+914027701047">+91-40-27701047</a> / <a href="tel:+914027701282">27701282</a>
              </li>
              <li>Fax: +91-40-27703262</li>
              <li>
                Techno Services: <a href="mailto:info@technoindia.com">info@technoindia.com</a>
              </li>
              <li>
                Techno Cables: <a href="mailto:nshankar@technocables.com">nshankar@technocables.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div>&copy; Techno Services Private Limited &amp; Techno Cables Private Limited. All Rights Reserved.</div>
          <div className="footer-bottom-links">
            <Link to="/">Home</Link>
            <Link to="/solutions">Solutions</Link>
            <Link to="/cables">Techno Cables</Link>
            <Link to="/clients">Clients</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/admin/inquiries">Admin Portal</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
