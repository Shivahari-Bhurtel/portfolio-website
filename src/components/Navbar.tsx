import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useLocation } from "react-router-dom";

const NAV_LINKS = [
  { label: "About", href: "#about", section: "about" },
  { label: "AI Field", href: "#skills", section: "skills" },
  { label: "Projects", href: "#projects", section: "projects" },
  { label: "Certificates", href: "#certificates", section: "certificates" },
  { label: "Blog", href: "#writing", section: "writing" },
];

export default function Navbar() {
  const location = useLocation();
  const homePrefix = location.pathname === "/" ? "" : "/";
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isOverHero, setIsOverHero] = useState(true);
  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    const sections = ["home", ...NAV_LINKS.map(({ section }) => section), "contact"]
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    if (sections.length === 0) return;

    let frame = 0;
    const updateActiveSection = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const guideY = window.innerHeight * 0.25;
        const aboutSection = sections.find((section) => section.id === "about");
        if (aboutSection) setIsOverHero(aboutSection.getBoundingClientRect().top > guideY);
        let currentSection: HTMLElement | undefined;
        let nextSection: HTMLElement | undefined;
        for (const section of sections) {
          const bounds = section.getBoundingClientRect();
          if (bounds.top <= guideY && bounds.bottom > guideY) currentSection = section;
          else if (!nextSection && bounds.top > guideY) nextSection = section;
        }
        currentSection ??= nextSection ?? sections[sections.length - 1];
        setActiveSection((current) => current === currentSection.id ? current : currentSection.id);
      });
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
      <header className={`site-header${isOverHero ? " on-hero" : ""}${activeSection === "home" || activeSection === "contact" ? " on-dark" : ""}`}>
      <div className="nav-inner page-width">
        <a className="wordmark" href={`${homePrefix}#home`} onClick={closeMenu} aria-label="Shivahari Bhurtel home">Shivahari Bhurtel</a>
        <button className="menu-toggle" type="button" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label={isMenuOpen ? "Close menu" : "Open menu"} aria-expanded={isMenuOpen}>
          {isMenuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={`nav-links${isMenuOpen ? " is-open" : ""}`} aria-label="Main navigation">
          {NAV_LINKS.map((link) => <a className={activeSection === link.section ? "is-active" : undefined} key={link.label} href={`${homePrefix}${link.href}`} onClick={closeMenu} aria-current={activeSection === link.section ? "location" : undefined}>{link.label}</a>)}
          <a className={`nav-contact${activeSection === "contact" ? " is-active" : ""}`} href={`${homePrefix}#contact`} onClick={closeMenu} aria-current={activeSection === "contact" ? "location" : undefined}>Contact <ArrowUpRight size={15} aria-hidden="true" /></a>
        </nav>
      </div>
    </header>
  );
}
