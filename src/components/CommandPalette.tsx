import { useEffect, useMemo, useRef, useState } from "react";
import {
  FiArrowRight,
  FiAward,
  FiBookOpen,
  FiCamera,
  FiCode,
  FiCornerDownLeft,
  FiDownload,
  FiSearch,
  FiShield,
  FiX,
} from "react-icons/fi";
import { config } from "../config";
import "./styles/CommandPalette.css";

export interface DirectOpenTarget {
  kind: "field" | "cert" | "project" | "writeup";
  id: string | number;
}

interface SearchItem {
  id: string;
  group: "Sections" | "Field Gallery" | "Certificates" | "Projects & Research" | "Actions";
  title: string;
  subtitle: string;
  href: string;
  external?: boolean;
  keywords: string;
  target?: DirectOpenTarget;
  actionType?: "terminal";
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onOpenTarget?: (target: DirectOpenTarget, sectionHref: string) => void;
  onScrollToSection?: (sectionHref: string) => void;
  onOpenTerminal?: () => void;
}

const CommandPalette = ({
  open,
  onClose,
  onOpenTarget,
  onScrollToSection,
  onOpenTerminal,
}: CommandPaletteProps) => {
  const [query, setQuery] = useState("");
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const allItems = useMemo<SearchItem[]>(() => {
    const sections: SearchItem[] = [
      {
        id: "sec-about",
        group: "Sections",
        title: "About & Education",
        subtitle: "NIU BCA Cyber Security · Core Domains",
        href: "#about",
        keywords: "about education niu coursework bio",
      },
      {
        id: "sec-flagship",
        group: "Sections",
        title: "NetWatch OSINT Suite Spotlight",
        subtitle: "Flagship Framework · 50–100 Parallel Target Scans",
        href: "#flagship",
        keywords: "netwatch osint flagship dead link metadata",
      },
      {
        id: "sec-capabilities",
        group: "Sections",
        title: "Skills & Technical Arsenal",
        subtitle: "Python, Scapy, Wireshark, Kali Linux, Nmap, C, FastAPI",
        href: "#capabilities",
        keywords: "skills tools arsenal scapy wireshark kali python c",
      },
      {
        id: "sec-field",
        group: "Sections",
        title: "Defense & Law Enforcement Field Gallery",
        subtitle: "DCyA, Indian Army, UP Police, TechSangam, FutureCrime",
        href: "#field-gallery",
        keywords: "army navy police ips field gallery awards photos",
      },
      {
        id: "sec-exp",
        group: "Sections",
        title: "Experience & Honors",
        subtitle: "AWS Leader, X Cyber Squad, UP Police APCSIP-2026",
        href: "#experience",
        keywords: "experience internship awards honors up police aws x cyber squad",
      },
      {
        id: "sec-recs",
        group: "Sections",
        title: "Verified LinkedIn Recommendations (3)",
        subtitle: "Yugal Pathak (MHA DFIR), Neerav Patel (NCRB MHA), Jasjot Kaur",
        href: "#linkedin-recommendations",
        keywords: "linkedin recommendations endorsements yugal pathak cyberyuvi neerav patel jasjot kaur mha",
      },
      {
        id: "sec-projects",
        group: "Sections",
        title: "Projects & Engineering",
        subtitle: "NetWatch, Net-Admin v1.2, Payload-Recon, Ghost-Calc, Panther.OS",
        href: "#operations",
        keywords: "projects netwatch net-admin payload recon ghost-calc panther os",
      },
      {
        id: "sec-certs",
        group: "Sections",
        title: "Verified Certificates & Recognitions",
        subtitle: "17 Ranked Credentials · UP Police, OPSWAT, AWS, MeitY, NASA",
        href: "#certificates",
        keywords: "certificates opswat nasa mygov red team cappriciosec mongodb",
      },
      {
        id: "sec-writeups",
        group: "Sections",
        title: "Publications & Technical Notes",
        subtitle: "Medium VoIP/WebRTC Paper, Code Snippets & Flow Diagrams",
        href: "#writeups",
        keywords: "writeups medium webrtc voip publication research notes",
      },
      {
        id: "sec-contact",
        group: "Sections",
        title: "Contact & Direct Inquiry",
        subtitle: "samircyber0007@gmail.com · Greater Noida, IN",
        href: "#contact",
        keywords: "contact email inquiry message",
      },
    ];

    const fieldItems: SearchItem[] = config.fieldEngagements.map((item) => ({
      id: `field-${item.id}`,
      group: "Field Gallery",
      title: item.title,
      subtitle: `${item.authority} · ${item.location}`,
      href: "#field-gallery",
      keywords: `${item.title} ${item.authority} ${item.location} ${item.project} ${item.domain}`,
      target: { kind: "field", id: item.id },
    }));

    const certItems: SearchItem[] = config.verifiedCertificates.map((cert) => ({
      id: `cert-${cert.id}`,
      group: "Certificates",
      title: cert.title,
      subtitle: `${cert.issuer} · ${cert.tierLabel}`,
      href: "#certificates",
      keywords: `${cert.title} ${cert.issuer} ${cert.signedBy} ${cert.category} ${cert.credentialId ?? ""}`,
      target: { kind: "cert", id: cert.id },
    }));

    const projectItems: SearchItem[] = config.projects.map((proj) => ({
      id: `proj-${proj.id}`,
      group: "Projects & Research",
      title: proj.title,
      subtitle: `${proj.category} · ${proj.technologies}`,
      href: "#operations",
      keywords: `${proj.title} ${proj.category} ${proj.technologies} ${proj.summary}`,
      target: { kind: "project", id: proj.id },
    }));

    const writeupItems: SearchItem[] = config.writeups.map((w) => ({
      id: `writeup-${w.id}`,
      group: "Projects & Research",
      title: w.title,
      subtitle: `${w.category} · ${w.tags.join(", ")}`,
      href: "#writeups",
      keywords: `${w.title} ${w.category} ${w.tags.join(" ")}`,
      target: { kind: "writeup", id: w.id },
    }));

    const actions: SearchItem[] = [
      {
        id: "act-resume",
        group: "Actions",
        title: "Open / Download Resume PDF",
        subtitle: "Samir-Raja-Resume.pdf",
        href: config.developer.resumeUrl,
        external: true,
        keywords: "resume cv pdf download",
      },
      {
        id: "act-github",
        group: "Actions",
        title: "Open GitHub Profile",
        subtitle: config.contact.github,
        href: config.contact.github,
        external: true,
        keywords: "github repos code samir07niu",
      },
      {
        id: "act-linkedin",
        group: "Actions",
        title: "Open LinkedIn Profile",
        subtitle: config.contact.linkedin,
        href: config.contact.linkedin,
        external: true,
        keywords: "linkedin profile",
      },
      {
        id: "act-cli",
        group: "Actions",
        title: "Open Quick Verify CLI (whoami / sha256sum)",
        subtitle: "Interactive terminal verification for credentials & resume hash",
        href: "#hero",
        keywords: "cli terminal verify whoami sha256sum creds awards",
        actionType: "terminal",
      },
      {
        id: "act-sec",
        group: "Actions",
        title: "View RFC 9116 security.txt",
        subtitle: "/.well-known/security.txt",
        href: "/.well-known/security.txt",
        external: true,
        keywords: "security.txt rfc 9116 disclosure",
      },
    ];

    return [
      ...actions,
      ...sections,
      ...fieldItems,
      ...certItems,
      ...projectItems,
      ...writeupItems,
    ];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 12);
    return allItems
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.keywords.toLowerCase().includes(q)
      )
      .slice(0, 14);
  }, [query, allItems]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setSelectedIdx(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query]);

  const navigateItem = (item: SearchItem) => {
    onClose();
    if (item.actionType === "terminal" && onOpenTerminal) {
      onOpenTerminal();
      return;
    }
    if (item.external) {
      window.open(item.href, "_blank", "noopener,noreferrer");
      return;
    }
    if (item.target && onOpenTarget) {
      onOpenTarget(item.target, item.href);
      return;
    }
    if (onScrollToSection) {
      onScrollToSection(item.href);
      return;
    }
    const target = document.querySelector(item.href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIdx((prev) =>
          filtered.length > 0 ? (prev + 1) % filtered.length : 0
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIdx((prev) =>
          filtered.length > 0
            ? (prev - 1 + filtered.length) % filtered.length
            : 0
        );
      } else if (e.key === "Enter" && filtered[selectedIdx]) {
        e.preventDefault();
        navigateItem(filtered[selectedIdx]);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  if (!open) return null;

  const getGroupIcon = (group: SearchItem["group"]) => {
    switch (group) {
      case "Actions":
        return <FiDownload />;
      case "Field Gallery":
        return <FiCamera />;
      case "Certificates":
        return <FiAward />;
      case "Projects & Research":
        return <FiCode />;
      default:
        return <FiBookOpen />;
    }
  };

  return (
    <div
      className="cmd-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Quick search portfolio"
      onClick={onClose}
    >
      <div className="cmd-palette" onClick={(e) => e.stopPropagation()}>
        <div className="cmd-input-row">
          <FiSearch className="cmd-search-icon" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search UP Police, OPSWAT, NetWatch, Payload-Recon, Net-Admin, Resume..."
            aria-label="Search portfolio sections, certificates, and projects"
          />
          <button
            type="button"
            className="cmd-close-btn"
            onClick={onClose}
            aria-label="Close search"
          >
            <FiX />
          </button>
        </div>

        <div className="cmd-results">
          {filtered.length === 0 ? (
            <div className="cmd-empty">
              <FiShield />
              <span>No matching records found for &ldquo;{query}&rdquo;.</span>
            </div>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className={`cmd-item ${
                  idx === selectedIdx ? "cmd-item--active" : ""
                }`}
                onMouseEnter={() => setSelectedIdx(idx)}
                onClick={() => navigateItem(item)}
              >
                <span className="cmd-item__icon">
                  {getGroupIcon(item.group)}
                </span>
                <div className="cmd-item__text">
                  <strong>{item.title}</strong>
                  <small>{item.subtitle}</small>
                </div>
                <span className="cmd-item__group">{item.group}</span>
                <FiArrowRight className="cmd-item__arrow" />
              </button>
            ))
          )}
        </div>

        <div className="cmd-footer">
          <span>
            <kbd>↑</kbd> <kbd>↓</kbd> Navigate
          </span>
          <span>
            <kbd>
              <FiCornerDownLeft />
            </kbd>{" "}
            Jump
          </span>
          <span>
            <kbd>ESC</kbd> Close
          </span>
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;
