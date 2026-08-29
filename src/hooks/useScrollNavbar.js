import { useState, useEffect } from "react";

/**
 * useScrollNavbar — tracks scroll position for navbar background transition.
 * Returns true when scrolled past threshold.
 */
export function useScrollNavbar(threshold = 50) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > threshold);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [threshold]);

  return scrolled;
}
