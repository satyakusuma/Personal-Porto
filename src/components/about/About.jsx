import SatyaImg from "../../assets/Sungai.jpg";
import { DOCUMENTATION_SUMMARY } from "../../data/classDocumentations";
import AnimatedNumber from "../ui/AnimatedNumber";
import { handleSpotlightMove } from "../../hooks/useScrollReveal";

const About = () => {
  return (
    <section
      id="about"
      className="section section--elevated"
      aria-labelledby="about-heading"
    >
      <div className="container">
        <div className="section-head" data-reveal>
          <h2 id="about-heading" className="section-head__title">
            About Satya
          </h2>
          <p className="section-head__lead">
            Bridging production software engineering, applied data analysis, and
            hands-on institutional training across Indonesia.
          </p>
        </div>

        <div className="about-split">
          <figure
            className="about-portrait spotlight-card"
            data-reveal
            style={{ "--stagger": 0 }}
            onMouseMove={handleSpotlightMove}
          >
            <div className="about-portrait__frame">
              <img
                src={SatyaImg}
                width="1080"
                height="1080"
                loading="lazy"
                alt="Portrait of Satya Tegar Kusuma in Purworejo, Central Java"
              />
            </div>
            <figcaption className="about-portrait__caption">
              Satya Tegar Kusuma, Purworejo, Central Java
            </figcaption>
          </figure>

          <div className="about-body" data-reveal style={{ "--stagger": 1 }}>
            <p className="about-body__lead">
              I am a Web Developer and Data Enthusiast focused on building
              reliable digital systems and guiding engineering teams through
              practical technical curricula.
            </p>
            <p className="about-body__text">
              Known for disciplined execution, responsibility, and fast delivery
              without compromising quality, I split my work between developing
              web platforms and teaching data analytics, Python machine
              learning, Rust, .NET, PostgreSQL, Oracle, SQL Server, and AI
              prompt engineering for banking, ministry, and university cohorts.
            </p>

            <div className="about-figures" aria-label="Career record figures">
              <div
                className="about-figures__item spotlight-card"
                onMouseMove={handleSpotlightMove}
              >
                <span className="about-figures__val">
                  <AnimatedNumber value={20} suffix="+" />
                </span>
                <span className="about-figures__label">Projects Done</span>
              </div>
              <div
                className="about-figures__item spotlight-card"
                onMouseMove={handleSpotlightMove}
              >
                <span className="about-figures__val">
                  <AnimatedNumber value={2} duration={500} />
                </span>
                <span className="about-figures__label">
                  Years of Experience
                </span>
              </div>
              <div
                className="about-figures__item spotlight-card"
                onMouseMove={handleSpotlightMove}
              >
                <span className="about-figures__val">
                  <AnimatedNumber value={100} suffix="+" />
                </span>
                <span className="about-figures__label">Happy Clients</span>
              </div>
              <div
                className="about-figures__item spotlight-card"
                onMouseMove={handleSpotlightMove}
              >
                <span className="about-figures__val">
                  <AnimatedNumber value={DOCUMENTATION_SUMMARY.totalSessions} />
                </span>
                <span className="about-figures__label">
                  Classes Taught (2025)
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
