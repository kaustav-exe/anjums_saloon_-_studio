import { Link } from "react-router-dom";

/**
 * BrandLogo — Official ANJUM'S Salon & Studio brand.
 * Uses saloon_logo.png (the official 'A' icon mark: white triangle + red slash, transparent bg).
 *
 * Since the icon is white/red on transparent:
 *  - variant="dark"  (dark navbar/footer) → show icon as-is (white visible on dark)
 *  - variant="light" (light bg / scrolled navbar) → place icon on a dark pill, keep it visible
 *
 * The wordmark "ANJUM'S / salon & studio" is always shown next to the icon.
 */
export default function BrandLogo({ variant = "light", size = "md", className = "" }) {
  const isDark = variant === "dark";

  const iconSize = {
    sm: "w-8 h-8 sm:w-9 sm:h-9",
    md: "w-9 h-9 sm:w-11 sm:h-11",
    lg: "w-12 h-12 sm:w-14 sm:h-14",
  }[size] ?? "w-9 h-9 sm:w-11 sm:h-11";

  const titleSize = {
    sm: "text-base sm:text-lg",
    md: "text-lg sm:text-xl",
    lg: "text-2xl sm:text-3xl",
  }[size] ?? "text-lg sm:text-xl";

  const subtitleSize = "text-[8px] sm:text-[10px]";

  return (
    <Link
      to="/"
      className={`inline-flex items-center gap-2.5 group select-none ${className}`}
      aria-label="Anjum's Salon & Studio — Home"
    >
      {/* Icon badge — dark pill so the white icon remains visible on any background */}
      <div
        className={`${iconSize} rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-105 ${
          isDark
            ? "bg-white/10 border border-white/25" // subtle glass on dark bg
            : "bg-deep-charcoal shadow-sm" // solid dark on light bg
        }`}
      >
        <img
          src="/saloon_logo.png"
          alt=""
          aria-hidden="true"
          className="w-[65%] h-[65%] object-contain"
        />
      </div>

      {/* Wordmark */}
      <div className="flex flex-col justify-center leading-none">
        <span
          className={`font-headline-md font-bold tracking-[0.04em] leading-none transition-colors duration-300 group-hover:text-champagne-gold ${titleSize} ${
            isDark ? "text-warm-ivory" : "text-primary"
          }`}
        >
          ANJUM'S
        </span>
        <span
          className={`font-label-caps uppercase tracking-[0.32em] font-normal mt-0.5 ${subtitleSize} ${
            isDark ? "text-warm-ivory/65" : "text-on-surface-variant"
          }`}
        >
          salon &amp; studio
        </span>
      </div>
    </Link>
  );
}
