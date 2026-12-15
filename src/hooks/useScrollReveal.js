import { useEffect } from "react";

/**
 * Observes all elements with [data-reveal] (including dynamically mounted ones)
 * and marks them visible once they enter the viewport.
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

/**
 * Updates --mx and --my CSS custom properties on interactive cards for a
 * cursor-following specular highlight.
 */
export function handleSpotlightMove(event) {
  const el = event.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  el.style.setProperty("--my", `${event.clientY - rect.top}px`);
}

/**
 * Updates --mx, --my, --rx, and --ry for subtle 3D stage perspective tilt.
 */
export function handleStageTilt(event) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const el = event.currentTarget;
  const rect = el.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  const px = x / rect.width - 0.5;
  const py = y / rect.height - 0.5;
  el.style.setProperty("--mx", `${x}px`);
  el.style.setProperty("--my", `${y}px`);
  el.style.setProperty("--rx", `${(-py * 3.2).toFixed(2)}deg`);
  el.style.setProperty("--ry", `${(px * 3.6).toFixed(2)}deg`);
}

export function handleStageLeave(event) {
  const el = event.currentTarget;
  el.style.setProperty("--rx", "0deg");
  el.style.setProperty("--ry", "0deg");
}
