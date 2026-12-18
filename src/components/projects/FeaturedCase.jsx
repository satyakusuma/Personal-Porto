import BIWiseImg from "../../assets/project.png";
import {
  handleSpotlightMove,
  handleStageLeave,
  handleStageTilt,
} from "../../hooks/useScrollReveal";

const FeaturedCase = () => {
  return (
    <section
      className="section section--compact section--paper-2"
      aria-labelledby="case-heading"
    >
      <div className="container">
        <div className="section-head" data-reveal>
          <h2 id="case-heading" className="section-head__title">
            BI WISE analytics platform
          </h2>
          <p className="section-head__lead">
            A library administration interface pairing visitor telemetry with
            embedded Power BI dashboards and RESTful API reporting.
          </p>
        </div>

        <div className="case-grid">
          <figure
            className="case-visual spotlight-card tilt-stage"
            data-reveal="left"
            style={{ "--stagger": 0 }}
            onMouseMove={handleStageTilt}
            onMouseLeave={handleStageLeave}
          >
            <div className="case-visual__frame">
              <img
                src={BIWiseImg}
                width="1883"
                height="950"
                loading="lazy"
                alt="BI WISE E-Library Platform dashboard displaying daily, monthly, and yearly visitor analytics in Power BI"
              />
            </div>
            <figcaption className="case-visual__caption">
              Admin dashboard showing daily, monthly, and annual visit patterns
              alongside service rating metrics.
            </figcaption>
          </figure>

          <div
            className="sheet spotlight-card"
            data-reveal="right"
            style={{ "--stagger": 1 }}
            onMouseMove={handleSpotlightMove}
          >
            <div>
              <h3 className="case-sheet__title">System record</h3>
              <p className="case-sheet__summary">
                Built to unify visitor logging, library circulation records, and
                decision-ready Power BI visualizations in one browser workspace.
              </p>
            </div>
            <dl className="spec-list">
              <div className="spec-list__row">
                <dt>Platform</dt>
                <dd>BI WISE (Wisata Ilmu dan Sumber Edukasi)</dd>
              </div>
              <div className="spec-list__row">
                <dt>Frontend</dt>
                <dd>
                  <span className="spec-inline-logos" aria-hidden="true">
                    <img
                      src="/logos/javascript.svg"
                      width="18"
                      height="18"
                      loading="lazy"
                      alt=""
                      className="spec-inline-logo"
                    />
                  </span>
                  JavaScript web application with role-based admin panels
                </dd>
              </div>
              <div className="spec-list__row">
                <dt>Analytics</dt>
                <dd>
                  <span className="spec-inline-logos" aria-hidden="true">
                    <img
                      src="/logos/powerbi.svg"
                      width="18"
                      height="18"
                      loading="lazy"
                      alt=""
                      className="spec-inline-logo"
                    />
                  </span>
                  Embedded Power BI visit trends, demographics, and ratings
                </dd>
              </div>
              <div className="spec-list__row">
                <dt>Integration</dt>
                <dd>RESTful API endpoints for real-time visitor reporting</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedCase;
