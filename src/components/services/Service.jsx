import { BarChart3, Globe, Presentation, ShieldCheck } from "lucide-react";

const SERVICES = [
  {
    num: "01",
    title: "Web Development",
    icon: Globe,
    text: "Build responsive, maintainable web applications from front-end interfaces to back-end APIs and database schemas.",
  },
  {
    num: "02",
    title: "Data Analysis",
    icon: BarChart3,
    text: "Structure, analyze, and predict operational data using Python, Excel, SQL, and Power BI dashboards.",
  },
  {
    num: "03",
    title: "Application Testing",
    icon: ShieldCheck,
    text: "Verify application stability, data accuracy, and performance before release to minimize operational risk.",
  },
  {
    num: "04",
    title: "Corporate Technical Training",
    icon: Presentation,
    text: "Lead hands-on workshops and BNSP certification tracks in AI prompt engineering, Python ML, Power BI, SQL, and web stacks.",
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
            Practice and services
          </h2>
          <p className="section-head__lead">
            Four focused engagements covering software delivery, analytics
            systems, quality verification, and institutional instruction.
          </p>
        </div>

        <div className="service-rows">
          {SERVICES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.num}
                className="service-row"
                data-reveal
                style={{ "--stagger": idx }}
              >
                <span className="service-row__num">{item.num}</span>
                <div className="service-row__title-wrap">
                  <Icon
                    size={20}
                    strokeWidth={1.75}
                    className="service-row__icon"
                    aria-hidden="true"
                  />
                  <h3 className="service-row__title">{item.title}</h3>
                </div>
                <p className="service-row__desc">{item.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Service;
