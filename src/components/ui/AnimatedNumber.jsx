/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from "react";

/**
 * Animates a real numeric metric cleanly when scrolled into view.
 * Falls back immediately to the target value under prefers-reduced-motion.
 */
const AnimatedNumber = ({ value, suffix = "", duration = 800 }) => {
  const target = Number(value);
  const [display, setDisplay] = useState(target);
  const ref = useRef(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || Number.isNaN(target)) return undefined;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || typeof IntersectionObserver === "undefined") {
      setDisplay(target);
      return undefined;
    }

    let rafId = 0;

    const startAnimation = () => {
      if (animatedRef.current) return;
      animatedRef.current = true;
      const startTime = performance.now();
      const startVal = target > 1000 ? target - 25 : 0;

      const tick = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(startVal + (target - startVal) * eased);
        setDisplay(current);
        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        }
      };

      rafId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          startAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [target, duration]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
};

export default AnimatedNumber;
