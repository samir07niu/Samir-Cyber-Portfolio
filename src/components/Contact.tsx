import { FormEvent, useState } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import {
  FiAlertCircle,
  FiArrowUpRight,
  FiCheck,
  FiCheckCircle,
  FiCopy,
  FiDownload,
  FiMail,
  FiMapPin,
  FiSend,
  FiShield,
} from "react-icons/fi";
import { config } from "../config";
import "./styles/Contact.css";

const TOPICS = [
  "Security / Forensics Role",
  "VAPT & OSINT Collaboration",
  "Workshop / Speaking Invite",
  "General Inquiry",
];

type SubmitState = "idle" | "submitting" | "success" | "error";

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const [topic, setTopic] = useState(TOPICS[0]);
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [feedbackMsg, setFeedbackMsg] = useState("");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(config.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${config.contact.email}`;
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `[${topic}] from ${senderName || "Portfolio Visitor"}`
    );
    const body = encodeURIComponent(
      `Topic: ${topic}\nName: ${senderName}\nEmail: ${senderEmail}\n\nMessage:\n${message}`
    );
    return `mailto:${config.contact.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (honeypot) return;

    setSubmitState("submitting");
    setFeedbackMsg("");

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${config.contact.email}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: senderName,
            email: senderEmail,
            topic,
            message,
            _subject: `[Portfolio · ${topic}] New message from ${senderName}`,
            _template: "table",
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Form delivery failed");
      }

      const data = (await response.json()) as {
        success?: string | boolean;
        message?: string;
      };

      if (data.success === "true" || data.success === true) {
        setSubmitState("success");
        setFeedbackMsg(
          "Message delivered! Thank you for reaching out — I will respond shortly."
        );
        setSenderName("");
        setSenderEmail("");
        setMessage("");
      } else {
        throw new Error(data.message || "Delivery pending activation");
      }
    } catch {
      setSubmitState("error");
      setFeedbackMsg(
        "Direct submission could not complete right now. Use the button below to send via your email app."
      );
    }
  };

  return (
    <section
      className="section section--light-muted contact-section"
      id="contact"
    >
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">09 // Contact</span>
          <h2 className="section-title">
            Get in <span>Touch</span>
          </h2>
          <p className="section-subtitle">
            Open to cybersecurity analyst roles, digital &amp; network forensics
            collaborations, and defense-focused cyber research.
          </p>
        </div>

        <div className="contact-layout">
          <div className="contact-info-col">
            <div className="contact-card-light">
              <div className="contact-card-light__icon">
                <FiMail />
              </div>
              <div className="contact-card-light__body">
                <span>Direct Email</span>
                <strong>{config.contact.email}</strong>
                <div className="contact-card-light__actions">
                  <a
                    href={`mailto:${config.contact.email}`}
                    className="mini-action-light mini-action-light--crimson"
                  >
                    Send Email
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="mini-action-light"
                  >
                    {copied ? <FiCheck /> : <FiCopy />}
                    <span>{copied ? "Copied" : "Copy Email"}</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="contact-card-light">
              <div className="contact-card-light__icon">
                <FaLinkedinIn />
              </div>
              <div className="contact-card-light__body">
                <span>Profiles &amp; Resume</span>
                <strong>GitHub, LinkedIn &amp; CV</strong>
                <div className="contact-card-light__actions">
                  <a
                    href={config.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mini-action-light"
                  >
                    <FaGithub />
                    <span>GitHub</span>
                    <FiArrowUpRight />
                  </a>
                  <a
                    href={config.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mini-action-light"
                  >
                    <FaLinkedinIn />
                    <span>LinkedIn</span>
                    <FiArrowUpRight />
                  </a>
                  <a
                    href={config.developer.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mini-action-light mini-action-light--crimson"
                  >
                    <FiDownload />
                    <span>Resume PDF</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="contact-card-light">
              <div className="contact-card-light__icon">
                <FiMapPin />
              </div>
              <div className="contact-card-light__body">
                <span>Location &amp; Disclosure</span>
                <strong>{config.social.location}</strong>
                <p className="contact-card-light__note">
                  <FiShield />
                  <a href="/.well-known/security.txt">
                    /.well-known/security.txt
                  </a>
                </p>
              </div>
            </div>
          </div>

          <form className="contact-form-light" onSubmit={handleSubmit}>
            <div className="contact-form-light__head">
              <span>Send a Direct Message</span>
              <span className="writeup-cat">Direct Inbox</span>
            </div>

            {/* Honeypot for spam bots */}
            <input
              type="text"
              name="_honey"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              className="form-honeypot"
              aria-hidden="true"
            />

            <div className="form-field-light">
              <span>Inquiry Type</span>
              <div className="topic-pills" role="group" aria-label="Inquiry topic">
                {TOPICS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={`topic-pill ${
                      topic === item ? "topic-pill--active" : ""
                    }`}
                    onClick={() => setTopic(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-row-2">
              <label className="form-field-light">
                <span>Your Name</span>
                <input
                  type="text"
                  required
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Enter your name"
                />
              </label>

              <label className="form-field-light">
                <span>Your Email</span>
                <input
                  type="email"
                  required
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="you@domain.com"
                />
              </label>
            </div>

            <label className="form-field-light">
              <span>Message</span>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your inquiry regarding security roles, forensics, VAPT, or collaboration..."
              />
            </label>

            {submitState === "success" && (
              <div className="form-alert form-alert--success" role="status">
                <FiCheckCircle />
                <span>{feedbackMsg}</span>
              </div>
            )}

            {submitState === "error" && (
              <div className="form-alert form-alert--error" role="alert">
                <FiAlertCircle />
                <div>
                  <p>{feedbackMsg}</p>
                  <a href={buildMailtoHref()} className="form-fallback-link">
                    Open Pre-filled Email App <FiArrowUpRight />
                  </a>
                </div>
              </div>
            )}

            <div className="contact-form__footer">
              <button
                type="submit"
                className="btn btn--crimson"
                disabled={submitState === "submitting"}
              >
                <FiSend />
                <span>
                  {submitState === "submitting"
                    ? "Sending..."
                    : "Send Message"}
                </span>
              </button>

              <a href={buildMailtoHref()} className="btn btn--light-outline">
                <FiMail />
                <span>Use Email App</span>
              </a>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
