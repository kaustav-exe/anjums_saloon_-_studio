import { useEffect } from "react";

/**
 * useParallax — applies a translateY parallax effect to elements
 * with the class 'parallax-image' and a data-speed attribute.
 * Mirrors the Stitch scroll handler.
 */
export function useParallax() {
  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.pageYOffset;
      document.querySelectorAll(".parallax-image").forEach((img) => {
        const speed = parseFloat(img.getAttribute("data-speed")) || 0.1;
        const rect = img.parentElement?.getBoundingClientRect();
        if (rect) {
          const offset = (rect.top - window.innerHeight / 2) * speed;
          img.style.transform = `translateY(${offset}px)`;
        }
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
}
