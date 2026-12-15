import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import "./Navbar.css";

const NAV_SECTIONS = ["home", "dokumentasi", "project", "skill", "about", "contact"];

const CustomNavbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const progressRef = useRef(null);

  useEffect(() => {
    let rafId = 0;

    const updateScroll = () => {
      rafId = 0;
      const y = window.scrollY || 0;
      setScrolled(y > 24);
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(Math.max(y / maxScroll, 0), 1) : 0;
      if (progressRef.current) {
        progressRef.current.style.setProperty(
          "--scroll-progress",
          ratio.toFixed(4),
        );
      }

      let current = "home";
      for (const id of NAV_SECTIONS) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= 180) {
            current = id;
          }
        }
      }
      setActiveId(current);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className={`masthead${scrolled ? " is-scrolled" : ""}`}>
        <div className="container masthead__inner">
          <a
            href="/"
            className="masthead__brand"
            aria-label="Satya Tegar Kusuma, return to top"
          >
            <span className="masthead__mark" aria-hidden="true">
              SK
            </span>
            <span>Satya Tegar Kusuma</span>
            <span className="masthead__edition" aria-hidden="true">
              2025
            </span>
          </a>

          <button
            type="button"
            className="masthead__toggle"
            aria-expanded={menuOpen}
            aria-controls="basic-navbar-nav"
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? (
              <X size={20} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu size={20} strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>

          <nav
            id="basic-navbar-nav"
            aria-label="Primary navigation"
            className={`masthead__nav${menuOpen ? " is-open" : ""}`}
          >
            <ul className="masthead__links">
              <li>
                <a
                  href="#home"
                  className={`masthead__link${activeId === "home" ? " is-active" : ""}`}
                  onClick={handleNavClick}
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#dokumentasi"
                  className={`masthead__link${activeId === "dokumentasi" ? " is-active" : ""}`}
                  onClick={handleNavClick}
                >
                  Class Archive
                </a>
              </li>
              <li>
                <a
                  href="#project"
                  className={`masthead__link${activeId === "project" ? " is-active" : ""}`}
                  onClick={handleNavClick}
                >
                  Projects
                </a>
              </li>
              <li>
                <a
                  href="#skill"
                  className={`masthead__link${activeId === "skill" ? " is-active" : ""}`}
                  onClick={handleNavClick}
                >
                  Stack
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className={`masthead__link${activeId === "about" ? " is-active" : ""}`}
                  onClick={handleNavClick}
                >
                  About
                </a>
              </li>
            </ul>
            <a
              href="#contact"
              className="masthead__cta"
              onClick={handleNavClick}
            >
              Contact Me
            </a>
          </nav>
        </div>
        <div
          ref={progressRef}
          className="masthead__progress"
          aria-hidden="true"
        />
      </header>
    </>
  );
};

export default CustomNavbar;
