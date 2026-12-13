import { useCallback, useEffect, useState } from "react";
import {
  FiCalendar,
  FiChevronLeft,
  FiChevronRight,
  FiCpu,
  FiLock,
  FiMapPin,
  FiMaximize2,
  FiPause,
  FiPlay,
  FiShield,
  FiUserCheck,
  FiX,
} from "react-icons/fi";
import { config, FieldEngagementItem } from "../config";
import "./styles/FieldGallery.css";

interface FieldGalleryProps {
  openTarget?: { id: string | number; nonce: number } | null;
}

const FieldGallery = ({ openTarget }: FieldGalleryProps) => {
  const [selectedPhoto, setSelectedPhoto] =
    useState<FieldEngagementItem | null>(null);
  const [reelPaused, setReelPaused] = useState(false);

  const engagements = config.fieldEngagements;
  const selectedIndex = selectedPhoto
    ? engagements.findIndex((item) => item.id === selectedPhoto.id)
    : -1;

  const goPrev = useCallback(() => {
    if (selectedIndex < 0) return;
    const prevIdx = (selectedIndex - 1 + engagements.length) % engagements.length;
    setSelectedPhoto(engagements[prevIdx]);
  }, [selectedIndex, engagements]);

  const goNext = useCallback(() => {
    if (selectedIndex < 0) return;
    const nextIdx = (selectedIndex + 1) % engagements.length;
    setSelectedPhoto(engagements[nextIdx]);
  }, [selectedIndex, engagements]);

  useEffect(() => {
    if (!openTarget) return;
    const match = engagements.find((item) => item.id === String(openTarget.id));
    if (match) {
      setSelectedPhoto(match);
    }
  }, [openTarget, engagements]);

  useEffect(() => {
    if (!selectedPhoto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (document.querySelector(".cmd-backdrop")) return;
      if (e.key === "Escape") {
        setSelectedPhoto(null);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedPhoto, goPrev, goNext]);

  return (
    <section
      className="section section--dark field-gallery-section"
      id="field-gallery"
    >
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">
            04 // Defense &amp; Law Enforcement
          </span>
          <h2 className="section-title">
            Defense &amp; Law Enforcement <span>Field Engagements</span>
          </h2>
          <p className="section-subtitle">
            On-site technical demonstrations, briefings, and national
            law-enforcement recognitions across defense and cybercrime forums.
          </p>
        </div>

        <div className="field-reel-wrap">
          <div className="field-reel__bar">
            <span className="field-reel__status">
              <span className="field-reel__dot" aria-hidden="true" />
              LIVE FIELD ARCHIVE REEL · {engagements.length} ENGAGEMENTS (CLICK
              ANY PHOTO TO INSPECT)
            </span>
            <button
              type="button"
              className="field-reel__toggle"
              onClick={() => setReelPaused((prev) => !prev)}
              aria-label={
                reelPaused ? "Resume live photo scroll" : "Pause live photo scroll"
              }
            >
              {reelPaused ? <FiPlay /> : <FiPause />}
              <span>{reelPaused ? "Resume Scroll" : "Pause Scroll"}</span>
            </button>
          </div>

          <div
            className={`field-reel-viewport ${
              reelPaused ? "field-reel-viewport--paused" : ""
            }`}
          >
            <div className="field-reel-track">
              {[0, 1].map((groupIdx) => (
                <div
                  key={groupIdx}
                  className="field-reel-group"
                  aria-hidden={groupIdx === 1}
                >
                  {engagements.map((item) => (
                    <button
                      key={`${groupIdx}-${item.id}`}
                      type="button"
                      className="field-reel-card"
                      tabIndex={groupIdx === 1 ? -1 : 0}
                      onClick={() => setSelectedPhoto(item)}
                      aria-label={`Inspect ${item.title}`}
                    >
                      <div className="field-reel-card__img">
                        <img
                          src={item.image}
                          alt={`Samir Raja — ${item.title} (${item.location})`}
                        />
                        <span className="field-reel-card__domain">
                          {item.domain}
                        </span>
                      </div>
                      <div className="field-reel-card__meta">
                        <strong>{item.title}</strong>
                        <span>{item.location}</span>
                      </div>
                    </button>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="field-gallery-grid">
          {config.fieldEngagements.map((item) => (
            <article key={item.id} className="field-card-dark">
              <div className="field-card__media">
                <img
                  src={item.image}
                  alt={`Samir Raja — ${item.title} (${item.authority}, ${item.location})`}
                />
                <div className="field-card__top-bar">
                  <span className="crimson-pill">{item.badge}</span>
                  <button
                    type="button"
                    className="field-expand-btn"
                    onClick={() => setSelectedPhoto(item)}
                    aria-label={`View full photo: ${item.title}`}
                  >
                    <FiMaximize2 />
                    <span>Expand</span>
                  </button>
                </div>
              </div>

              <div className="field-card__body">
                <h3>{item.title}</h3>
                <p>{item.description}</p>

                <div className="field-card__meta">
                  <div>
                    <FiUserCheck />
                    <span>{item.authority}</span>
                  </div>
                  <div>
                    <FiMapPin />
                    <span>{item.location}</span>
                  </div>
                  <div>
                    <FiCpu />
                    <span>{item.project}</span>
                  </div>
                  {item.date && (
                    <div>
                      <FiCalendar />
                      <span>{item.date}</span>
                    </div>
                  )}
                </div>

                {item.opsecNote && (
                  <div className="field-card__opsec">
                    <FiShield />
                    <span>{item.opsecNote}</span>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="field-opsec-banner">
          <div className="field-opsec-banner__icon">
            <FiLock />
          </div>
          <div className="field-opsec-banner__body">
            <div className="field-opsec-banner__top">
              <span className="crimson-pill">OPSEC · Protected Engagement</span>
              <span className="field-opsec-banner__loc">
                <FiMapPin /> Bharat Mandapam, New Delhi · FutureCrime Summit 2026
              </span>
            </div>
            <h3>
              Technical Exchange with Serving Indian Armed Forces Officers
            </h3>
            <p>
              Had the privilege of engaging in focused discussions on national
              cyber defense, tactical field forensics, and operational security
              with serving Indian Armed Forces officers and defense delegates. In
              strict adherence to defense operational security (OPSEC) and
              officer privacy, identities and photographs from these
              interactions are intentionally withheld.
            </p>
          </div>
        </div>
      </div>

      {selectedPhoto && (
        <div
          className="project-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.title}
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="field-lightbox-dark"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="field-lightbox__head">
              <div>
                <div className="field-lightbox__badges">
                  <span className="crimson-pill">{selectedPhoto.badge}</span>
                  <span className="field-lightbox__counter">
                    {selectedIndex + 1} / {engagements.length}
                  </span>
                </div>
                <h3>{selectedPhoto.title}</h3>
              </div>
              <button
                type="button"
                className="project-modal__close"
                onClick={() => setSelectedPhoto(null)}
                aria-label="Close photo"
              >
                <FiX />
              </button>
            </div>

            <div className="field-lightbox__img-wrap">
              <button
                type="button"
                className="field-lightbox__nav field-lightbox__nav--prev"
                onClick={goPrev}
                aria-label="Previous engagement photo"
              >
                <FiChevronLeft />
              </button>

              <img
                src={selectedPhoto.image}
                alt={`Samir Raja — ${selectedPhoto.title} (${selectedPhoto.authority})`}
              />

              <button
                type="button"
                className="field-lightbox__nav field-lightbox__nav--next"
                onClick={goNext}
                aria-label="Next engagement photo"
              >
                <FiChevronRight />
              </button>
            </div>

            <div className="field-lightbox__foot">
              <p>{selectedPhoto.description}</p>
              <div className="field-lightbox__foot-row">
                <div className="field-lightbox__tags">
                  <span>
                    <FiUserCheck /> {selectedPhoto.authority}
                  </span>
                  <span>
                    <FiMapPin /> {selectedPhoto.location}
                  </span>
                  {selectedPhoto.date && (
                    <span>
                      <FiCalendar /> {selectedPhoto.date}
                    </span>
                  )}
                  {selectedPhoto.opsecNote && (
                    <span>
                      <FiShield /> {selectedPhoto.opsecNote}
                    </span>
                  )}
                </div>

                <div className="field-lightbox__pager">
                  <button
                    type="button"
                    className="field-lightbox__pager-btn"
                    onClick={goPrev}
                    aria-label="Previous photo"
                  >
                    <FiChevronLeft /> Prev
                  </button>
                  <button
                    type="button"
                    className="field-lightbox__pager-btn"
                    onClick={goNext}
                    aria-label="Next photo"
                  >
                    Next <FiChevronRight />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default FieldGallery;
