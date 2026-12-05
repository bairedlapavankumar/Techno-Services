import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import PhotoSlot from "../components/PhotoSlot";

const CABLE_CATEGORIES = [
  { id: "all", label: "All Cable Lines (5)" },
  { id: "coaxial", label: "Coaxial, Twin & Tri-Axial" },
  { id: "control", label: "Flexible Control Cords" },
  { id: "instrumentation", label: "Instrumentation & Data" },
  { id: "assemblies", label: "RF & NIM-CAMAC Assemblies" },
  { id: "ex-stock", label: "Ex-Stock Specialty Cables" }
];

export default function CablesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";
  const [category, setCategory] = useState(initialCategory);
  const [products, setProducts] = useState([]);
  const [meta, setMeta] = useState(null);

  useEffect(() => {
    const paramCat = searchParams.get("category") || "all";
    setCategory(paramCat);
  }, [searchParams]);

  useEffect(() => {
    fetch(`/api/cables?category=${encodeURIComponent(category)}`)
      .then((r) => r.json())
      .then((data) => {
        setProducts(Array.isArray(data.products) ? data.products : []);
        if (data.meta) setMeta(data.meta);
      })
      .catch(() => {});
  }, [category]);

  const handleCategory = (cat) => {
    setCategory(cat);
    if (cat === "all") {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  return (
    <>
      <section className="page-banner">
        <div className="hero-motif" aria-hidden="true" />
        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          <div className="breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <span>Techno Cables Pvt. Ltd.</span>
          </div>
          <h1>
            Techno Cables Pvt. Ltd. &mdash; <span className="text-red">Specialty Cables</span>
          </h1>
          <p>
            Established in 1986 as our group manufacturing unit for RF Coaxial, Tri-Axial EMC, Flexible Control, Shielded Instrumentation, PTFE, and Connectorized RF Cable Assemblies.
          </p>
        </div>
      </section>

      {/* Manufacturing Facility & Approvals */}
      <section className="section bg-white">
        <div className="container split-grid">
          <div>
            <span className="eyebrow">Manufacturing Excellence &bull; Units 1 &amp; 2</span>
            <h2 className="section-heading">Custom-Built Cable Production &amp; Defence Approvals</h2>
            <p className="section-lead">
              Techno Cables Pvt. Ltd. operates specialized, custom-made production equipment across Manufacturing Units 1 &amp; 2 to deliver consistent electrical impedance, shielding uniformity, and long-term reliability up to 1.5 GHz.
            </p>
            <p style={{ color: "var(--text-secondary)" }}>
              Our product lines serve military RF communications, nuclear instrumentation (NIM-CAMAC / Lemo), industrial process control, power electronics, and high-security CCTV surveillance networks across India.
            </p>
            <div style={{ marginTop: 22, display: "flex", gap: 16, flexWrap: "wrap" }}>
              <Link className="btn btn-primary" to="/contact?service=cables">
                Request Cable Quote / Ex-Stock Availability
              </Link>
              <a className="btn btn-outline-dark" href="#test-lab">
                View Testing &amp; QC Lab
              </a>
            </div>
          </div>

          <div style={{ display: "grid", gap: 18 }}>
            <PhotoSlot
              src="/images/cables-factory-1.jpg"
              badge="Photo Slot • Factory Unit 1 & 2"
              title="Techno Cables Manufacturing Facility"
              hint="Recommended: 1200 x 800 px extrusion, braiding, or armouring production line"
              ratio="16x9"
              variant="light"
            />
          </div>
        </div>

        {meta?.approvals && (
          <div className="container" style={{ marginTop: 48 }}>
            <span className="eyebrow">Approval Certificates</span>
            <h3 style={{ fontSize: "1.45rem", marginBottom: 6 }}>Approved by Premier Defence &amp; Telecom Authorities</h3>
            <div className="approvals-grid">
              {meta.approvals.map((app, idx) => (
                <div className="approval-badge" key={idx}>
                  <h4>{app.name}</h4>
                  <p>{app.detail}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Interactive Cable Catalog & Technical Specs */}
      <section className="section bg-cultured" id="catalog">
        <div className="container">
          <span className="eyebrow">Range of Cables &amp; Technical Specifications</span>
          <h2 className="section-heading">Specialty Cable Portfolio</h2>
          <p className="section-lead">
            Filter across our five core manufacturing &amp; ex-stock cable families with conductor, impedance, capacitance, and attenuation specifications.
          </p>

          <div className="filter-bar" style={{ marginTop: 28 }} role="group" aria-label="Filter cable categories">
            {CABLE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`filter-btn ${category === cat.id ? "active" : ""}`}
                onClick={() => handleCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {products.length === 0 ? (
            <div className="loading-banner">Loading cable technical catalog...</div>
          ) : (
            products.map((prod) => (
              <article
                key={prod.slug}
                id={prod.slug}
                style={{
                  background: "#fff",
                  border: "1px solid var(--border-light)",
                  borderRadius: "var(--radius-card)",
                  padding: 32,
                  marginBottom: 28,
                  boxShadow: "var(--shadow-sm)"
                }}
              >
                <div className="solution-grid">
                  <div>
                    <span className="eyebrow eyebrow--red">{prod.eyebrow}</span>
                    <h3 style={{ fontSize: "1.6rem", marginBottom: 12 }}>{prod.title}</h3>
                    <p style={{ color: "var(--text-secondary)" }}>{prod.description}</p>
                    <ul className="cap-bullets">
                      {prod.keySpecs.map((spec, idx) => (
                        <li key={idx}>{spec}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <PhotoSlot
                      src={prod.photoSlot.file}
                      badge={prod.photoSlot.badge}
                      title={prod.photoSlot.title}
                      hint={prod.photoSlot.hint}
                      ratio="4x3"
                      variant="light"
                    />
                  </div>
                </div>

                {prod.tableRows?.length > 0 && (
                  <div className="data-table-wrap">
                    <div className="data-table-title">{prod.tableTitle}</div>
                    <table className="data-table">
                      <thead>
                        <tr>
                          {prod.tableHeaders.map((h, i) => (
                            <th key={i}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {prod.tableRows.map((row, rIdx) => (
                          <tr key={rIdx}>
                            {row.map((cell, cIdx) => (
                              <td key={cIdx}>{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {prod.notes?.length > 0 && (
                  <div style={{ marginTop: 14, fontSize: "0.84rem", color: "var(--text-muted)" }}>
                    {prod.notes.map((n, idx) => (
                      <div key={idx}>&bull; {n}</div>
                    ))}
                  </div>
                )}
              </article>
            ))
          )}
        </div>
      </section>

      {/* Testing & Quality Control Lab */}
      {meta?.testLab && (
        <section className="section bg-white" id="test-lab">
          <div className="container">
            <div className="split-grid" style={{ marginBottom: 32 }}>
              <div>
                <span className="eyebrow">Test &amp; Quality Control</span>
                <h2 className="section-heading">In-House RF, Environmental &amp; FRLS Test Lab</h2>
                <p className="section-lead">
                  Every cable batch undergoes rigorous mechanical, thermal (-65°C to +300°C), FRLS flammability, and RF electrical verification—with test reports furnished on every supply.
                </p>
              </div>
              <PhotoSlot
                src="/images/cables-testlab.jpg"
                badge="Photo Slot • Test Lab"
                title="Techno Cables Testing & QC Laboratory"
                hint="Recommended: 1600 x 900 px TDR, Network Analyzer & High Voltage test lab"
                ratio="16x9"
                variant="light"
              />
            </div>

            <div className="lab-grid">
              {meta.testLab.map((group, idx) => (
                <div className="spec-box" key={idx}>
                  <h4>{group.group}</h4>
                  <ul>
                    {group.items.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Techno Cables Offices */}
      {meta?.offices && (
        <section className="section bg-cultured">
          <div className="container">
            <span className="eyebrow">Sales &amp; Dispatch Network</span>
            <h2 className="section-heading">Techno Cables Offices</h2>
            <div className="sectors-grid" style={{ marginTop: 28 }}>
              {meta.offices.map((office, idx) => (
                <div className="sector-card" key={idx}>
                  <div>
                    <h3 style={{ marginBottom: 10 }}>{office.title}</h3>
                    <p style={{ fontSize: "0.9rem" }}>{office.address}</p>
                    <p style={{ fontSize: "0.86rem", color: "var(--text-primary)", marginBottom: 6 }}>
                      <strong>Tel:</strong> {office.phone}
                      {office.fax && (
                        <>
                          <br />
                          <strong>Fax:</strong> {office.fax}
                        </>
                      )}
                    </p>
                  </div>
                  <div className="sector-orgs">
                    {office.emails.map((em, eIdx) => (
                      <span key={eIdx}>
                        <a href={`mailto:${em}`} style={{ textDecoration: "underline" }}>
                          {em}
                        </a>
                        {eIdx < office.emails.length - 1 ? " • " : ""}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
