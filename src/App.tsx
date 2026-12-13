import { useEffect, useState } from "react";
import { Analytics } from "@vercel/analytics/react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import FlagshipSpotlight from "./components/FlagshipSpotlight";
import Capabilities from "./components/Capabilities";
import FieldGallery from "./components/FieldGallery";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Certificates from "./components/Certificates";
import Writeups from "./components/Writeups";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CommandPalette, { DirectOpenTarget } from "./components/CommandPalette";
import VerifyTerminal from "./components/VerifyTerminal";
import NotFound from "./components/NotFound";
import "./App.css";

interface OpenTargetState extends DirectOpenTarget {
  nonce: number;
}

const isRootPath = (path: string) => path === "/" || path === "/index.html";

const App = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("hero");
  const [searchOpen, setSearchOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [openTarget, setOpenTarget] = useState<OpenTargetState | null>(null);
  const [currentPath, setCurrentPath] = useState(() =>
    typeof window !== "undefined" ? window.location.pathname : "/"
  );

  const isNotFound = !isRootPath(currentPath);

  const returnHome = (scrollToTop = true) => {
    if (!isRootPath(window.location.pathname)) {
      window.history.pushState(null, "", "/");
      setCurrentPath("/");
    }
    if (scrollToTop) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const scrollToHref = (sectionHref: string) => {
    const attemptScroll = () => {
      const el = document.querySelector(sectionHref);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };
    if (isNotFound) {
      returnHome(false);
      window.setTimeout(attemptScroll, 60);
    } else {
      attemptScroll();
    }
  };

  const handleOpenTarget = (target: DirectOpenTarget, sectionHref: string) => {
    scrollToHref(sectionHref);
    setOpenTarget({ ...target, nonce: Date.now() });
  };

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(window.location.pathname);
    };
    const onHashChange = () => {
      if (!isRootPath(window.location.pathname) && window.location.hash) {
        const targetHash = window.location.hash;
        window.history.replaceState(null, "", `/${targetHash}`);
        setCurrentPath("/");
        window.setTimeout(() => {
          document
            .querySelector(targetHash)
            ?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 60);
      }
    };
    window.addEventListener("popstate", onPopState);
    window.addEventListener("hashchange", onHashChange);
    return () => {
      window.removeEventListener("popstate", onPopState);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      if (total > 0) {
        setScrollProgress((window.scrollY / total) * 100);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (isNotFound) return;
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("main > section[id]")
    );
    if (sections.length === 0) return;

    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target.id) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach((sec) => {
      spyObserver.observe(sec);
    });

    return () => {
      spyObserver.disconnect();
    };
  }, [isNotFound]);

  return (
    <>
      <div
        className="scroll-progress-bar"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />
      <div className="app-shell">
        <Navbar
          activeSection={activeSection}
          onOpenSearch={() => setSearchOpen(true)}
        />
        <main>
          {isNotFound ? (
            <NotFound
              requestedPath={currentPath}
              onReturnHome={() => returnHome(true)}
              onOpenSearch={() => setSearchOpen(true)}
            />
          ) : (
            <>
              <Hero onOpenTerminal={() => setTerminalOpen(true)} />
              <About />
              <FlagshipSpotlight />
              <Capabilities />
              <FieldGallery
                openTarget={openTarget?.kind === "field" ? openTarget : null}
              />
              <Experience />
              <Projects
                openTarget={openTarget?.kind === "project" ? openTarget : null}
              />
              <Certificates
                openTarget={openTarget?.kind === "cert" ? openTarget : null}
              />
              <Writeups
                openTarget={openTarget?.kind === "writeup" ? openTarget : null}
              />
              <Contact />
            </>
          )}
        </main>
        <Footer onOpenTerminal={() => setTerminalOpen(true)} />
      </div>
      <CommandPalette
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onOpenTarget={handleOpenTarget}
        onScrollToSection={scrollToHref}
        onOpenTerminal={() => setTerminalOpen(true)}
      />
      <VerifyTerminal
        open={terminalOpen}
        onClose={() => setTerminalOpen(false)}
      />
      <Analytics />
    </>
  );
};

export default App;
