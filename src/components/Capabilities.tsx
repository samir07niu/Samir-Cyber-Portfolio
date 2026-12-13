import { FiCode, FiShield } from "react-icons/fi";
import { config } from "../config";
import "./styles/Capabilities.css";

const Capabilities = () => {
  const pillars = [
    {
      id: "01",
      icon: <FiShield />,
      ...config.skills.develop,
    },
    {
      id: "02",
      icon: <FiCode />,
      ...config.skills.design,
    },
  ];

  return (
    <section
      className="section section--light capabilities-section"
      id="capabilities"
    >
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">03 // Expertise &amp; Stack</span>
          <h2 className="section-title">
            Security Capabilities &amp; <span>Technical Arsenal</span>
          </h2>
          <p className="section-subtitle">
            Core capabilities across Digital Forensics, Network Forensics,
            VAPT, Red Teaming, and Python/C security engineering.
          </p>
        </div>

        <div className="pillars-grid">
          {pillars.map((pillar) => (
            <article key={pillar.id} className="pillar-card-light">
              <div className="pillar-card-light__top">
                <span className="pillar-card-light__icon">{pillar.icon}</span>
                <span className="pillar-card-light__index">
                  DOMAIN {pillar.id}
                </span>
              </div>
              <h3 className="pillar-card-light__title">{pillar.title}</h3>
              <p className="pillar-card-light__lead">{pillar.description}</p>
              <p className="pillar-card-light__details">{pillar.details}</p>
              <div className="pillar-card-light__tags">
                {pillar.tools.map((tool) => (
                  <span key={tool} className="light-tag">
                    {tool}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="arsenal-block">
          <div className="arsenal-block__header">
            <h3>Tools &amp; Environments</h3>
            <span>{config.arsenal.length} Core Technologies</span>
          </div>

          <div className="arsenal-grid">
            {config.arsenal.map((tool) => (
              <div key={tool.name} className="arsenal-card-light">
                <div className="arsenal-card-light__icon-wrap">
                  <img
                    src={tool.icon}
                    alt={tool.name}
                    className="arsenal-card-light__icon"
                  />
                </div>
                <div className="arsenal-card-light__info">
                  <span className="arsenal-card-light__cat">
                    {tool.category}
                  </span>
                  <h4>{tool.name}</h4>
                  <p>{tool.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Capabilities;
