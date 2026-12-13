import { useEffect, useState } from "react";
import { FaGithub } from "react-icons/fa6";
import { FiDownload, FiMenu, FiSearch, FiShield, FiX } from "react-icons/fi";
import { config } from "../config";
import "./styles/Navbar.css";

const navItems = [
  { label: "About", href: "#about", id: "about" },
  { label: "NetWatch", href: "#flagship", id: "flagship" },
  { label: "Skills", href: "#capabilities", id: "capabilities" },
  { label: "Field Work", href: "#field-gallery", id: "field-gallery" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Projects", href: "#operations", id: "operations" },
  { label: "Certificates", href: "#certificates", id: "certificates" },
];

interface NavbarProps {
  activeSection: string;
  onOpenSearch: () => void;
}

const Navbar = ({ activeSection, onOpenSearch }: NavbarProps) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className={`exec-nav ${scrolled ? "exec-nav--scrolled" : ""}`}>
      <div className="container exec-nav__inner">
        <a href="#hero" className="exec-nav__brand">
          <span className="exec-nav__mark">
            <FiShield />
          </span>
          <span className="exec-nav__name">
            SAMIR RAJA<span className="dot">.</span>
          </span>
        </a>

        <nav className="exec-nav__links" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`exec-nav__link ${
                activeSection === item.id ? "exec-nav__link--active" : ""
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="exec-nav__actions">
          <button
            type="button"
            className="nav-search-btn"
            onClick={onOpenSearch}
            aria-label="Quick search portfolio (Ctrl+K)"
            title="Quick search (Ctrl+K)"
          >
            <FiSearch />
            <span>Search</span>
            <kbd>Ctrl K</kbd>
          </button>

          <a
            href={config.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-action nav-action--ghost"
          >
            <FaGithub />
            <span>GitHub</span>
          </a>

          <a
            href={config.developer.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-action nav-action--crimson"
          >
            <FiDownload />
            <span>Resume</span>
          </a>

          <button
            type="button"
            className="exec-nav__toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="exec-nav__mobile">
          <div className="container exec-nav__mobile-inner">
            <button
              type="button"
              className="exec-nav__mobile-search"
              onClick={() => {
                setMenuOpen(false);
                onOpenSearch();
              }}
            >
              <FiSearch />
              <span>Quick Search (Certificates, Field Work, Projects...)</span>
            </button>

            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`exec-nav__mobile-link ${
                  activeSection === item.id
                    ? "exec-nav__mobile-link--active"
                    : ""
                }`}
                onClick={handleLinkClick}
              >
                {item.label}
              </a>
            ))}
            <div className="exec-nav__mobile-ctas">
              <a
                href={config.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="nav-action nav-action--ghost"
                onClick={handleLinkClick}
              >
                <FaGithub />
                <span>GitHub</span>
              </a>
              <a
                href={config.developer.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="nav-action nav-action--crimson"
                onClick={handleLinkClick}
              >
                <FiDownload />
                <span>Resume PDF</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
