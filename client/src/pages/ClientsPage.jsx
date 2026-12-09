import { useCallback, useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import PhotoSlot from "../components/PhotoSlot";
import ApiStateBanner from "../components/ApiStateBanner";
import http, { getApiErrorMessage } from "../api/http";

const SECTOR_FILTERS = [
  { id: "all", label: "All Customers (18)" },
  { id: "defence", label: "Defence & Space (6)" },
  { id: "energy", label: "Energy, Atomic & Govt (4)" },
  { id: "industrial", label: "Industrial & Enterprise (8)" }
];

export default function ClientsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [sector, setSector] = useState(searchParams.get("sector") || "all");
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setSector(searchParams.get("sector") || "all");
  }, [searchParams]);

  const loadClients = useCallback(() => {
    setLoading(true);
    setError("");
    http
      .get("/api/clients", { params: { sector } })
      .then((res) => {
        if (Array.isArray(res.data)) setClients(res.data);
      })
      .catch((err) => setError(getApiErrorMessage(err)))
      .finally(() => setLoading(false));
  }, [sector]);

  useEffect(() => {
    loadClients();
  }, [loadClients]);

  const handleSector = (sec) => {
    setSector(sec);
    if (sec === "all") {
      setSearchParams({});
    } else {
      setSearchParams({ sector: sec });
    }
  };

  return (
    <>
      <section className="page-banner">
        <div className="hero-motif" aria-hidden="true" />
        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          <div className="breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <span>Our Clients</span>
          </div>
          <h1>
            Our Customers &amp; <span className="text-red">Strategic Sectors</span>
          </h1>
          <p>
            Proven security and surveillance deployments across India’s premier defence laboratories, space research centers, energy PSUs, and global industrial corporations.
          </p>
        </div>
      </section>

      <section className="section bg-cultured">
        <div className="container">
          <div className="filter-bar" role="group" aria-label="Filter clients by sector">
            {SECTOR_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                className={`filter-btn ${sector === f.id ? "active" : ""}`}
                onClick={() => handleSector(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>

          {loading || error || clients.length === 0 ? (
            <ApiStateBanner
              loading={loading}
              error={error}
              loadingText="Loading client organizations..."
              onRetry={loadClients}
            />
          ) : (
            <div className="clients-grid">
              {clients.map((cl) => (
                <article className="client-card" key={cl.code}>
                  <PhotoSlot
                    src={cl.logoPath}
                    badge={`Client ${cl.code} • Logo Slot`}
                    ratio="logo"
                    variant="light"
                    logo
                  />
                  <div className="client-card__meta">
                    <span>{cl.sectorLabel}</span>
                    <span className="client-card__city">{cl.city}</span>
                  </div>
                  <h3>{cl.name}</h3>
                  <p className="client-card__dept">{cl.department}</p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
