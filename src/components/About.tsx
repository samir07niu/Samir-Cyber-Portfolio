import { FiBookOpen, FiDownload, FiMapPin, FiShield } from "react-icons/fi";
import { config } from "../config";
import "./styles/About.css";

const About = () => {
  const paragraphs = config.about.description
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  return (
    <section className="section section--light about-section" id="about">
      <div className="container">
        <div className="about-editorial-grid">
          <div className="about-left">
            <span className="section-kicker">01 // About &amp; Education</span>
            <h2 className="section-title">
              Law Enforcement Forensics &amp; <span>Security Engineering</span>
            </h2>

            <div className="about-copy">
              {paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>

            <div className="about-facts-strip">
              <div className="about-fact">
                <FiBookOpen />
                <div>
                  <span>Education</span>
                  <strong>{config.developer.education}</strong>
                </div>
              </div>
              <div className="about-fact">
                <FiShield />
                <div>
                  <span>Coursework</span>
                  <strong>{config.developer.coursework}</strong>
                </div>
              </div>
              <div className="about-fact">
                <FiMapPin />
                <div>
                  <span>Location &amp; Resume</span>
                  <strong>
                    {config.social.location} ·{" "}
                    <a
                      href={config.developer.resumeUrl}
                      download="Samir-Raja-Resume.pdf"
                    >
                      <FiDownload style={{ verticalAlign: "middle" }} /> PDF
                    </a>
                  </strong>
                </div>
              </div>
            </div>
          </div>

          <div className="about-domains-list">
            {config.coreDomains.map((domain) => (
              <div key={domain.code} className="domain-row">
                <span className="domain-row__num">{domain.code}</span>
                <div className="domain-row__body">
                  <h3>{domain.title}</h3>
                  <p>{domain.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
