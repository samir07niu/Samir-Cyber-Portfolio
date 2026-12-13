import { useEffect, useMemo, useState } from "react";
import { FaGithub } from "react-icons/fa6";
import {
  FiArrowUpRight,
  FiCheck,
  FiLayers,
  FiMaximize2,
  FiX,
} from "react-icons/fi";
import { config, ProjectItem } from "../config";
import "./styles/Projects.css";

const FILTERS = [
  "All",
  "OSINT & Digital Forensics",
  "System Security & Diagnostics",
  "Vulnerability Scanner",
  "Stealth Application",
  "Web Platform & Portal",
];

interface ProjectsProps {
  openTarget?: { id: string | number; nonce: number } | null;
}

const Projects = ({ openTarget }: ProjectsProps) => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  useEffect(() => {
    if (!openTarget) return;
    const match = config.projects.find(
      (p) => String(p.id) === String(openTarget.id)
    );
    if (match) {
      setSelectedProject(match);
    }
  }, [openTarget]);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return config.projects;
    return config.projects.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  return (
    <section
      className="section section--dark projects-section"
      id="operations"
    >
      <div className="container">
        <div className="projects-top">
          <div className="section-header" style={{ marginBottom: 0 }}>
            <span className="section-kicker">06 // Projects &amp; Tools</span>
            <h2 className="section-title">
              Security Tools &amp; <span>Engineering</span>
            </h2>
            <p className="section-subtitle">
              Practical utilities for OSINT, HTTP reconnaissance, socket-level
              network auditing, privacy, and web applications.
            </p>
          </div>

          <div
            className="project-filters"
            role="tablist"
            aria-label="Filter projects"
          >
            {FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={activeFilter === filter}
                className={`filter-pill ${
                  activeFilter === filter ? "filter-pill--active" : ""
                }`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project, idx) => (
            <article
              key={project.id}
              className={`project-card-dark ${
                idx === 0 && activeFilter === "All"
                  ? "project-card-dark--featured"
                  : ""
              }`}
            >
              <div className="project-card__media">
                <img src={project.image} alt={project.title} />
                <div className="project-card__overlay">
                  <span className="project-code">{project.number}</span>
                  <span className="project-cat">{project.category}</span>
                </div>
              </div>

              <div className="project-card__body">
                <h3>{project.title}</h3>
                <p>{project.summary}</p>

                <div className="project-card__tech">
                  {project.technologies.split(",").map((t) => (
                    <span key={t.trim()} className="dark-tag">
                      {t.trim()}
                    </span>
                  ))}
                </div>

                <div className="project-card__actions">
                  <button
                    type="button"
                    className="project-inspect-btn"
                    onClick={() => setSelectedProject(project)}
                  >
                    <FiMaximize2 />
                    <span>View Details</span>
                  </button>

                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-inspect-btn"
                    >
                      <FaGithub />
                      <span>GitHub</span>
                    </a>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-live-btn"
                    >
                      <span>Live Demo</span>
                      <FiArrowUpRight />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div
          className="project-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="project-modal-dark"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="project-modal__head">
              <div className="project-modal__titles">
                <span className="project-code">{selectedProject.number}</span>
                <span className="project-cat">{selectedProject.category}</span>
              </div>
              <button
                type="button"
                className="project-modal__close"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
              >
                <FiX />
              </button>
            </div>

            <div className="project-modal__img">
              <img src={selectedProject.image} alt={selectedProject.title} />
            </div>

            <div className="project-modal__content">
              <h3>{selectedProject.title}</h3>
              <p>{selectedProject.summary}</p>

              <div className="project-modal__highlights">
                <h4>
                  <FiLayers /> Technical Highlights
                </h4>
                <ul>
                  {selectedProject.highlights.map((item) => (
                    <li key={item}>
                      <FiCheck />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="project-card__tech">
                {selectedProject.technologies.split(",").map((t) => (
                  <span key={t.trim()} className="dark-tag">
                    {t.trim()}
                  </span>
                ))}
              </div>

              <div className="project-card__actions">
                {selectedProject.repoUrl && (
                  <a
                    href={selectedProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--dark-outline"
                  >
                    <FaGithub />
                    <span>View on GitHub</span>
                    <FiArrowUpRight />
                  </a>
                )}

                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--crimson"
                  >
                    <span>Open Live Site</span>
                    <FiArrowUpRight />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
