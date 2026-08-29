import { useEffect, useRef } from "react";

/**
 * useRevealAnimation — mirrors the Stitch IntersectionObserver pattern.
 * Adds 'is-visible' class to elements when they enter the viewport.
 * Works with .reveal-up CSS class defined in index.css.
 *
 * OPTIMIZED: threshold=0.08, rootMargin="0px 0px -5% 0px"
 * Cards reveal almost immediately (within ~100–200ms of entering viewport).
 */
export function useRevealAnimation(options = {}) {
  const containerRef = useRef(null);

  useEffect(() => {
    const {
      threshold = 0.08,
      rootMargin = "0px 0px -5% 0px",
    } = options;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            // Keep observing heritage-img for the scale/opacity animation
            if (!entry.target.querySelector(".heritage-img")) {
              observer.unobserve(entry.target);
            }
          }
        });
      },
      { threshold, rootMargin }
    );

    const container = containerRef.current || document;
    const elements = container.querySelectorAll
      ? container.querySelectorAll(".reveal-up")
      : document.querySelectorAll(".reveal-up");

    elements.forEach((el) => observer.observe(el));

    // Trigger immediately for elements already in viewport (no delay)
    elements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight) {
        el.classList.add("is-visible");
      }
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return containerRef;
}

/**
 * Simple hook to observe a single ref element.
 */
export function useRevealRef(options = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      },
      { threshold: options.threshold || 0.08, rootMargin: "0px 0px -5% 0px" }
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return ref;
}
