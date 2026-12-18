import { useEffect } from "react";

/**
 * Observes all elements with [data-reveal] and marks them visible once they
 * enter the viewport. Content remains visible by default if scripting is
 * disabled or prefers-reduced-motion is enabled.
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

    const revealEl = (el) => {
      el.classList.add("is-visible");
    };

    const io =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (entry.isIntersecting) {
                  revealEl(entry.target);
                  io.unobserve(entry.target);
                }
              });
            },
            { rootMargin: "0px 0px -5% 0px", threshold: 0.05 },
          )
        : null;

    const registerTargets = () => {
      const targets = document.querySelectorAll("[data-reveal]:not(.is-visible)");
      targets.forEach((el) => {
        if (!io) {
          revealEl(el);
          return;
        }
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.96) {
          revealEl(el);
        } else {
          io.observe(el);
        }
      });
    };

    registerTargets();

    const mo =
      typeof MutationObserver !== "undefined"
        ? new MutationObserver(() => registerTargets())
        : null;
    if (mo) {
      mo.observe(document.body, { childList: true, subtree: true });
    }

    return () => {
      io?.disconnect();
      mo?.disconnect();
    };
  }, []);
}
