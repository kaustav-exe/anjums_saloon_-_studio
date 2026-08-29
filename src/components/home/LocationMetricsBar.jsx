import { Link } from "react-router-dom";
import { useRevealAnimation } from "../../hooks/useRevealAnimation";
import { salonConfig } from "../../data/salonConfig";

export default function LocationMetricsBar() {
  const ref = useRevealAnimation();

  return (
    <>
      {/* Booking CTA */}
      <section className="py-16 md:py-section-hero bg-surface text-center overflow-hidden relative z-10">
        <div ref={ref} className="container mx-auto px-margin-mobile md:px-margin-desktop reveal-up">
          <h2 className="font-headline-lg text-2xl sm:text-headline-lg-mobile md:text-headline-lg text-primary mb-4 md:mb-8">
            READY FOR YOUR REVELATION?
          </h2>
          <p className="font-body-md md:font-body-lg text-body-md md:text-body-lg text-on-surface-variant mb-8 md:mb-12 max-w-2xl mx-auto">
            Step into tranquility and let our artists curate your personal aesthetic.
          </p>
          <Link
            to="/book-appointment"
            className="inline-block bg-deep-charcoal text-warm-ivory px-8 sm:px-12 py-4 sm:py-5 font-button text-button uppercase tracking-widest hover:bg-champagne-gold transition-colors duration-300 shadow-md rounded-sm"
          >
            BOOK YOUR APPOINTMENT
          </Link>
        </div>
      </section>

      {/* Metrics Bar */}
      <section className="border-y border-outline-variant py-6 sm:py-8 bg-warm-ivory relative z-10">
        <div className="container mx-auto px-margin-mobile md:px-margin-desktop flex flex-wrap justify-around sm:justify-between items-center gap-4 sm:gap-8 font-label-caps text-xs sm:text-label-caps uppercase tracking-[0.15em] sm:tracking-[0.2em] text-on-surface-variant">
          <div className="flex items-center space-x-2 sm:space-x-3">
            <span
              className="material-symbols-outlined text-champagne-gold text-base sm:text-xl"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              star
            </span>
            <span className="text-primary font-medium">{salonConfig.metrics.googleRating}/5</span>
            <span className="hidden sm:inline text-outline mx-1">|</span>
            <span className="hidden sm:inline">Google Reviews</span>
          </div>
          <div className="flex items-center space-x-2 sm:space-x-3">
            <span className="material-symbols-outlined text-base sm:text-xl">group</span>
            <span>{salonConfig.metrics.reviewCount} REVIEWS</span>
          </div>
          <div className="flex items-center space-x-2 sm:space-x-3">
            <span className="material-symbols-outlined text-base sm:text-xl">storefront</span>
            <span>{salonConfig.address.street.toUpperCase()}</span>
          </div>
          <div className="flex items-center space-x-2 sm:space-x-3">
            <Link
              to="/contact"
              className="border-b border-on-surface-variant pb-1 hover:text-champagne-gold hover:border-champagne-gold transition-colors duration-300"
            >
              GET DIRECTIONS
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
