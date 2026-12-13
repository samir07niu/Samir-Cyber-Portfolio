import { FaGithub } from "react-icons/fa6";
import { FiArrowUpRight, FiLayers, FiUsers } from "react-icons/fi";
import { config } from "../config";
import "./styles/FlagshipSpotlight.css";

const FlagshipSpotlight = () => {
  const { flagship } = config;

  return (
    <section className="section section--dark flagship-section" id="flagship">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">02 // Flagship Framework</span>
          <h2 className="section-title">
            {flagship.title} <span>Spotlight</span>
          </h2>
          <p className="section-subtitle">{flagship.tagline}</p>
        </div>

        <div className="flagship-shell">
          <div className="flagship-overview">
            <div className="flagship-meta-row">
              <span className="crimson-pill">{flagship.badge}</span>
              <span className="flagship-audience">
                <FiUsers /> {flagship.audience}
              </span>
            </div>

            <p className="flagship-desc">{flagship.description}</p>

            <div className="flagship-modules">
              {flagship.modules.map((mod) => (
                <div key={mod.code} className="flagship-module-item">
                  <div className="flagship-module-head">
                    <span className="flagship-module-code">{mod.code}</span>
                    <h4>{mod.title}</h4>
                  </div>
                  <p>{mod.detail}</p>
                </div>
              ))}
            </div>

            <div className="flagship-actions">
              <a
                href={flagship.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--crimson"
              >
                <FaGithub />
                <span>View on GitHub</span>
                <FiArrowUpRight />
              </a>
              <a href="#operations" className="btn btn--dark-outline">
                <FiLayers />
                <span>Explore Net-Admin, Payload-Recon &amp; More</span>
              </a>
            </div>
          </div>

          <div className="flagship-visual">
            <div className="flagship-image-frame">
              <img src={flagship.image} alt={flagship.title} />
            </div>
            <div className="flagship-tech-strip">
              <span>Python</span>
              <span>OSINT</span>
              <span>Dead-Link Metadata</span>
              <span>50–100 Parallel Scans</span>
              <span>Forensic Triage</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FlagshipSpotlight;
