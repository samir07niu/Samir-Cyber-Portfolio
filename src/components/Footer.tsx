import { useState } from "react";
import {
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";
import {
  FiArrowUp,
  FiArrowUpRight,
  FiCheck,
  FiCopy,
  FiDownload,
  FiMail,
  FiMapPin,
  FiShield,
  FiTerminal,
} from "react-icons/fi";
import { config } from "../config";
import SecurityModal from "./SecurityModal";
import "./styles/Footer.css";

interface FooterProps {
  onOpenTerminal?: () => void;
}

const quickLinks = [
  { label: "Home", href: "#hero" },
  { label: "About & Education", href: "#about" },
  { label: "NetWatch Suite", href: "#flagship" },
  { label: "Skills & Arsenal", href: "#capabilities" },
  { label: "Defense & Field Gallery", href: "#field-gallery" },
  { label: "Experience & Honors", href: "#experience" },
  { label: "Projects & Publications", href: "#operations" },
  { label: "Certificates & Letters", href: "#certificates" },
  { label: "Research Notes", href: "#writeups" },
  { label: "Contact", href: "#contact" },
];

const Footer = ({ onOpenTerminal }: FooterProps) => {
  const [copied, setCopied] = useState(false);
  const [securityOpen, setSecurityOpen] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(config.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${config.contact.email}`;
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const socials = [
    { name: "GitHub", url: config.contact.github, icon: <FaGithub /> },
    { name: "LinkedIn", url: config.contact.linkedin, icon: <FaLinkedinIn /> },
    { name: "X (Twitter)", url: config.contact.twitter, icon: <FaXTwitter /> },
    { name: "Instagram", url: config.contact.instagram, icon: <FaInstagram /> },
  ];

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-columns">
          <div className="footer-col-brand">
            <a href="#hero" className="footer-logo">
              <span className="footer-logo__icon">
                <FiShield />
              </span>
              <div>
                <span className="footer-logo__title">
                  {config.developer.fullName}
                </span>
                <span className="footer-logo__sub">{config.developer.title}</span>
              </div>
            </a>

            <p className="footer-summary">
              {config.developer.education}. Focused on law enforcement digital
              forensics, VoIP/WebRTC network analysis, OSINT, and security
              tooling.
            </p>

            <div className="footer-socials" aria-label="Social Media Links">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  title={s.name}
                  className="footer-social-btn"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="footer-col">
            <h4>Navigation</h4>
            <ul>
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Projects &amp; Resume</h4>
            <ul>
              <li>
                <a
                  href={config.developer.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#ef4444", fontWeight: 600 }}
                >
                  <FiDownload /> Download Resume (PDF)
                </a>
              </li>
              {config.projects.map((project) => (
                <li key={project.id}>
                  <a href="#operations">{project.title}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Direct Contact</h4>
            <div className="footer-contact-list">
              <button
                type="button"
                onClick={copyEmail}
                className="footer-email-btn"
                title="Copy email address"
              >
                <FiMail />
                <span>{copied ? "Copied!" : config.contact.email}</span>
                {copied ? <FiCheck /> : <FiCopy />}
              </button>

              <div className="footer-info-row">
                <FiMapPin />
                <span>{config.social.location}</span>
              </div>

              <button
                type="button"
                onClick={() => setSecurityOpen(true)}
                className="footer-info-row footer-security-btn"
              >
                <FiShield />
                <span>Security, PGP &amp; SHA-256</span>
              </button>

              {onOpenTerminal && (
                <button
                  type="button"
                  onClick={onOpenTerminal}
                  className="footer-info-row footer-security-btn"
                >
                  <FiTerminal />
                  <span>Quick Verify CLI</span>
                </button>
              )}

              <button
                type="button"
                onClick={scrollToTop}
                className="footer-back-top"
              >
                <span>Back to Top</span>
                <FiArrowUp />
              </button>
            </div>
          </div>
        </div>

        <div className="footer-bottom-bar">
          <p>
            © {new Date().getFullYear()} <strong>{config.developer.fullName}</strong>.
            All rights reserved.
          </p>
          <div className="footer-bottom-links">
            <a
              href={config.contact.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub <FiArrowUpRight />
            </a>
            <a
              href={config.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn <FiArrowUpRight />
            </a>
          </div>
        </div>
      </div>

      <SecurityModal
        open={securityOpen}
        onClose={() => setSecurityOpen(false)}
      />
    </footer>
  );
};

export default Footer;
