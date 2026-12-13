import { useEffect, useState } from "react";
import {
  FiCheck,
  FiCopy,
  FiExternalLink,
  FiKey,
  FiLock,
  FiShield,
  FiX,
} from "react-icons/fi";
import { config } from "../config";
import "./styles/SecurityModal.css";

const RESUME_SHA256 =
  "cc3649cfdc01de953bc5538f70f9419c38153799cb863cc11bdce20b470f518f";

interface SecurityModalProps {
  open: boolean;
  onClose: () => void;
}

const SecurityModal = ({ open, onClose }: SecurityModalProps) => {
  const [copiedHash, setCopiedHash] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const copyHash = async () => {
    try {
      await navigator.clipboard.writeText(RESUME_SHA256);
      setCopiedHash(true);
      window.setTimeout(() => setCopiedHash(false), 2000);
    } catch {
      setCopiedHash(false);
    }
  };

  return (
    <div
      className="project-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Security, Disclosure & Integrity Verification"
      onClick={onClose}
    >
      <div
        className="security-modal-dark"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="security-modal__head">
          <div>
            <span className="crimson-pill">Security &amp; Verification</span>
            <h3>Disclosure Policy &amp; Artifact Integrity</h3>
          </div>
          <button
            type="button"
            className="project-modal__close"
            onClick={onClose}
            aria-label="Close security verification modal"
          >
            <FiX />
          </button>
        </div>

        <div className="security-modal__blocks">
          {/* RFC 9116 security.txt */}
          <div className="security-block">
            <div className="security-block__head">
              <span>
                <FiShield /> RFC 9116 Security Contact
              </span>
              <a
                href="/.well-known/security.txt"
                target="_blank"
                rel="noopener noreferrer"
                className="security-link"
              >
                Open security.txt <FiExternalLink />
              </a>
            </div>
            <pre className="security-pre">{`Contact: mailto:${config.contact.email}
Canonical: ${config.contact.github}
Preferred-Languages: en, hi
Expires: 2027-12-31T23:59:59.000Z`}</pre>
          </div>

          {/* Resume SHA-256 */}
          <div className="security-block">
            <div className="security-block__head">
              <span>
                <FiLock /> Resume PDF Integrity (SHA-256)
              </span>
              <div className="security-block__actions">
                <button
                  type="button"
                  className="writeup-copy-btn"
                  onClick={copyHash}
                >
                  {copiedHash ? <FiCheck /> : <FiCopy />}
                  <span>{copiedHash ? "Copied" : "Copy Hash"}</span>
                </button>
                <a
                  href="/.well-known/SHA256SUMS.txt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="security-link"
                >
                  SHA256SUMS.txt <FiExternalLink />
                </a>
              </div>
            </div>
            <p className="security-desc">
              Verify the authenticity of{" "}
              <code>Samir-Raja-Resume.pdf</code> after downloading:
            </p>
            <pre className="security-pre">{`${RESUME_SHA256}  Samir-Raja-Resume.pdf`}</pre>
          </div>

          {/* PGP Contact Note */}
          <div className="security-block">
            <div className="security-block__head">
              <span>
                <FiKey /> Encrypted Correspondence (PGP)
              </span>
            </div>
            <p className="security-desc">
              For sensitive vulnerability disclosures or law-enforcement /
              forensics inquiries requiring PGP encryption, request the active
              public key directly via{" "}
              <a href={`mailto:${config.contact.email}`} className="security-link">
                {config.contact.email}
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecurityModal;
