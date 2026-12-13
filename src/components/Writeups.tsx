import { useEffect, useState } from "react";
import {
  FiArrowRight,
  FiBookOpen,
  FiCheck,
  FiClock,
  FiCode,
  FiCopy,
  FiGitBranch,
  FiX,
} from "react-icons/fi";
import { config, WriteupItem } from "../config";
import "./styles/Writeups.css";

interface WriteupsProps {
  openTarget?: { id: string | number; nonce: number } | null;
}

const Writeups = ({ openTarget }: WriteupsProps) => {
  const [activeNote, setActiveNote] = useState<WriteupItem | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    if (!openTarget) return;
    const match = config.writeups.find((w) => w.id === String(openTarget.id));
    if (match) {
      setCopiedCode(false);
      setActiveNote(match);
    }
  }, [openTarget]);

  useEffect(() => {
    if (!activeNote) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveNote(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeNote]);

  const handleCopyCode = async (snippet: string) => {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      setCopiedCode(false);
    }
  };

  const openNote = (note: WriteupItem) => {
    setCopiedCode(false);
    setActiveNote(note);
  };

  return (
    <section className="section section--dark writeups-section" id="writeups">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">
            08 // Publications &amp; Research
          </span>
          <h2 className="section-title">
            Published Research &amp; <span>Technical Notes</span>
          </h2>
          <p className="section-subtitle">
            Published VoIP/WebRTC network forensics research alongside field
            notes, packet-flow architectures, and Python triage snippets.
          </p>
        </div>

        <div className="writeups-grid">
          {config.writeups.map((note) => (
            <article key={note.id} className="writeup-card-dark">
              <div className="writeup-card__top">
                <span className="crimson-pill">{note.category}</span>
                <span className="writeup-time">
                  <FiClock /> {note.readTime}
                </span>
              </div>

              <h3>{note.title}</h3>
              <p>{note.summary}</p>

              <div className="writeup-tags">
                {note.tags.map((tag) => (
                  <span key={tag} className="dark-tag">
                    {tag}
                  </span>
                ))}
              </div>

              <button
                type="button"
                className="writeup-read-btn-dark"
                onClick={() => openNote(note)}
              >
                <FiBookOpen />
                <span>Read Note &amp; Code</span>
                <FiArrowRight />
              </button>
            </article>
          ))}
        </div>
      </div>

      {activeNote && (
        <div
          className="project-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeNote.title}
          onClick={() => setActiveNote(null)}
        >
          <div
            className="project-modal-dark writeup-modal-dark"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="writeup-modal__head">
              <div className="writeup-modal__meta">
                <span className="crimson-pill">{activeNote.category}</span>
                <span className="writeup-time">
                  <FiClock /> {activeNote.readTime}
                </span>
              </div>
              <button
                type="button"
                className="project-modal__close"
                onClick={() => setActiveNote(null)}
                aria-label="Close writeup"
              >
                <FiX />
              </button>
            </div>

            <h3>{activeNote.title}</h3>
            <p className="writeup-modal__summary">{activeNote.summary}</p>

            {/* Architecture / Packet-Flow Diagram */}
            <div className="writeup-diagram-box">
              <div className="writeup-box-bar">
                <span>
                  <FiGitBranch /> Architecture / Flow Diagram
                </span>
              </div>
              <pre className="writeup-diagram-pre">{activeNote.diagram}</pre>
            </div>

            {/* Code Snippet */}
            <div className="writeup-code-box">
              <div className="writeup-box-bar">
                <span>
                  <FiCode /> {activeNote.codeTitle}
                </span>
                <button
                  type="button"
                  className="writeup-copy-btn"
                  onClick={() => handleCopyCode(activeNote.codeSnippet)}
                >
                  {copiedCode ? <FiCheck /> : <FiCopy />}
                  <span>{copiedCode ? "Copied" : "Copy"}</span>
                </button>
              </div>
              <pre className="writeup-code-pre">
                <code>{activeNote.codeSnippet}</code>
              </pre>
            </div>

            <div className="writeup-modal__sections">
              {activeNote.sections.map((sec) => (
                <div key={sec.heading} className="writeup-modal__section">
                  <h4>{sec.heading}</h4>
                  <ul>
                    {sec.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Writeups;
