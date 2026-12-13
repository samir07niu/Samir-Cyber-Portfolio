import { useState } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import {
  FiArrowDownRight,
  FiArrowUpRight,
  FiCheck,
  FiCopy,
  FiDownload,
  FiFileText,
  FiMail,
  FiShield,
  FiTerminal,
} from "react-icons/fi";
import { config } from "../config";
import "./styles/Hero.css";

interface HeroProps {
  onOpenTerminal?: () => void;
}

const Hero = ({ onOpenTerminal }: HeroProps) => {
  const [briefCopied, setBriefCopied] = useState(false);

  const executiveBriefText = [
    `${config.developer.fullName} (${config.developer.alias}) — ${config.developer.title}`,
    `Education: ${config.developer.education} | Location: ${config.social.location}`,
    `Track Record: UP Police (APCSIP-2026) SP (IPS) Letter of Appreciation · Published VoIP/WebRTC Forensics Researcher (Medium, July 2026) · 2x 1st Prize (Code Odyssey 2026 & Science Day 2026)`,
    `Tools: NetWatch OSINT Suite, Net-Admin v1.2, Payload-Recon, Ghost-Calc, Panther.OS`,
    `Top Credentials: OPSWAT ICIP, AWS Student Builder Leader, MyGov MeitY Cyber Hygiene, NASA Citizen Science`,
    `Contact: ${config.contact.email} | GitHub: ${config.contact.github} | LinkedIn: ${config.contact.linkedin}`,
  ].join("\n");

  const copyExecutiveBrief = async () => {
    try {
      await navigator.clipboard.writeText(executiveBriefText);
      setBriefCopied(true);
      window.setTimeout(() => setBriefCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${config.contact.email}`;
    }
  };

  return (
    <section className="hero-spotlight section--dark" id="hero">
      <div className="hero-spotlight__glow" aria-hidden="true" />

      <div className="container hero-spotlight__container">
        <div className="hero-spotlight__grid">
          <div className="hero-spotlight__text">
            <div className="hero-badge">
              <FiShield />
              <span>
                DIGITAL FORENSICS · PUBLISHED VoIP/WebRTC RESEARCHER · AWS GROUP LEADER
              </span>
            </div>

            <h1 className="hero-headline">
              {config.developer.fullName.toUpperCase()}
              <span className="hero-headline__role">
                Cyber Security Researcher, Digital Forensics &amp; OSINT Developer
              </span>
            </h1>

            <p className="hero-lead">{config.developer.description}</p>

            <div className="hero-cta-group">
              <a
                href={config.developer.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--crimson"
              >
                <FiDownload />
                <span>View / Download Resume</span>
              </a>
              <a href="#operations" className="btn btn--dark-outline">
                <span>Explore Projects</span>
                <FiArrowDownRight />
              </a>
              <a href="#writeups" className="btn btn--dark-outline">
                <FiFileText />
                <span>Publications &amp; Notes</span>
              </a>
              <a
                href={config.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--dark-outline"
              >
                <FaGithub />
                <span>GitHub</span>
                <FiArrowUpRight />
              </a>
            </div>

            <div className="hero-stats-row">
              <div className="hero-stat">
                <strong>UP Police (APCSIP-2026)</strong>
                <span>SP (IPS) Letter of Appreciation</span>
              </div>
              <div className="hero-stat">
                <strong>2× 1st Prize Winner</strong>
                <span>Code Odyssey &amp; Science Day 2026</span>
              </div>
              <div className="hero-stat">
                <strong>Medium Published</strong>
                <span>VoIP / WebRTC Network Forensics</span>
              </div>
            </div>
          </div>

          <div className="hero-portrait-stage">
            <div className="hero-portrait-aura" aria-hidden="true" />
            <div className="hero-portrait-frame">
              <img
                src="/images/samir.jpg"
                alt={`${config.developer.fullName} (${config.developer.alias}) — ${config.developer.title}`}
                className="hero-portrait-img"
              />
              <div className="hero-portrait-caption">
                <div>
                  <span className="caption-kicker">
                    GREATER NOIDA, UP · INDIA
                  </span>
                  <strong>{config.developer.fullName}</strong>
                  <small>BCA (Cyber Security) · NIU (2025–2028)</small>
                </div>
                <div className="caption-socials">
                  <a
                    href={config.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                  >
                    <FaGithub />
                  </a>
                  <a
                    href={config.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                  >
                    <FaLinkedinIn />
                  </a>
                  <a
                    href={`mailto:${config.contact.email}`}
                    aria-label="Email"
                  >
                    <FiMail />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-affiliations">
          <span className="hero-affiliations__label">
            Affiliations &amp; Recognition
          </span>
          <div className="hero-affiliations__items">
            {config.affiliations.map((org) => (
              <span key={org} className="hero-affiliations__item">
                {org}
              </span>
            ))}
          </div>
        </div>

        <div className="hero-recruiter-brief">
          <div className="hero-recruiter-brief__info">
            <span className="hero-recruiter-brief__status">
              <span className="status-pulse" aria-hidden="true" />
              30-SECOND EXECUTIVE BRIEF · OPEN FOR OPPORTUNITIES
            </span>
            <p>
              Available for{" "}
              <strong>
                Digital Forensics, SOC / Threat Intel, VAPT &amp; Security
                Engineering
              </strong>{" "}
              roles ({config.social.location} / Remote).
            </p>
          </div>

          <div className="hero-recruiter-brief__actions">
            <button
              type="button"
              className="hero-brief-btn"
              onClick={copyExecutiveBrief}
            >
              {briefCopied ? <FiCheck /> : <FiCopy />}
              <span>
                {briefCopied
                  ? "Executive Brief Copied!"
                  : "Copy 30s Recruiter Brief"}
              </span>
            </button>

            {onOpenTerminal && (
              <button
                type="button"
                className="hero-brief-btn hero-brief-btn--cli"
                onClick={onOpenTerminal}
              >
                <FiTerminal />
                <span>Quick Verify CLI</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
