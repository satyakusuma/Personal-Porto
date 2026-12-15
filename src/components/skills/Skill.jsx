import { handleSpotlightMove } from "../../hooks/useScrollReveal";

const STACK_GROUPS = [
  {
    category: "Languages & systems",
    items: [
      { logo: "/logos/rust.svg", name: "Rust", role: "Systems & modern apps" },
      { logo: "/logos/dotnet.svg", name: ".NET", role: "Enterprise web & APIs" },
      { logo: "/logos/python.svg", name: "Python", role: "Data science & ML" },
      {
        logo: "/logos/javascript.svg",
        name: "JavaScript",
        role: "Full-stack web",
      },
      { logo: "/logos/golang.svg", name: "Golang", role: "Backend services" },
    ],
  },
  {
    category: "Databases & data platforms",
    items: [
      {
        logo: "/logos/postgresql.svg",
        name: "PostgreSQL",
        role: "Relational engineering",
      },
      { logo: "/logos/oracle.svg", name: "Oracle", role: "Enterprise RDBMS" },
      {
        logo: "/logos/sqlserver.svg",
        name: "SQL Server",
        role: "Querying & T-SQL",
      },
      { logo: "/logos/mysql.svg", name: "MySQL", role: "Web database stack" },
    ],
  },
  {
    category: "Web frameworks & BI / AI",
    items: [
      {
        logo: "/logos/react.svg",
        name: "React",
        role: "Interactive UI systems",
      },
      {
        logo: "/logos/laravel.svg",
        name: "Laravel + PWA",
        role: "PHP web & offline apps",
      },
      {
        logo: "/logos/powerbi.svg",
        name: "Power BI",
        role: "Executive dashboards",
      },
      {
        logo: "/logos/promptai.svg",
        name: "Prompt Engineering",
        role: "Applied AI workflows",
      },
      {
        logo: "/logos/scikit.svg",
        name: "Machine Learning",
        role: "BNSP certified track",
      },
      {
        logo: "/logos/excel.svg",
        name: "Excel Analytics",
        role: "MOS & data modeling",
      },
      {
        logo: "/logos/bootstrap.svg",
        name: "Bootstrap",
        role: "Responsive UI toolkit",
      },
    ],
  },
];

const Skill = () => {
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
            analytics tools applied in software delivery and 2025 training
            batches.
          </p>
        </div>

        <div className="stack-groups">
          {STACK_GROUPS.map((group) => (
            <div key={group.category} data-reveal>
              <div className="stack-group__head">
                <h3 className="stack-group__title">{group.category}</h3>
                <span className="stack-group__count">
                  {group.items.length} technologies
                </span>
              </div>

              <div className="stack-grid">
                {group.items.map((item) => (
                  <div
                    key={item.name}
                    className="stack-card spotlight-card"
                    onMouseMove={handleSpotlightMove}
                  >
                    <span className="stack-card__logo-wrap" aria-hidden="true">
                      <img
                        src={item.logo}
                        width="26"
                        height="26"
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
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skill;
