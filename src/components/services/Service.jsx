import { BarChart3, Globe, Presentation, ShieldCheck } from "lucide-react";
import { handleSpotlightMove } from "../../hooks/useScrollReveal";

const SERVICES = [
  {
    num: "01",
    title: "Web Development",
    icon: Globe,
    text: "Build responsive, maintainable web applications from interactive front-end interfaces to back-end APIs and database schemas.",
    deliverables: ["React & Vite SPAs", "Laravel + PWA", "RESTful APIs"],
  },
  {
    num: "02",
    title: "Data Analysis & BI",
    icon: BarChart3,
    text: "Structure, analyze, and predict operational data using Python, Excel, SQL, and executive Power BI dashboards.",
    deliverables: ["Power BI Suites", "Python ML Models", "Excel Analytics"],
  },
  {
    num: "03",
    title: "Application Testing",
    icon: ShieldCheck,
    text: "Verify application stability, data accuracy, and performance before release to minimize production risk.",
    deliverables: ["Functional QA", "Regression Checks", "API Validation"],
  },
  {
    num: "04",
    title: "Corporate Technical Training",
    icon: Presentation,
    text: "Lead hands-on workshops and BNSP certification cohorts in AI prompt engineering, Python ML, Power BI, SQL, Rust, and .NET.",
    deliverables: ["Bank Indonesia Labs", "BPD & Ministries", "BNSP Tracks"],
  },
];

const Service = () => {
  return (
    <section
      id="service"
      className="section"
      aria-labelledby="service-heading"
    >
      <div className="container">
        <div className="section-head" data-reveal>
          <h2 id="service-heading" className="section-head__title">
            Practice and capabilities
          </h2>
          <p className="section-head__lead">
            Four focused engagements covering software delivery, analytics
            systems, quality verification, and institutional instruction.
          </p>
        </div>

        <div className="service-bento">
          {SERVICES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <article
                key={item.num}
                className="service-card spotlight-card"
                data-reveal="scale"
                style={{ "--stagger": idx }}
                onMouseMove={handleSpotlightMove}
              >
                <div>
                  <div className="service-card__top">
                    <span className="service-card__num">{item.num}</span>
                    <Icon
                      size={24}
                      strokeWidth={1.75}
                      className="service-card__icon"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="service-card__title">{item.title}</h3>
                  <p className="service-card__desc">{item.text}</p>
                </div>

                <div className="service-card__deliverables">
                  {item.deliverables.map((d) => (
                    <span key={d} className="service-tag">
                      {d}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Service;
