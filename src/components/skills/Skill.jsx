import { useMemo, useState } from "react";
import { handleSpotlightMove } from "../../hooks/useScrollReveal";

const ALL_STACK = [
  {
    group: "Languages & systems",
    logo: "/logos/rust.svg",
    name: "Rust",
    role: "Systems & modern apps",
  },
  {
    group: "Languages & systems",
    logo: "/logos/dotnet.svg",
    name: ".NET",
    role: "Enterprise web & APIs",
  },
  {
    group: "Languages & systems",
    logo: "/logos/python.svg",
    name: "Python",
    role: "Data science & ML",
  },
  {
    group: "Languages & systems",
    logo: "/logos/javascript.svg",
    name: "JavaScript",
    role: "Full-stack web",
  },
  {
    group: "Languages & systems",
    logo: "/logos/golang.svg",
    name: "Golang",
    role: "Backend services",
  },
  {
    group: "Databases",
    logo: "/logos/postgresql.svg",
    name: "PostgreSQL",
    role: "Relational engineering",
  },
  {
    group: "Databases",
    logo: "/logos/oracle.svg",
    name: "Oracle",
    role: "Enterprise RDBMS",
  },
  {
    group: "Databases",
    logo: "/logos/sqlserver.svg",
    name: "SQL Server",
    role: "Querying & T-SQL",
  },
  {
    group: "Databases",
    logo: "/logos/mysql.svg",
    name: "MySQL",
    role: "Web database stack",
  },
  {
    group: "Web, BI & AI",
    logo: "/logos/react.svg",
    name: "React",
    role: "Interactive UI systems",
  },
  {
    group: "Web, BI & AI",
    logo: "/logos/laravel.svg",
    name: "Laravel + PWA",
    role: "PHP web & offline apps",
  },
  {
    group: "Web, BI & AI",
    logo: "/logos/powerbi.svg",
    name: "Power BI",
    role: "Executive dashboards",
  },
  {
    group: "Web, BI & AI",
    logo: "/logos/promptai.svg",
    name: "Prompt Engineering",
    role: "Applied AI workflows",
  },
  {
    group: "Web, BI & AI",
    logo: "/logos/scikit.svg",
    name: "Machine Learning",
    role: "BNSP certified track",
  },
  {
    group: "Web, BI & AI",
    logo: "/logos/excel.svg",
    name: "Excel Analytics",
    role: "MOS & data modeling",
  },
  {
    group: "Web, BI & AI",
    logo: "/logos/bootstrap.svg",
    name: "Bootstrap",
    role: "Responsive UI toolkit",
  },
];

const STACK_CATEGORIES = [
  "All",
  "Languages & systems",
  "Databases",
  "Web, BI & AI",
];

const Skill = () => {
  const [activeGroup, setActiveGroup] = useState("All");

  const filteredItems = useMemo(() => {
    if (activeGroup === "All") return ALL_STACK;
    return ALL_STACK.filter((item) => item.group === activeGroup);
  }, [activeGroup]);

  const counts = useMemo(() => {
    const map = { All: ALL_STACK.length };
    for (const item of ALL_STACK) {
      map[item.group] = (map[item.group] || 0) + 1;
    }
    return map;
  }, []);

  return (
    <section
      id="skill"
      className="section section--compact section--paper-2"
      aria-labelledby="skill-heading"
    >
      <div className="container">
        <div className="section-head" data-reveal>
          <h2 id="skill-heading" className="section-head__title">
            Technical stack
          </h2>
          <p className="section-head__lead">
            Production languages, enterprise databases, web frameworks, and AI
            analytics tools applied across software builds and 2025 training
            cohorts.
          </p>
        </div>

        <div
          className="stack-filter"
          role="tablist"
          aria-label="Filter technical stack by domain"
          data-reveal
        >
          {STACK_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={activeGroup === cat}
              className="topic-tab"
              onClick={() => setActiveGroup(cat)}
            >
              <span>{cat === "All" ? "All technologies" : cat}</span>
              <span className="topic-tab__num">{counts[cat] || 0}</span>
            </button>
          ))}
        </div>

        <div key={activeGroup} className="stack-grid">
          {filteredItems.map((item) => (
            <div
              key={item.name}
              className="stack-card spotlight-card"
              onMouseMove={handleSpotlightMove}
            >
              <span className="stack-card__logo-wrap" aria-hidden="true">
                <img
                  src={item.logo}
                  width="28"
                  height="28"
                  loading="lazy"
                  alt=""
                  className="stack-card__logo"
                />
              </span>
              <div className="stack-card__info">
                <span className="stack-card__name">{item.name}</span>
                <span className="stack-card__role">{item.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skill;
