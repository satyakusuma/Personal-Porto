import { useEffect } from "react";

/**
 * Observes all elements with [data-reveal] and marks them visible once they enter
 * the viewport. Content remains visible by default if scripting is disabled or
 * prefers-reduced-motion is enabled.
 */
export function useScrollReveal() {
  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      root.classList.remove("js-reveal");
      return undefined;
    }

    root.classList.add("js-reveal");
    const targets = Array.from(document.querySelectorAll("[data-reveal]"));
    if (!targets.length) return undefined;

    const revealEl = (el) => {
      el.classList.add("is-visible");
    };

    if (typeof IntersectionObserver === "undefined") {
      targets.forEach(revealEl);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealEl(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.06 },
    );

    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        revealEl(el);
      } else {
        observer.observe(el);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, []);
}

/**
 * Updates --mx and --my CSS custom properties on interactive cards for a subtle
 * cursor-following specular highlight.
 */
export function handleSpotlightMove(event) {
  const el = event.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  el.style.setProperty("--my", `${event.clientY - rect.top}px`);
}
