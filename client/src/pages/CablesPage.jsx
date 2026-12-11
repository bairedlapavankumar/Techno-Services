import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import PhotoSlot from "../components/PhotoSlot";
import ApiStateBanner from "../components/ApiStateBanner";
import http, { getApiErrorMessage } from "../api/http";
import { getGoogleMapsDirectionsUrl } from "../utils/maps";

const CABLE_CATEGORIES = [
  { id: "all", label: "All Range of Cables (7)" },
  { id: "coaxial", label: "Coaxial Cables" },
  { id: "control", label: "Control Cables" },
  { id: "instrumentation", label: "Instrumentation Cables" },
  { id: "cctv-data", label: "CC TV Cables Data" },
  { id: "coaxial-cctv", label: "Coaxial / CC TV Cables" },
  { id: "assemblies", label: "Cable Assemblies" },
  { id: "ex-stock", label: "Ex-Stock Specialty" }
];

const VDE_TABS = [
  { id: "resistance", label: "VDE 0295 Conductor Resistance (21)" },
  { id: "power", label: "VDE 0100 Power Rating @ 30°C (21)" },
  { id: "derating", label: "Temperature Derating (30°C to 175°C)" }
];

const INSULATION_FILTERS = [
  { id: "all", label: "All Polymers (19)" },
  { id: "safe", label: "Non-Flammable / Flame-Retardant" },
  { id: "hv", label: "High Breakdown (≥ 30 kV/mm)" },
  { id: "fluoro", label: "Fluoropolymers (PTFE / FEP / ETFE)" }
];

function SpecDataTable({ title, subtitle, headers, rows, note }) {
  return (
    <div className="data-table-wrap" style={{ marginTop: 18 }}>
      <div className="data-table-title">
        <div>{title}</div>
        {subtitle && (
          <div style={{ fontSize: "0.82rem", fontWeight: 400, color: "var(--text-secondary)", marginTop: 4 }}>
            {subtitle}
          </div>
        )}
      </div>
      <table className="data-table">
        <thead>
          <tr>
            {headers.map((h, i) => (
              <th key={i}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rIdx) => (
            <tr key={rIdx}>
              {row.map((cell, cIdx) => (
                <td key={cIdx}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {note && (
        <div style={{ padding: "12px 16px", fontSize: "0.83rem", color: "var(--text-muted)", background: "var(--surface-cultured)" }}>
          {note}
        </div>
      )}
    </div>
  );
}

export default function CablesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";
  const [category, setCategory] = useState(initialCategory);
  const [products, setProducts] = useState([]);
  const [meta, setMeta] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Conductors / AWG state
  const [awgFilter, setAwgFilter] = useState("");
  const [showAllAwg, setShowAllAwg] = useState(false);

  // Basic Formulae / VDE table state & interactive calculator
  const [vdeTab, setVdeTab] = useState("resistance");
  const [showTerminology, setShowTerminology] = useState(false);
  const [calc, setCalc] = useState({
    material: "copper",
    length: 100,
    area: 1.5,
    freq: 50,
    inductance: 0.5,
    capacitance: 0.05
  });

  // Insulation unified explorer state
  const [insFilter, setInsFilter] = useState("all");
  const [insSearch, setInsSearch] = useState("");
  const [insView, setInsView] = useState("unified");

  useEffect(() => {
    setCategory(searchParams.get("category") || "all");
  }, [searchParams]);

  const loadCables = useCallback(() => {
    setLoading(true);
    setError("");
    http
      .get("/api/cables", { params: { category } })
      .then((res) => {
        const data = res.data || {};
        setProducts(Array.isArray(data.products) ? data.products : []);
        if (data.meta) setMeta(data.meta);
      })
      .catch((err) => setError(getApiErrorMessage(err)))
      .finally(() => setLoading(false));
  }, [category]);

  useEffect(() => {
    loadCables();
  }, [loadCables]);

  const handleCategory = (cat) => {
    setCategory(cat);
    if (cat === "all") {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  const tech = meta?.technicalData;

  const filteredAwgRows = useMemo(() => {
    const rows = tech?.awgCopperTable?.rows || [];
    const q = awgFilter.trim().toLowerCase();
    const matched = q ? rows.filter((row) => row.some((c) => String(c).toLowerCase().includes(q))) : rows;
    return q || showAllAwg ? matched : matched.slice(0, 12);
  }, [tech, awgFilter, showAllAwg]);

  const totalAwgCount = tech?.awgCopperTable?.rows?.length || 0;

  // Live Formulae Calculation per Page H3 equations
  const calcResult = useMemo(() => {
    const conductance = calc.material === "copper" ? 58.0 : 34.5; // χ = 1/C
    const cSpecific = 1 / conductance;
    const len = Math.max(0, Number(calc.length) || 0);
    const area = Math.max(0.01, Number(calc.area) || 0.01);
    const freq = Math.max(1, Number(calc.freq) || 50);
    const indMh = Math.max(0, Number(calc.inductance) || 0);
    const capUf = Math.max(0.0001, Number(calc.capacitance) || 0.0001);

    const R = cSpecific * (len / area);
    const XL = 2 * Math.PI * freq * indMh * 1e-3;
    const Xc = 1e6 / (2 * Math.PI * freq * capUf);
    const Z = Math.sqrt(R * R + Math.pow(XL - Xc, 2));

    return {
      R: R.toFixed(4),
      XL: XL.toFixed(4),
      Xc: Xc.toFixed(2),
      Z: Z.toFixed(2)
    };
  }, [calc]);

  // Unified 19-Polymer Master Table combining H7 (Electrical) + H8 (Mechanical)
  const unifiedInsulation = useMemo(() => {
    if (!tech?.insulationElectrical || !tech?.insulationMechanical) return { headers: [], rows: [] };
    const elecRows = tech.insulationElectrical.rows;
    const mechRows = tech.insulationMechanical.rows;

    const combined = elecRows.map((eRow, i) => {
      const mRow = mechRows[i] || [];
      return {
        name: eRow[0],
        abv: eRow[1],
        dielIdx: eRow[2],
        specRes: eRow[3],
        lossFactor: eRow[4],
        breakdown: eRow[5],
        radiation: eRow[6],
        density: mRow[1] || "—",
        flexibility: mRow[2] || "—",
        tensile: mRow[3] || "—",
        elongation: mRow[4] || "—",
        waterAbs: mRow[5] || "—",
        vapour: mRow[6] || "—",
        weather: mRow[7] || "—",
        flam: mRow[8] || "—"
      };
    });

    const q = insSearch.trim().toLowerCase();
    const filtered = combined.filter((item) => {
      const textOk = !q || item.name.toLowerCase().includes(q) || item.abv.toLowerCase().includes(q);
      if (!textOk) return false;
      if (insFilter === "safe") return item.flam.startsWith("n.e") || item.flam.startsWith("s.e");
      if (insFilter === "hv") return Number(item.breakdown) >= 30;
      if (insFilter === "fluoro") return ["PTFE", "FEP", "ETFE"].includes(item.abv);
      return true;
    });

    if (insView === "elec") {
      return {
        headers: tech.insulationElectrical.headers,
        rows: filtered.map((d) => [d.name, d.abv, d.dielIdx, d.specRes, d.lossFactor, d.breakdown, d.radiation])
      };
    }
    if (insView === "mech") {
      return {
        headers: tech.insulationMechanical.headers,
        rows: filtered.map((d) => [d.name, d.density, d.flexibility, d.tensile, d.elongation, d.waterAbs, d.vapour, d.weather, d.flam])
      };
    }
    return {
      headers: [
        "Material",
        "Abv.",
        "εr @ 800Hz",
        "Resistivity (Ω·cm)",
        "Loss (10⁻³)",
        "Breakdown (kV/mm)",
        "Density (g/cm³)",
        "Flexibility",
        "Tensile (N/mm²)",
        "Elong. (%)",
        "Weather",
        "Flam."
      ],
      rows: filtered.map((d) => [
        d.name,
        d.abv,
        d.dielIdx,
        d.specRes,
        d.lossFactor,
        d.breakdown,
        d.density,
        d.flexibility,
        d.tensile,
        d.elongation,
        d.weather,
        d.flam
      ])
    };
  }, [tech, insFilter, insSearch, insView]);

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
            <div style={{ marginTop: 22, display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link className="btn btn-primary" to="/contact?service=cables">
                Request Cable Quote / Ex-Stock
              </Link>
              <a className="btn btn-outline-dark" href="#technical-data">
                Technical Data (H1&ndash;H8)
              </a>
              <a className="btn btn-outline-dark" href="#test-lab">
                Testing &amp; QC Lab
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

      {/* Interactive Cable Catalog */}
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

          {loading || error || products.length === 0 ? (
            <ApiStateBanner
              loading={loading}
              error={error}
              loadingText="Loading cable technical catalog..."
              onRetry={loadCables}
            />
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

      {/* Complete Technical Data Section — Efficient Scannable Layout */}
      {tech && (
        <section className="section bg-white" id="technical-data">
          <div className="container">
            <span className="eyebrow">Engineering Reference &bull; Sheets H1&ndash;H8</span>
            <h2 className="section-heading">Technical Data on Conductor, Insulation &amp; Cable Construction</h2>
            <p className="section-lead">
              Complete interactive engineering handbook covering Conductors &amp; AWG, Basic Formulae &amp; VDE Ratings, Special Cable Construction, and Properties of Insulation Materials.
            </p>

            <div className="tech-jump-bar" aria-label="Technical Data Sections">
              <a className="tech-jump-pill" href="#tech-conductors">1. Conductors &amp; AWG (H1&ndash;H2)</a>
              <a className="tech-jump-pill" href="#tech-formulae">2. Basic Formulae &amp; Power Ratings (H3)</a>
              <a className="tech-jump-pill" href="#tech-construction">3. Special Cable Construction &amp; Polymers (H4&ndash;H6)</a>
              <a className="tech-jump-pill" href="#tech-insulation">4. Properties of Insulation Materials (H1, H7&ndash;H8)</a>
            </div>

            {/* 1. Conductors & AWG */}
            <div className="tech-subblock" id="tech-conductors">
              <span className="eyebrow eyebrow--red">Section H1 &ndash; H2</span>
              <h3 style={{ fontSize: "1.65rem", marginBottom: 8 }}>Conductors &amp; American Wire Gauge (AWG / IEC 334)</h3>
              <SpecDataTable
                title={tech.conductorsOverview.title}
                subtitle={tech.conductorsOverview.subtitle}
                headers={tech.conductorsOverview.headers}
                rows={tech.conductorsOverview.rows}
              />

              <div style={{ marginTop: 28, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
                <div>
                  <h4 style={{ fontSize: "1.15rem" }}>{tech.awgCopperTable.title}</h4>
                  <span style={{ fontSize: "0.86rem", color: "var(--text-muted)" }}>
                    Showing {filteredAwgRows.length} of {totalAwgCount} conductor sizes.
                  </span>
                </div>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
                  <input
                    type="search"
                    value={awgFilter}
                    onChange={(e) => setAwgFilter(e.target.value)}
                    placeholder="Filter AWG (24), mm² (1.50) or Ω/km..."
                    style={{
                      padding: "9px 13px",
                      minWidth: 260,
                      border: "1px solid #cfd0d6",
                      borderRadius: "var(--radius-sharp)",
                      fontSize: "0.88rem"
                    }}
                  />
                  {!awgFilter.trim() && (
                    <button
                      type="button"
                      className="filter-btn"
                      onClick={() => setShowAllAwg((v) => !v)}
                    >
                      {showAllAwg ? "Show Compact (12)" : `Expand All ${totalAwgCount} Rows`}
                    </button>
                  )}
                </div>
              </div>

              <SpecDataTable
                title="Copper Conductors — Cross-Section, Stranding & Resistance @ 20°C"
                headers={tech.awgCopperTable.headers}
                rows={filteredAwgRows}
                note={tech.awgCopperTable.note}
              />
            </div>

            {/* 2. Basic Formulae, Resistance & Power Ratings */}
            <div className="tech-subblock" id="tech-formulae">
              <span className="eyebrow eyebrow--red">Section H3</span>
              <h3 style={{ fontSize: "1.65rem", marginBottom: 8 }}>Basic Formulae, Conductor Resistance &amp; Power Ratings</h3>
              <p style={{ color: "var(--text-secondary)", maxWidth: 760 }}>
                Compute DC ohmic resistance and AC series impedance live using the exact H3 engineering formulae, or inspect VDE 0295 / VDE 0100 tables below.
              </p>

              {/* Interactive Engineering Calculator */}
              <div className="calc-card">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
                  <h4 style={{ fontSize: "1.1rem", color: "#fff" }}>Interactive Cable Resistance &amp; AC Impedance Calculator</h4>
                  <span style={{ fontSize: "0.78rem", color: "var(--text-inverse-muted)" }}>
                    Based on H3 Formulae: Copper χ = 58.0 &bull; Aluminium χ = 34.5 m/(Ω·mm²)
                  </span>
                </div>
                <div className="calc-inputs">
                  <div className="calc-field">
                    <label htmlFor="calcMat">Conductor</label>
                    <select id="calcMat" value={calc.material} onChange={(e) => setCalc({ ...calc, material: e.target.value })}>
                      <option value="copper">Copper (χ = 58.0)</option>
                      <option value="aluminium">Aluminium (χ = 34.5)</option>
                    </select>
                  </div>
                  <div className="calc-field">
                    <label htmlFor="calcLen">Length l (m)</label>
                    <input id="calcLen" type="number" min="1" value={calc.length} onChange={(e) => setCalc({ ...calc, length: e.target.value })} />
                  </div>
                  <div className="calc-field">
                    <label htmlFor="calcArea">Area A (mm²)</label>
                    <input id="calcArea" type="number" min="0.05" step="0.1" value={calc.area} onChange={(e) => setCalc({ ...calc, area: e.target.value })} />
                  </div>
                  <div className="calc-field">
                    <label htmlFor="calcFreq">Freq f (Hz)</label>
                    <input id="calcFreq" type="number" min="1" value={calc.freq} onChange={(e) => setCalc({ ...calc, freq: e.target.value })} />
                  </div>
                  <div className="calc-field">
                    <label htmlFor="calcL">Inductance L (mH)</label>
                    <input id="calcL" type="number" min="0" step="0.1" value={calc.inductance} onChange={(e) => setCalc({ ...calc, inductance: e.target.value })} />
                  </div>
                  <div className="calc-field">
                    <label htmlFor="calcC">Capacitance C (μF)</label>
                    <input id="calcC" type="number" min="0.001" step="0.01" value={calc.capacitance} onChange={(e) => setCalc({ ...calc, capacitance: e.target.value })} />
                  </div>
                </div>
                <div className="calc-outputs">
                  <div className="calc-out-box">
                    <span>DC Resistance R = C·(l/A)</span>
                    <strong>{calcResult.R} Ω</strong>
                  </div>
                  <div className="calc-out-box">
                    <span>Inductive Reactance XL</span>
                    <strong>{calcResult.XL} Ω</strong>
                  </div>
                  <div className="calc-out-box">
                    <span>Capacitive Reactance Xc</span>
                    <strong>{calcResult.Xc} Ω</strong>
                  </div>
                  <div className="calc-out-box">
                    <span>AC Impedance Z = √(R²+(XL−Xc)²)</span>
                    <strong>{calcResult.Z} Ω</strong>
                  </div>
                </div>
              </div>

              <div className="lab-grid" style={{ marginTop: 22 }}>
                {tech.formulae.map((f, idx) => (
                  <div className="spec-box" key={idx}>
                    <h4>{f.name}</h4>
                    <div style={{ fontFamily: "Consolas, Monaco, monospace", fontSize: "0.95rem", fontWeight: 700, color: "var(--brand-navy)", marginBottom: 8 }}>
                      {f.equation}
                    </div>
                    <p style={{ fontSize: "0.86rem", color: "var(--text-secondary)", margin: 0 }}>{f.detail}</p>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
                <div className="filter-bar" style={{ marginBottom: 0 }}>
                  {VDE_TABS.map((vt) => (
                    <button
                      key={vt.id}
                      type="button"
                      className={`filter-btn ${vdeTab === vt.id ? "active" : ""}`}
                      onClick={() => setVdeTab(vt.id)}
                    >
                      {vt.label}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  className="filter-btn"
                  onClick={() => setShowTerminology((s) => !s)}
                >
                  {showTerminology ? "Hide AC Terminology" : "Show AC Terminology (9)"}
                </button>
              </div>

              {showTerminology && (
                <SpecDataTable
                  title="Resistance & Conductance Terminology in A.C. Technology (H3)"
                  headers={["Term", "Engineering Meaning"]}
                  rows={tech.acTerminology}
                />
              )}

              {vdeTab === "resistance" && (
                <SpecDataTable
                  title={tech.fineWireResistance.title}
                  subtitle={tech.fineWireResistance.subtitle}
                  headers={tech.fineWireResistance.headers}
                  rows={tech.fineWireResistance.rows}
                />
              )}

              {vdeTab === "power" && (
                <SpecDataTable
                  title={tech.powerRating.title}
                  headers={tech.powerRating.headers}
                  rows={tech.powerRating.rows}
                  note={tech.powerRating.groupsNote.join(" | ")}
                />
              )}

              {vdeTab === "derating" && (
                <div className="lab-grid" style={{ marginTop: 18 }}>
                  <SpecDataTable
                    title={tech.deratingStandard.title}
                    headers={tech.deratingStandard.headers}
                    rows={tech.deratingStandard.rows}
                  />
                  <SpecDataTable
                    title={tech.deratingHeatResistant.title}
                    headers={tech.deratingHeatResistant.headers}
                    rows={tech.deratingHeatResistant.rows}
                  />
                </div>
              )}
            </div>

            {/* 3. Special Cable Construction & Polymer Compounds */}
            <div className="tech-subblock" id="tech-construction">
              <span className="eyebrow eyebrow--red">Section H4 &ndash; H6</span>
              <h3 style={{ fontSize: "1.65rem", marginBottom: 8 }}>Special Cable Construction &amp; Sheathing Polymers</h3>
              <p style={{ color: "var(--text-secondary)", maxWidth: 780 }}>
                {tech.customConstructionNote}
              </p>

              <div className="lab-grid" style={{ marginTop: 20 }}>
                {tech.specialConstruction.map((item, idx) => (
                  <div className="spec-box" key={idx}>
                    <h4>{item.title}</h4>
                    <p style={{ fontSize: "0.88rem", color: "var(--text-secondary)", margin: 0 }}>{item.text}</p>
                  </div>
                ))}
              </div>

              <h4 style={{ fontSize: "1.2rem", marginTop: 32, marginBottom: 4 }}>
                Insulation &amp; Sheathing Compound Characteristics (H5 &ndash; H6)
              </h4>
              <div className="sectors-grid" style={{ marginTop: 16 }}>
                {tech.polymerGuide.map((poly, idx) => (
                  <div className="spec-box" key={idx}>
                    {poly.tempRange && <span className="temp-pill">{poly.tempRange}</span>}
                    <h4>{poly.name}</h4>
                    <p style={{ fontSize: "0.86rem", color: "var(--text-secondary)", margin: 0 }}>{poly.summary}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 4. Unified Properties of Insulation Materials */}
            <div className="tech-subblock" id="tech-insulation">
              <span className="eyebrow eyebrow--red">Section H1, H7 &ndash; H8</span>
              <h3 style={{ fontSize: "1.65rem", marginBottom: 8 }}>Properties of Insulation Materials</h3>
              <p style={{ color: "var(--text-secondary)", maxWidth: 780 }}>
                Compare all 19 insulation polymers side-by-side across dielectric, breakdown, radiation, mechanical, weather, and flammability properties.
              </p>

              <SpecDataTable
                title={tech.insulationSummary.title}
                headers={tech.insulationSummary.headers}
                rows={tech.insulationSummary.rows}
                note={tech.insulationSummary.note}
              />

              <div style={{ marginTop: 28, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
                <div className="filter-bar" style={{ marginBottom: 0 }}>
                  {INSULATION_FILTERS.map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      className={`filter-btn ${insFilter === f.id ? "active" : ""}`}
                      onClick={() => setInsFilter(f.id)}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
                  <input
                    type="search"
                    value={insSearch}
                    onChange={(e) => setInsSearch(e.target.value)}
                    placeholder="Search polymer (PTFE, PVC, VPE...)"
                    style={{
                      padding: "9px 12px",
                      minWidth: 220,
                      border: "1px solid #cfd0d6",
                      borderRadius: "var(--radius-sharp)",
                      fontSize: "0.86rem"
                    }}
                  />
                  <select
                    aria-label="Insulation columns view"
                    value={insView}
                    onChange={(e) => setInsView(e.target.value)}
                    style={{
                      padding: "9px 12px",
                      border: "1px solid #cfd0d6",
                      borderRadius: "var(--radius-sharp)",
                      fontSize: "0.86rem",
                      fontWeight: 600
                    }}
                  >
                    <option value="unified">Unified Electrical + Mechanical</option>
                    <option value="elec">Electrical &amp; Radiation Only (H7)</option>
                    <option value="mech">Mechanical &amp; Flammability Only (H8)</option>
                  </select>
                </div>
              </div>

              <SpecDataTable
                title={`19-Polymer Properties Matrix (${unifiedInsulation.rows.length} matching polymers)`}
                headers={unifiedInsulation.headers}
                rows={unifiedInsulation.rows}
                note={tech.insulationMechanical.keyNote}
              />
            </div>
          </div>
        </section>
      )}

      {/* Testing & Quality Control Lab */}
      {meta?.testLab && (
        <section className="section bg-cultured" id="test-lab">
          <div className="container">
            <div className="split-grid" style={{ marginBottom: 32 }}>
              <div>
                <span className="eyebrow">Test &amp; Quality Control (B1)</span>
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
                <div className="spec-box" style={{ background: "#fff" }} key={idx}>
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
        <section className="section bg-white">
          <div className="container">
            <span className="eyebrow">Sales &amp; Dispatch Network</span>
            <h2 className="section-heading">Techno Cables Offices</h2>
            <div className="sectors-grid" style={{ marginTop: 28 }}>
              {meta.offices.map((office, idx) => (
                <div className="sector-card" key={idx}>
                  <div>
                    <h3 style={{ marginBottom: 10 }}>{office.title}</h3>
                    <p style={{ fontSize: "0.9rem" }}>
                      <a
                        className="map-address-link"
                        href={getGoogleMapsDirectionsUrl(office.address)}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={`Navigate to ${office.title} on Google Maps`}
                      >
                        {office.address}
                        <span className="map-address-cue">Navigate in Google Maps &rarr;</span>
                      </a>
                    </p>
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
