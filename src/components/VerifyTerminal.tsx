import { FormEvent, useEffect, useRef, useState } from "react";
import { FiCheck, FiCopy, FiTerminal, FiX } from "react-icons/fi";
import { config } from "../config";
import "./styles/VerifyTerminal.css";

interface TerminalEntry {
  id: number;
  command: string;
  lines: string[];
}

interface VerifyTerminalProps {
  open: boolean;
  onClose: () => void;
}

const RESUME_SHA256 =
  "e0a4bdbad7661049107985c7c3e3e604891e19a40696ba4f0065c6ed48febeb4";

const QUICK_COMMANDS = [
  "whoami",
  "creds --top",
  "awards",
  "recs",
  "projects",
  "sha256sum resume",
  "security",
  "contact",
  "clear",
];

function evaluateCommand(raw: string): string[] {
  const cmd = raw.trim().toLowerCase();

  if (cmd === "help" || cmd === "?") {
    return [
      "Available verification commands:",
      "  whoami             Identity, role & academic track",
      "  creds --top        Highest-value verified credentials",
      "  awards             National & law enforcement honors",
      "  recs               Verified LinkedIn recommendations (3)",
      "  projects           Security tools & patent-pending engineering",
      "  sha256sum resume   SHA-256 digest of Samir-Raja-Resume.pdf",
      "  security           RFC 9116 security.txt & PGP policy",
      "  contact            Direct email, GitHub & LinkedIn",
      "  clear              Clear terminal output",
    ];
  }

  if (cmd === "whoami") {
    return [
      `${config.developer.fullName} (${config.developer.alias})`,
      `Role:      ${config.developer.title}`,
      `Education: ${config.developer.education}`,
      `Location:  ${config.social.location}`,
      `Focus:     Digital Forensics · VoIP/WebRTC · OSINT · VAPT · Red Teaming`,
    ];
  }

  if (cmd === "creds --top" || cmd === "creds") {
    const flagship = config.verifiedCertificates.filter(
      (c) => c.tier === "flagship"
    );
    return [
      `Flagship Credentials (${flagship.length} of ${config.verifiedCertificates.length} verified documents):`,
      ...flagship.map(
        (c, i) => `  [${String(i + 1).padStart(2, "0")}] ${c.title} — ${c.issuer}`
      ),
    ];
  }

  if (cmd === "awards") {
    return [
      `Honors & Awards (${config.awards.length}):`,
      ...config.awards.map((a) => `  • ${a.title} (${a.issuer})`),
    ];
  }

  if (cmd === "recs") {
    return [
      `Verified LinkedIn Recommendations (${config.linkedinRecommendations.length}):`,
      ...config.linkedinRecommendations.map(
        (r) => `  • ${r.name} — ${r.orgBadge} (${r.date})`
      ),
    ];
  }

  if (cmd === "projects") {
    return [
      `Security Engineering & Tooling (${config.projects.length}):`,
      ...config.projects.map(
        (p) => `  [${p.number}] ${p.title} (${p.category})`
      ),
    ];
  }

  if (cmd === "sha256sum resume" || cmd === "sha256sum") {
    return [
      `${RESUME_SHA256}  Samir-Raja-Resume.pdf`,
      "Source: /.well-known/SHA256SUMS.txt",
    ];
  }

  if (cmd === "security") {
    return [
      "RFC 9116 Security Contact: /.well-known/security.txt",
      `Contact: mailto:${config.contact.email}`,
      `Canonical: ${config.contact.github}`,
      "Preferred-Languages: en, hi",
      "PGP: Request public key directly via verified email.",
    ];
  }

  if (cmd === "contact") {
    return [
      `Email:    ${config.contact.email}`,
      `GitHub:   ${config.contact.github}`,
      `LinkedIn: ${config.contact.linkedin}`,
    ];
  }

  return [
    `Command not recognized: "${raw.trim()}"`,
    'Type "help" or click any verification pill above.',
  ];
}

const VerifyTerminal = ({ open, onClose }: VerifyTerminalProps) => {
  const [input, setInput] = useState("");
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [entries, setEntries] = useState<TerminalEntry[]>([
    {
      id: 1,
      command: "whoami",
      lines: evaluateCommand("whoami"),
    },
  ]);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const logEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    window.setTimeout(() => inputRef.current?.focus(), 20);
  }, [open]);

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

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [entries]);

  if (!open) return null;

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    if (trimmed.toLowerCase() === "clear") {
      setEntries([]);
      setInput("");
      return;
    }
    setEntries((prev) => [
      ...prev,
      {
        id: Date.now() + Math.random(),
        command: trimmed,
        lines: evaluateCommand(trimmed),
      },
    ]);
    setInput("");
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    runCommand(input);
  };

  const copyEntry = async (entry: TerminalEntry) => {
    try {
      await navigator.clipboard.writeText(entry.lines.join("\n"));
      setCopiedId(entry.id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <div
      className="project-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Quick Verify CLI"
      onClick={onClose}
    >
      <div className="verify-cli-modal" onClick={(e) => e.stopPropagation()}>
        <div className="verify-cli__head">
          <div className="verify-cli__title">
            <FiTerminal />
            <span>cyber07@portfolio:~# quick-verify-cli</span>
          </div>
          <button
            type="button"
            className="project-modal__close"
            onClick={onClose}
            aria-label="Close terminal"
          >
            <FiX />
          </button>
        </div>

        <div className="verify-cli__pills" aria-label="Quick commands">
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              className="verify-cli__pill"
              onClick={() => runCommand(cmd)}
            >
              {cmd}
            </button>
          ))}
        </div>

        <div className="verify-cli__screen">
          {entries.length === 0 ? (
            <div className="verify-cli__empty">
              Terminal cleared. Run <code>help</code> or click a command pill
              above.
            </div>
          ) : (
            entries.map((entry) => (
              <div key={entry.id} className="verify-cli__block">
                <div className="verify-cli__cmd-row">
                  <span className="verify-cli__prompt">
                    <span className="accent">$</span> {entry.command}
                  </span>
                  <button
                    type="button"
                    className="verify-cli__copy"
                    onClick={() => copyEntry(entry)}
                    aria-label="Copy command output"
                  >
                    {copiedId === entry.id ? <FiCheck /> : <FiCopy />}
                    <span>{copiedId === entry.id ? "Copied" : "Copy"}</span>
                  </button>
                </div>
                <pre className="verify-cli__output">
                  {entry.lines.join("\n")}
                </pre>
              </div>
            ))
          )}
          <div ref={logEndRef} />
        </div>

        <form className="verify-cli__input-row" onSubmit={handleSubmit}>
          <span className="verify-cli__prompt-prefix">$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a command (help, whoami, creds --top, sha256sum resume)..."
            aria-label="Terminal command input"
          />
          <button type="submit" className="verify-cli__run-btn">
            Run
          </button>
        </form>
      </div>
    </div>
  );
};

export default VerifyTerminal;
