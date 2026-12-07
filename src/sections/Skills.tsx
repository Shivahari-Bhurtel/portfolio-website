import { useEffect, useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import SkillLogo from "../components/SkillLogo.tsx";

const statusProgress = { Applied: 76, Exploring: 50, Learning: 30 } as const;

const technologies = [
  { name: "Python", status: "Applied", description: "A core tool for machine learning, data work, and rapid experimentation." },
  { name: "TensorFlow", status: "Applied", description: "A framework for training and deploying machine learning models." },
  { name: "Keras", status: "Applied", description: "A clear, high-level interface for building neural networks." },
  { name: "Scikit-learn", status: "Applied", description: "Practical tools for classical machine learning and model evaluation." },
  { name: "Pandas", status: "Applied", description: "A flexible toolkit for exploring and preparing structured data." },
  { name: "NumPy", status: "Applied", description: "The foundation for numerical computing and array-based workflows." },
  { name: "React", status: "Applied", description: "A component-based way to build interactive interfaces." },
  { name: "TypeScript", status: "Applied", description: "JavaScript with types for more dependable software." },
  { name: "JavaScript", status: "Applied", description: "The language behind interactive web experiences." },
  { name: "Git", status: "Applied", description: "Version control for tracking and shaping software changes." },
  { name: "GitHub", status: "Applied", description: "A home for collaborating on and sharing code." },
  { name: "Linux", status: "Exploring", description: "A practical environment for development and computing." },
  { name: "VS Code", status: "Applied", description: "A lightweight editor for everyday software development." },
  { name: "Claude Code", status: "Learning", description: "An AI coding assistant in the development workflow." },
  { name: "Jupyter Notebook", status: "Exploring", description: "An interactive space for code, notes, and experiments." },
  { name: "Kaggle", status: "Exploring", description: "A platform for datasets, notebooks, and machine learning practice." },
] as const;

const skillCategories = [
  {
    title: "PYTHON & MACHINE LEARNING TOOLS",
    items: ["Python", "TensorFlow", "Keras", "Scikit-learn", "Pandas", "NumPy"],
  },
  {
    title: "AI CONCEPTS",
    items: ["Machine Learning", "Deep Learning", "Computer Vision", "Natural Language Processing", "Large Language Models", "Generative AI", "Retrieval-Augmented Generation (RAG)", "CNNs", "Transfer Learning"],
  },
  {
    title: "DEVELOPER TOOLS & WORKFLOW",
    items: ["Linux", "Git", "GitHub", "VS Code", "Claude Code", "Jupyter Notebook", "Kaggle"],
  },
  {
    title: "WEB DEVELOPMENT",
    items: ["React", "TypeScript", "JavaScript", "HTML", "CSS", "FastAPI"],
  },
] as const;

const technologyByName = new Map<string, (typeof technologies)[number]>(technologies.map((technology) => [technology.name, technology]));
const additionalStatuses: Record<string, keyof typeof statusProgress> = {
  "Machine Learning": "Exploring",
  "Deep Learning": "Exploring",
  "Computer Vision": "Exploring",
  "Natural Language Processing": "Exploring",
  "Large Language Models": "Exploring",
  "Generative AI": "Exploring",
  "Retrieval-Augmented Generation (RAG)": "Exploring",
  CNNs: "Exploring",
  "Transfer Learning": "Exploring",
  HTML: "Exploring",
  CSS: "Exploring",
  FastAPI: "Applied",
};

function getTechnologyStatus(name: string): keyof typeof statusProgress {
  return technologyByName.get(name)?.status ?? additionalStatuses[name] ?? "Exploring";
}

export default function Skills() {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);
  const touchStart = useRef<number | null>(null);
  const activeRef = useRef(0);
  const autoplayPaused = useRef(false);
  const lastChange = useRef(0);
  const move = (direction: number) => {
    const next = (activeRef.current + direction + technologies.length) % technologies.length;
    activeRef.current = next;
    lastChange.current = Date.now();
    setActive(next);
    setHovered(false);
  };

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    lastChange.current = Date.now();
    let inView = false;
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting && entry.intersectionRatio >= 0.35;
      if (inView) lastChange.current = Date.now();
    }, { threshold: [0, 0.35] });
    observer.observe(carousel);

    const timer = window.setInterval(() => {
      if (!inView || autoplayPaused.current || document.visibilityState !== "visible") return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      if (Date.now() - lastChange.current < 1000) return;
      move(1);
    }, 250);

    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    let wheelGestureActive = false;
    let idleTimer = 0;
    const onWheel = (event: WheelEvent) => {
      const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
      if (Math.abs(delta) < 12) return;
      const direction = delta > 0 ? 1 : -1;
      if (!wheelGestureActive) {
        wheelGestureActive = true;
        move(direction);
      }
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => { wheelGestureActive = false; }, 200);
    };

    carousel.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      carousel.removeEventListener("wheel", onWheel);
      window.clearTimeout(idleTimer);
    };
  }, []);

  const onTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStart.current === null) return;
    const distance = touchStart.current - event.changedTouches[0].clientX;
    if (Math.abs(distance) > 42) move(distance > 0 ? 1 : -1);
    touchStart.current = null;
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") { event.preventDefault(); move(1); }
    if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); }
  };

  return (
    <section id="skills" className="skills-section section-shell" aria-label="Technology stack">
      <div className="page-width skills-page section-inner">
        <header className="skills-page-heading" data-reveal>
          <span className="eyebrow">TOOLS &amp; TECHNOLOGIES</span>
          <h2>What I work with.</h2>
          <p>Technologies I use to build, experiment, and develop. The bars reflect my current familiarity, not a formal proficiency score.</p>
        </header>
        <div className="logo-showcase" data-reveal>
          <div ref={carouselRef} className="logo-carousel" onMouseEnter={() => { autoplayPaused.current = true; }} onMouseLeave={() => { autoplayPaused.current = false; }} onFocusCapture={() => { autoplayPaused.current = true; }} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) autoplayPaused.current = false; }} onTouchStart={(event) => { autoplayPaused.current = true; touchStart.current = event.touches[0].clientX; }} onTouchEnd={(event) => { onTouchEnd(event); autoplayPaused.current = false; }} onTouchCancel={() => { touchStart.current = null; autoplayPaused.current = false; }} onKeyDown={onKeyDown} tabIndex={0} aria-label="Technology logos. Scroll over this area, swipe, or use left and right arrow keys to switch logos.">
            {technologies.map((technology, index) => {
              const offset = (index - active + technologies.length) % technologies.length;
              const position = offset === 0 ? "center" : offset === 1 ? "right" : offset === technologies.length - 1 ? "left" : "away";
              const isActive = index === active;
              return (
                <button key={technology.name} type="button" className={`logo-orbit-item logo-orbit-item--${position}${isActive ? " is-active" : ""}`} tabIndex={position === "away" ? -1 : 0} onClick={() => { activeRef.current = index; lastChange.current = Date.now(); setActive(index); setHovered(true); }} onMouseEnter={() => isActive && setHovered(true)} onMouseLeave={() => setHovered(false)} onFocus={() => isActive && setHovered(true)} onBlur={() => setHovered(false)} aria-label={`Select ${technology.name}`} aria-current={isActive ? "true" : undefined}>
                  <SkillLogo name={technology.name} />
                </button>
              );
            })}
          </div>
          <div className={`logo-caption${hovered ? " is-visible" : ""}`} aria-live="polite">
            <h3>{technologies[active].name}</h3>
            <p>{technologies[active].description}</p>
          </div>
          <div className="skills-controls logo-controls">
            <div><button type="button" aria-label="Previous technology" onClick={() => move(-1)}><ArrowLeft size={17}/></button><button type="button" aria-label="Next technology" onClick={() => move(1)}><ArrowRight size={17}/></button></div>
          </div>
        </div>
        <div className="skills-category-grid" aria-label="Technology categories">
          {skillCategories.map((category) => (
            <section className="skills-category" key={category.title} aria-label={category.title}>
              <h3>{category.title}</h3>
              <ul className="skills-stack-list">
                {category.items.map((name) => {
                  const status = getTechnologyStatus(name);
                  return (
                    <li key={name} data-reveal>
                      <div className="skills-stack-row">
                        <span className="skills-stack-name">{name}</span>
                        <span className={`skills-stack-status skills-stack-status--${status.toLowerCase()}`}>{status}</span>
                      </div>
                      <div className="skills-stack-meter" aria-hidden="true">
                        <span style={{ width: `${statusProgress[status]}%` }} />
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
