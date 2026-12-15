import { Github, Instagram, Linkedin } from "lucide-react";
import { DOCUMENTATION_SUMMARY } from "../../data/classDocumentations";
import AnimatedNumber from "../ui/AnimatedNumber";
import { handleSpotlightMove } from "../../hooks/useScrollReveal";
import "./Content.css";

const Content = () => {
  return (
    <section className="hero" id="home" aria-labelledby="hero-heading">
      <div className="container">
        <div className="hero__grid">
          <div className="hero__copy">
            <h1
              id="hero-heading"
              className="hero__title hero-anim"
              style={{ "--stagger": 0 }}
            >
              Satya Tegar Kusuma
            </h1>
            <p className="hero__lead hero-anim" style={{ "--stagger": 1 }}>
              Web developer, data analyst, and technical instructor for banking
              and public institutions.
            </p>
            <div className="hero__actions hero-anim" style={{ "--stagger": 2 }}>
              <a href="#dokumentasi" className="btn btn--primary">
                Explore class archive
              </a>
              <a href="#contact" className="btn btn--quiet">
                Get in touch
              </a>
            </div>
            <div className="hero__meta hero-anim" style={{ "--stagger": 3 }}>
              <div className="hero__socials" aria-label="Social profiles">
                <a
                  href="https://www.instagram.com/satyakusuma01"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label="Instagram profile of Satya Tegar Kusuma"
                >
                  <Instagram size={20} strokeWidth={1.75} aria-hidden="true" />
                </a>
                <a
                  href="https://www.linkedin.com/in/satya-tegar-kusuma-978b30233/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label="LinkedIn profile of Satya Tegar Kusuma"
                >
                  <Linkedin size={20} strokeWidth={1.75} aria-hidden="true" />
                </a>
                <a
                  href="https://github.com/satyakusuma"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label="GitHub profile of Satya Tegar Kusuma"
                >
                  <Github size={20} strokeWidth={1.75} aria-hidden="true" />
                </a>
              </div>

              <dl className="hero__record" aria-label="2025 teaching record">
                <div className="hero__record-item">
                  <dt>Classes taught</dt>
                  <dd>
                    <AnimatedNumber value={DOCUMENTATION_SUMMARY.totalSessions} />
                  </dd>
                </div>
                <div className="hero__record-item">
                  <dt>Field photos</dt>
                  <dd>
                    <AnimatedNumber value={DOCUMENTATION_SUMMARY.totalPhotos} />
                  </dd>
                </div>
                <div className="hero__record-item">
                  <dt>Record year</dt>
                  <dd>
                    <AnimatedNumber value={2025} duration={650} />
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <figure
            className="hero__figure spotlight-card hero-anim"
            style={{ "--stagger": 2 }}
            onMouseMove={handleSpotlightMove}
          >
            <div className="hero__frame">
              <img
                src="/dokumentasi/03-2025-12-08-problem-solving-dengan-pendekatan-ana/01.jpg"
                width="1400"
                height="788"
                {...{ fetchpriority: "high" }}
                alt="Satya Tegar Kusuma presenting Problem Solving dengan Pendekatan Analisa Data at Bank Indonesia Kalimantan Utara"
              />
            </div>
            <figcaption className="hero__caption">
              <span>
                Problem Solving dengan Pendekatan Analisa Data, Bank Indonesia
                Kalimantan Utara
              </span>
              <time className="hero__caption-date" dateTime="2025-12-08">
                8 Des 2025
              </time>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
};

export default Content;
