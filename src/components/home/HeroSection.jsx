import { Link } from "react-router-dom";
import { useRevealAnimation } from "../../hooks/useRevealAnimation";

// Poster frames — dark gradient so the hero looks intentional instantly
// while the video is still loading. Generated as inline SVG data URIs.
const POSTER_DESKTOP = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1' height='1'%3E%3Crect width='1' height='1' fill='%23151412'/%3E%3C/svg%3E";
const POSTER_MOBILE  = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1' height='1'%3E%3Crect width='1' height='1' fill='%23151412'/%3E%3C/svg%3E";

export default function HeroSection() {
  const containerRef = useRevealAnimation();

  return (
    <section
      ref={containerRef}
      className="relative min-h-[95vh] md:min-h-screen flex items-end md:items-center overflow-hidden bg-deep-charcoal"
    >
      {/* Background Videos — Responsive: mobile & desktop */}
      <div className="absolute inset-0 z-0">
        {/*
          Desktop Video — hidden on mobile via CSS.
          preload="none" prevents download on mobile.
          poster shows the dark bg instantly so hero is never blank.
        */}
        <video
          src="/saloon_background_desktop.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          poster={POSTER_DESKTOP}
          className="hidden md:block absolute inset-0 w-full h-full object-cover object-center"
        />
        {/*
          Mobile Video — hidden on desktop via CSS.
          preload="none" prevents download on desktop.
        */}
        <video
          src="/saloon_background_mobile.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          poster={POSTER_MOBILE}
          className="block md:hidden absolute inset-0 w-full h-full object-cover object-[center_20%]"
        />

        {/* Mobile gradient overlay */}
        <div className="md:hidden absolute inset-0 bg-gradient-to-t from-deep-charcoal/95 via-deep-charcoal/60 to-deep-charcoal/20" />
        {/* Desktop gradient overlay */}
        <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-warm-ivory/98 via-warm-ivory/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-margin-mobile md:px-margin-desktop relative z-10 grid grid-cols-12 gap-gutter pt-24 pb-16 md:py-0 md:min-h-screen md:items-center">
        <div className="col-span-12 md:col-span-7 flex flex-col justify-end md:justify-center">

          <p className="font-label-caps text-label-caps uppercase tracking-[0.25em] text-champagne-gold mb-4 md:mb-6 reveal-up">
            ANJUM'S SALON &amp; STUDIO
          </p>

          {/* Animated headline */}
          <h1 className="font-display-lg text-[38px] sm:text-[52px] md:text-display-lg text-warm-ivory md:text-primary leading-[1.05] md:leading-[0.9] mb-5 md:mb-8 tracking-tight">
            <span className="char-word block">
              {"BEAUTY,".split("").map((char, i) => (
                <span key={i} className="char" style={{ animationDelay: `${0.1 + i * 0.1}s` }}>
                  {char}
                </span>
              ))}
            </span>
            <span className="char-word block">
              {"REFINED.".split("").map((char, i) => (
                <span key={i} className="char" style={{ animationDelay: `${0.8 + i * 0.1}s` }}>
                  {char}
                </span>
              ))}
            </span>
          </h1>

          <p
            className="font-body-md md:font-body-lg text-body-md md:text-body-lg text-warm-ivory/90 md:text-on-surface-variant max-w-md mb-8 md:mb-12 reveal-up leading-relaxed"
            style={{ transitionDelay: "100ms" }}
          >
            An editorial approach to personal aesthetics. Where quiet luxury meets meticulous
            craftsmanship in the heart of Kolkata.
          </p>

          <div
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-8 reveal-up"
            style={{ transitionDelay: "200ms" }}
          >
            <Link
              to="/book-appointment"
              className="bg-champagne-gold md:bg-deep-charcoal text-deep-charcoal md:text-warm-ivory text-center px-8 sm:px-10 py-4 sm:py-5 font-button text-button uppercase tracking-widest hover:bg-warm-ivory md:hover:bg-champagne-gold transition-all duration-300 shadow-md rounded-sm active:scale-[0.98]"
            >
              BOOK APPOINTMENT
            </Link>
            <Link
              to="/services"
              className="font-button text-button text-center uppercase tracking-widest text-warm-ivory md:text-primary border-b border-warm-ivory/60 md:border-primary pb-1 hover:text-champagne-gold hover:border-champagne-gold transition-all duration-300 py-2 sm:py-0"
            >
              EXPLORE SERVICES
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
