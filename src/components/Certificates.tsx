import { useEffect, useMemo, useState } from "react";
import {
  FiArrowUpRight,
  FiAward,
  FiCalendar,
  FiCheckCircle,
  FiExternalLink,
  FiEye,
  FiFileText,
  FiStar,
  FiUserCheck,
  FiX,
} from "react-icons/fi";
import { CertificateDocument, config } from "../config";
import "./styles/Certificates.css";

const CERT_FILTERS = [
  "All",
  "Top Value",
  "Law Enforcement",
  "Security & Pentesting",
  "Govt & Leadership",
  "Cloud & AI",
  "Diplomas",
];

interface CertificatesProps {
  openTarget?: { id: string | number; nonce: number } | null;
}

const Certificates = ({ openTarget }: CertificatesProps) => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [previewCert, setPreviewCert] = useState<CertificateDocument | null>(
    null
  );

  useEffect(() => {
    if (!openTarget) return;
    const match = config.verifiedCertificates.find(
      (c) => c.id === String(openTarget.id)
    );
    if (match) {
      setPreviewCert(match);
    }
  }, [openTarget]);

  useEffect(() => {
    if (!previewCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPreviewCert(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [previewCert]);

  const filteredCerts = useMemo(() => {
    if (activeFilter === "All") return config.verifiedCertificates;
    if (activeFilter === "Top Value") {
      return config.verifiedCertificates.filter((c) => c.tier === "flagship");
    }
    return config.verifiedCertificates.filter(
      (c) => c.category === activeFilter
    );
  }, [activeFilter]);

  return (
    <section
      className="section section--light certificates-section"
      id="certificates"
    >
      <div className="container">
        <div className="certs-top">
          <div className="section-header" style={{ marginBottom: 0 }}>
            <span className="section-kicker">
              07 // Official Certificates &amp; Recognitions
            </span>
            <h2 className="section-title">
              Credentials Ranked by <span>Industry Value</span>
            </h2>
            <p className="section-subtitle">
              {config.verifiedCertificates.length} document-backed credentials
              prioritized by authority—led by Uttar Pradesh Police (APCSIP-2026),
              OPSWAT Academy, Amazon Web Services, MeitY (Govt. of India), FCRF,
              Red Team Leaders, and NASA.
            </p>
          </div>

          <div
            className="cert-filters"
            role="tablist"
            aria-label="Filter certificates"
          >
            {CERT_FILTERS.map((filter) => {
              const count =
                filter === "All"
                  ? config.verifiedCertificates.length
                  : filter === "Top Value"
                    ? config.verifiedCertificates.filter(
                        (c) => c.tier === "flagship"
                      ).length
                    : config.verifiedCertificates.filter(
                        (c) => c.category === filter
                      ).length;

              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === filter}
                  className={`cert-filter-pill ${
                    activeFilter === filter ? "cert-filter-pill--active" : ""
                  }`}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter} ({count})
                </button>
              );
            })}
          </div>
        </div>

        <div className="verified-certs-grid">
          {filteredCerts.map((cert) => (
            <article
              key={cert.id}
              className={`verified-cert-card ${
                cert.tier === "flagship" ? "verified-cert-card--flagship" : ""
              }`}
            >
              <div className="verified-cert-card__head">
                <div className="cert-badges-left">
                  <span
                    className={`cert-tier-pill cert-tier-pill--${cert.tier}`}
                  >
                    {cert.tier === "flagship" && <FiStar />}
                    <span>{cert.tierLabel}</span>
                  </span>
                  <span className="cert-badge">{cert.badgeLabel}</span>
                </div>
                <span className="cert-date">
                  <FiCalendar /> {cert.date}
                </span>
              </div>

              <div className="verified-cert-card__content">
                <div className="verified-cert-card__text">
                  <span className="cert-issuer">{cert.issuer}</span>
                  <h3>{cert.title}</h3>
                  <p>{cert.description}</p>
                </div>

                {cert.fileType === "image" ? (
                  <button
                    type="button"
                    className="cert-thumb-btn"
                    onClick={() => setPreviewCert(cert)}
                    aria-label={`Preview ${cert.title}`}
                  >
                    <img
                      src={cert.fileUrl}
                      alt={cert.title}
                    />
                  </button>
                ) : (
                  <button
                    type="button"
                    className="cert-pdf-thumb"
                    onClick={() => setPreviewCert(cert)}
                    aria-label={`Preview ${cert.title}`}
                  >
                    <FiFileText />
                    <span>PDF</span>
                  </button>
                )}
              </div>

              <div className="verified-cert-card__meta">
                <div>
                  <FiUserCheck />
                  <span>{cert.signedBy}</span>
                </div>
                {cert.credentialId && (
                  <div>
                    <FiFileText />
                    <span>{cert.credentialId}</span>
                  </div>
                )}
              </div>

              <div className="verified-cert-card__actions">
                <button
                  type="button"
                  className="cert-btn cert-btn--primary"
                  onClick={() => setPreviewCert(cert)}
                >
                  <FiEye />
                  <span>Preview Document</span>
                </button>

                <a
                  href={cert.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cert-btn cert-btn--outline"
                >
                  <FiExternalLink />
                  <span>Open File</span>
                </a>

                {cert.verifyUrl && (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cert-btn cert-btn--verify"
                  >
                    <FiCheckCircle />
                    <span>Verify Online</span>
                    <FiArrowUpRight />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        {config.certifications.length > 0 && (
          <div className="additional-certs-strip">
            <div className="additional-certs-strip__head">
              <h3>
                <FiAward /> Additional Resume Credential
              </h3>
              <span>Listed on Resume PDF</span>
            </div>
            <div className="additional-certs-strip__list">
              {config.certifications.map((cert) => (
                <div key={cert.name} className="additional-cert-chip">
                  <strong>{cert.name}</strong>
                  <span>{cert.issuer}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {previewCert && (
        <div
          className="project-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={previewCert.title}
          onClick={() => setPreviewCert(null)}
        >
          <div
            className="cert-modal-light"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cert-modal-light__head">
              <div>
                <span className="cert-badge">{previewCert.tierLabel}</span>
                <h3>{previewCert.title}</h3>
                <small>
                  {previewCert.issuer} · {previewCert.signedBy}
                </small>
              </div>
              <button
                type="button"
                className="writeup-modal__close"
                onClick={() => setPreviewCert(null)}
                aria-label="Close certificate preview"
              >
                <FiX />
              </button>
            </div>

            <div className="cert-modal-light__viewer">
              {previewCert.fileType === "image" ? (
                <img
                  src={previewCert.fileUrl}
                  alt={previewCert.title}
                  className="cert-preview-img"
                />
              ) : (
                <iframe
                  src={previewCert.fileUrl}
                  title={previewCert.title}
                  className="cert-preview-frame"
                />
              )}
            </div>

            <div className="cert-modal-light__foot">
              <a
                href={previewCert.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--crimson"
              >
                <FiExternalLink />
                <span>Open Full Document</span>
              </a>
              {previewCert.verifyUrl && (
                <a
                  href={previewCert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--light-outline"
                >
                  <FiCheckCircle />
                  <span>Verify Credential Online</span>
                  <FiArrowUpRight />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Certificates;
