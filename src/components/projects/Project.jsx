import { useState } from "react";
import SIMSImg from "../../assets/SIMS 2.png";
import PORTOImg from "../../assets/porto.png";
import PROJECTImg from "../../assets/project.png";
import {
  handleSpotlightMove,
  handleStageLeave,
  handleStageTilt,
} from "../../hooks/useScrollReveal";

const PROJECTS = [
  {
    id: "sims-ppob",
    num: "01",
    title: "SIMS PPOB",
    role: "Digital product commerce web application",
    stack: "React.js, Redux, REST API",
    tags: [
      { label: "React.js", logo: "/logos/react.svg" },
      { label: "Redux Toolkit", logo: "/logos/redux.svg" },
      { label: "JavaScript", logo: "/logos/javascript.svg" },
      { label: "REST API" },
    ],
    text: "A web application for selling digital products and bill payments, built with React.js and Redux state management.",
    highlights: [
      "Real-time balance display with visibility toggle and top-up flows",
      "Multi-service digital payment grid covering PLN, PDAM, Pulsa, and vouchers",
      "Centralized Redux state management synchronized with RESTful endpoints",
    ],
    img: SIMSImg,
    width: 277,
    height: 172,
    alt: "SIMS PPOB digital payment and balance management interface",
  },
  {
    id: "e-library",
    num: "02",
    title: "E-Library Platform",
    role: "BI WISE institutional library & Power BI analytics suite",
    stack: "JavaScript, Power BI, RESTful API",
    tags: [
      { label: "JavaScript", logo: "/logos/javascript.svg" },
      { label: "Power BI", logo: "/logos/powerbi.svg" },
      { label: "RESTful API" },
      { label: "Admin Analytics" },
    ],
    text: "A full-featured library web platform integrated with Power BI analytics, visitor reporting, and RESTful API services.",
    highlights: [
      "Embedded Power BI visitor charts across daily, monthly, and annual windows",
      "Date-range filtering, purpose-of-visit breakdowns, and service rating KPIs",
      "Role-based super admin workspace for visitor profiles and feedback tracking",
    ],
    img: PROJECTImg,
    width: 1883,
    height: 950,
    alt: "BI WISE E-Library Platform interface with Power BI visitor analytics",
  },
  {
    id: "portfolio",
    num: "03",
    title: "Portfolio Website",
    role: "Personal web archive & institutional training publication",
    stack: "React, Vite, OKLCH Dark Design System",
    tags: [
      { label: "React 18", logo: "/logos/react.svg" },
      { label: "Vite", logo: "/logos/vite.svg" },
      { label: "JavaScript", logo: "/logos/javascript.svg" },
      { label: "Design Tokens" },
    ],
    text: "A personal portfolio showcasing software engineering projects, technical capabilities, and 32 real institutional training batches.",
    highlights: [
      "Interactive 2025 class documentation gallery indexing 74 field photographs",
      "Keyboard-accessible lightbox modal with focus trap and thumbnail filmstrip",
      "Dark obsidian OKLCH design system with zero third-party UI framework bloat",
    ],
    img: PORTOImg,
    width: 1343,
    height: 922,
    alt: "Previous edition of Satya Tegar Kusuma personal portfolio website",
  },
];

const Project = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activeProject = PROJECTS[selectedIndex] || PROJECTS[0];

  const handleKeyDown = (event, index) => {
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      setSelectedIndex((index + 1) % PROJECTS.length);
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      setSelectedIndex((index - 1 + PROJECTS.length) % PROJECTS.length);
    }
  };

  return (
    <section
      id="project"
      className="section section--compact section--paper-2"
      aria-labelledby="project-heading"
    >
      <div className="container">
        <div className="section-head" data-reveal>
          <h2 id="project-heading" className="section-head__title">
            Selected software work
          </h2>
          <p className="section-head__lead">
            Select any project below to inspect its interface capture, core
            engineering deliverables, and technology stack.
          </p>
        </div>

        <div className="project-split">
          <div
            className="project-list"
            role="tablist"
            aria-label="Select a software project to preview"
            data-reveal="left"
          >
            {PROJECTS.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`panel-${item.id}`}
                  id={`tab-${item.id}`}
                  className="project-row spotlight-card"
                  onClick={() => setSelectedIndex(idx)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  onMouseMove={handleSpotlightMove}
                >
                  <span className="project-row__head">
                    <span className="project-row__title">{item.title}</span>
                    <span className="project-row__num">
                      {isSelected ? `${item.num} Active` : item.num}
                    </span>
                  </span>
                  <span className="project-row__desc">{item.text}</span>
                  <span className="project-row__stack">{item.stack}</span>
                </button>
              );
            })}
          </div>

          <div
            key={activeProject.id}
            className="project-preview spotlight-card tilt-stage"
            role="tabpanel"
            id={`panel-${activeProject.id}`}
            aria-labelledby={`tab-${activeProject.id}`}
            onMouseMove={handleStageTilt}
            onMouseLeave={handleStageLeave}
          >
            <div className="project-preview__top">
              <h3 className="project-preview__name">{activeProject.title}</h3>
              <span className="project-preview__badge">
                {activeProject.num} / 0{PROJECTS.length}
              </span>
            </div>

            <div className="project-preview__frame">
              <img
                src={activeProject.img}
                width={activeProject.width}
                height={activeProject.height}
                alt={activeProject.alt}
              />
            </div>

            <div className="project-preview__details">
              <span className="project-preview__role">
                {activeProject.role}
              </span>
              <p className="project-preview__summary">{activeProject.text}</p>
              <ul className="project-preview__highlights">
                {activeProject.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <div className="project-preview__tags">
                {activeProject.tags.map((tag) => (
                  <span key={tag.label} className="tech-pill">
                    {tag.logo && (
                      <img
                        src={tag.logo}
                        width="16"
                        height="16"
                        alt=""
                        className="tech-pill__logo"
                      />
                    )}
                    <span>{tag.label}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Project;
