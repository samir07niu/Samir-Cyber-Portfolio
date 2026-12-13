import { FaLinkedinIn } from "react-icons/fa6";
import {
  FiArrowUpRight,
  FiAward,
  FiBriefcase,
  FiCalendar,
  FiCheck,
  FiCheckCircle,
  FiMapPin,
  FiMessageSquare,
} from "react-icons/fi";
import { config } from "../config";
import "./styles/Experience.css";

const Experience = () => {
  return (
    <section
      className="section section--light-muted experience-section"
      id="experience"
    >
      <div className="container">
        <div className="exp-editorial-layout">
          <div className="exp-sticky-col">
            <span className="section-kicker">
              05 // Experience &amp; Honors
            </span>
            <h2 className="section-title">
              Field Track Record &amp; <span>Honors</span>
            </h2>
            <p className="section-subtitle">
              Law enforcement digital forensics, cybercrime operations, AWS
              campus leadership, and national competition awards.
            </p>

            <div className="exp-milestones-box">
              <h3>
                <FiAward /> Honors &amp; Awards
              </h3>
              <div className="exp-milestones-list">
                {config.awards.map((award) => (
                  <div key={award.title} className="exp-milestone-item">
                    <span>{award.issuer}</span>
                    <strong>{award.title}</strong>
                    <p>{award.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="exp-rows">
            {config.experiences.map((exp, idx) => (
              <article
                key={`${exp.company}-${exp.period}-${idx}`}
                className={`exp-row ${exp.active ? "exp-row--active" : ""}`}
              >
                <div className="exp-row__top">
                  <div className="exp-row__meta">
                    <span
                      className={`exp-status ${
                        exp.active ? "exp-status--current" : ""
                      }`}
                    >
                      {exp.active ? "Current" : "Completed"}
                    </span>
                    <span className="exp-period">{exp.period}</span>
                  </div>
                  <h3>{exp.position}</h3>
                  <div className="exp-org-line">
                    <span>
                      <FiBriefcase /> {exp.company}
                    </span>
                    <span>
                      <FiMapPin /> {exp.location}
                    </span>
                  </div>
                </div>

                <p className="exp-row__desc">{exp.description}</p>

                {exp.responsibilities.length > 0 && (
                  <ul className="exp-row__bullets">
                    {exp.responsibilities.map((item) => (
                      <li key={item}>
                        <FiCheck />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="exp-row__tags">
                  {exp.technologies.map((tech) => (
                    <span key={tech} className="light-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="exp-recs-block" id="linkedin-recommendations">
          <div className="exp-recs__header">
            <div>
              <span className="exp-recs__eyebrow">
                <FaLinkedinIn /> Verified LinkedIn Endorsements ·{" "}
                {config.linkedinRecommendations.length} Received
              </span>
              <h3>Peer &amp; Mentor Recommendations</h3>
              <p>
                Direct endorsements from Ministry of Home Affairs (GOI) DFIR
                examiners, cyber intelligence teammates, and UP Police internship
                colleagues.
              </p>
            </div>
            <a
              href={`${config.contact.linkedin}/details/recommendations/`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--ink exp-recs__verify-btn"
            >
              <FaLinkedinIn />
              <span>Verify on LinkedIn</span>
              <FiArrowUpRight />
            </a>
          </div>

          <div className="exp-recs-grid">
            {config.linkedinRecommendations.map((rec) => (
              <article key={rec.id} className="exp-rec-card">
                <div className="exp-rec-card__band">
                  <div className="exp-rec-card__top">
                    <div className="exp-rec-card__person">
                      <div className="exp-rec-card__avatar">
                        {rec.avatar ? (
                          <img src={rec.avatar} alt={rec.name} />
                        ) : (
                          <span aria-hidden="true">{rec.initials}</span>
                        )}
                      </div>
                      <div className="exp-rec-card__identity">
                        <div className="exp-rec-card__name-row">
                          {rec.linkedinUrl ? (
                            <a
                              href={rec.linkedinUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="exp-rec-card__name-link"
                            >
                              <h4>{rec.name}</h4>
                              <FiArrowUpRight />
                            </a>
                          ) : (
                            <h4>{rec.name}</h4>
                          )}
                          {rec.verifiedLinkedIn && (
                            <span
                              className="exp-rec-card__verified"
                              title="Verified LinkedIn Recommendation"
                            >
                              <FiCheckCircle /> Verified
                            </span>
                          )}
                        </div>
                        <span className="exp-rec-card__role-tag">
                          {rec.roleTag}
                        </span>
                      </div>
                    </div>
                    <span
                      className="exp-rec-card__quote-mark"
                      aria-hidden="true"
                    >
                      <FiMessageSquare />
                    </span>
                  </div>

                  <div className="exp-rec-card__org-pill">{rec.orgBadge}</div>
                  <p className="exp-rec-card__headline">{rec.headline}</p>
                </div>

                <div className="exp-rec-card__body">
                  <blockquote className="exp-rec-card__quote">
                    <span className="exp-rec-card__open-quote" aria-hidden="true">
                      &ldquo;
                    </span>
                    {rec.quote.map((para) => (
                      <p key={para}>{para}</p>
                    ))}
                  </blockquote>

                  <div className="exp-rec-card__foot">
                    <span>
                      <FiCalendar /> {rec.date}
                    </span>
                    <span className="exp-rec-card__rel">
                      {rec.relationship}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
