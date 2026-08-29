import { useEffect, useRef } from "react";

/**
 * useRevealAnimation — mirrors the Stitch IntersectionObserver pattern.
 * Adds 'is-visible' class to elements when they enter the viewport.
 * Works with .reveal-up CSS class defined in index.css.
 */
export function useRevealAnimation(options = {}) {
  const containerRef = useRef(null);

  useEffect(() => {
    const { threshold = 0.1, rootMargin = "0px" } = options;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            // Don't unobserve elements with heritage-img — they need ongoing class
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

    // Trigger immediately for elements already in viewport
    const timer = setTimeout(() => {
      elements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
          el.classList.add("is-visible");
        }
      });
    }, 100);

    return () => {
      observer.disconnect();
      clearTimeout(timer);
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
      { threshold: options.threshold || 0.1 }
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return ref;
}
