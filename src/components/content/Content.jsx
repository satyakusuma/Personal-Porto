import { useEffect, useMemo, useRef, useState } from "react";
import { Github, Instagram, Linkedin, Pause, Play } from "lucide-react";
import {
  CLASS_DOCUMENTATIONS,
  DOCUMENTATION_SUMMARY,
} from "../../data/classDocumentations";
import AnimatedNumber from "../ui/AnimatedNumber";
import {
  handleStageLeave,
  handleStageTilt,
} from "../../hooks/useScrollReveal";
import "./Content.css";

const REEL_ROLES = ["hero", "excel", "ai", "sql"];

const INSTITUTIONS_2025 = [
  "Bank Indonesia Pusat",
  "Bank Indonesia Kalimantan Utara",
  "Bank Indonesia Solo",
  "Bank Indonesia Lampung",
  "Bank Indonesia Semarang",
  "Bank Indonesia Bangka Belitung",
  "Kementerian Kominfo",
  "Kementerian Lingkungan Hidup",
  "PT Finnet Indonesia",
  "BPD Daerah Istimewa Yogyakarta",
  "BPD Jawa Tengah",
  "BPD Kaltim & Kaltara",
  "BPD Sulawesi Selatan & Barat",
  "BPD Lampung",
  "BPD Sulawesi Tenggara",
  "BPD Papua",
  "Bank Mestika",
  "Universitas Tadulako (BNSP)",
  "Institut Teknologi Telkom",
  "Universitas Musamus Merauke",
];

const Content = () => {
  const slides = useMemo(() => {
    return REEL_ROLES.map((role) => {
      const session = CLASS_DOCUMENTATIONS.find(
        (item) => item.featuredRole === role,
      );
      if (!session || !session.photos.length) return null;
      return {
        id: session.id,
        title: session.title,
        institution: session.institution,
        dateDisplay: session.dateDisplay,
        isoDate: session.isoDate,
        photo: session.photos[0],
      };
    }).filter(Boolean);
  }, []);

  const [slideIdx, setSlideIdx] = useState(0);
  const [reelHeld, setReelHeld] = useState(false);
  const [reelInteract, setReelInteract] = useState(false);
  const [reelInView, setReelInView] = useState(true);

  const [tickerHeld, setTickerHeld] = useState(false);
  const [tickerInteract, setTickerInteract] = useState(false);
  const [tickerInView, setTickerInView] = useState(true);

  const reelRef = useRef(null);
  const tickerRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setReelHeld(true);
      setTickerHeld(true);
    }
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.target === reelRef.current) {
            setReelInView(entry.isIntersecting);
          } else if (entry.target === tickerRef.current) {
            setTickerInView(entry.isIntersecting);
          }
        });
      },
      { threshold: 0.1 },
    );
    if (reelRef.current) io.observe(reelRef.current);
    if (tickerRef.current) io.observe(tickerRef.current);
    return () => io.disconnect();
  }, []);

  const reelRunning =
    slides.length > 1 && reelInView && !reelHeld && !reelInteract;
  const tickerRunning = tickerInView && !tickerHeld && !tickerInteract;

  useEffect(() => {
    if (!reelRunning) return undefined;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % slides.length);
    }, 4600);
    return () => window.clearInterval(timer);
  }, [reelRunning, slides.length]);

  const activeSlide = slides[slideIdx] || slides[0];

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

          {activeSlide && (
            <figure
              ref={reelRef}
              data-loop
              className={`hero-reel spotlight-card tilt-stage hero-anim${
                reelRunning ? " is-running" : ""
              }`}
              style={{ "--stagger": 2 }}
              onMouseMove={handleStageTilt}
              onMouseLeave={(e) => {
                handleStageLeave(e);
                setReelInteract(false);
              }}
              onPointerEnter={() => setReelInteract(true)}
              onFocus={() => setReelInteract(true)}
              onBlur={() => setReelInteract(false)}
            >
              <div className="hero-reel__viewport">
                <img
                  key={activeSlide.photo.src}
                  src={activeSlide.photo.src}
                  width={activeSlide.photo.width}
                  height={activeSlide.photo.height}
                  {...{ fetchpriority: "high" }}
                  alt={activeSlide.photo.alt}
                  className="hero-reel__img"
                />
                <figcaption className="hero-reel__overlay">
                  <div className="hero-reel__info">
                    <span className="hero-reel__course">
                      {activeSlide.title}
                    </span>
                    <span className="hero-reel__place">
                      {activeSlide.institution}
                    </span>
                  </div>
                  <time
                    className="hero-reel__date"
                    dateTime={activeSlide.isoDate}
                  >
                    {activeSlide.dateDisplay}
                  </time>
                </figcaption>
              </div>

              <div className="hero-reel__controls">
                <div
                  className="hero-reel__thumbs"
                  role="tablist"
                  aria-label="Featured 2025 classroom moments"
                >
                  {slides.map((item, idx) => {
                    const selected = idx === slideIdx;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        aria-label={`Show ${item.title} at ${item.institution}`}
                        className="hero-reel__thumb"
                        onClick={() => setSlideIdx(idx)}
                      >
                        <img
                          src={item.photo.src}
                          width={item.photo.width}
                          height={item.photo.height}
                          alt=""
                        />
                        {selected && reelRunning && (
                          <span
                            key={`timer-${slideIdx}`}
                            className="hero-reel__timer"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  className="hero-reel__pause"
                  data-loop-toggle
                  onClick={() => setReelHeld((prev) => !prev)}
                  aria-label={
                    reelHeld ? "Play classroom photo reel" : "Pause classroom photo reel"
                  }
                >
                  {reelHeld ? (
                    <>
                      <Play size={14} strokeWidth={2} aria-hidden="true" />
                      <span>Play</span>
                    </>
                  ) : (
                    <>
                      <Pause size={14} strokeWidth={2} aria-hidden="true" />
                      <span>Pause</span>
                    </>
                  )}
                </button>
              </div>
            </figure>
          )}
        </div>

        {/* Kinetic 2025 Institutional Cohorts Ribbon */}
        <div
          ref={tickerRef}
          data-loop
          className={`partner-ribbon hero-anim${tickerRunning ? " is-running" : ""}`}
          style={{ "--stagger": 4 }}
          onPointerEnter={() => setTickerInteract(true)}
          onPointerLeave={() => setTickerInteract(false)}
          onFocus={() => setTickerInteract(true)}
          onBlur={() => setTickerInteract(false)}
        >
          <div className="partner-ribbon__bar">
            <span className="partner-ribbon__label">2025 cohorts</span>
            <div className="partner-ribbon__mask">
              <ul className="partner-ribbon__track" aria-label="2025 training institutions">
                {INSTITUTIONS_2025.map((inst) => (
                  <li key={`a-${inst}`} className="partner-ribbon__item">
                    {inst}
                  </li>
                ))}
                {INSTITUTIONS_2025.map((inst) => (
                  <li
                    key={`b-${inst}`}
                    className="partner-ribbon__item"
                    aria-hidden="true"
                  >
                    {inst}
                  </li>
                ))}
              </ul>
            </div>
            <button
              type="button"
              className="partner-ribbon__toggle"
              data-loop-toggle
              onClick={() => setTickerHeld((prev) => !prev)}
            >
              {tickerHeld ? "Play" : "Pause"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Content;
