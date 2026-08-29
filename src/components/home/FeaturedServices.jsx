import { Link, useNavigate } from "react-router-dom";
import { useRevealAnimation } from "../../hooks/useRevealAnimation";
import { curatedShowcaseServices } from "../../data/servicesData";

export default function FeaturedServices() {
  const containerRef = useRevealAnimation();
  const navigate = useNavigate();

  return (
    <section
      ref={containerRef}
      className="py-16 md:py-section-normal bg-warm-ivory overflow-hidden relative z-10"
    >
      <div className="container mx-auto px-margin-mobile md:px-margin-desktop">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 md:mb-16 reveal-up">
          <div>
            <p className="font-label-caps text-label-caps uppercase tracking-[0.25em] text-champagne-gold mb-3 md:mb-4">
              OUR EXPERTISE
            </p>
            <h2 className="font-headline-lg text-3xl sm:text-headline-lg-mobile md:text-headline-lg text-primary">
              CURATED SERVICES
            </h2>
          </div>
          <Link
            to="/services"
            className="hidden md:inline-block font-button text-button uppercase tracking-widest text-primary border-b border-primary pb-1 hover:text-champagne-gold hover:border-champagne-gold transition-all duration-300"
          >
            ALL SERVICES &rarr;
          </Link>
        </div>

        {/* Video Service Cards Layout — Mobile Horizontal Scroll Carousel / Desktop 3-Column Grid */}
        <div className="flex md:grid md:grid-cols-3 gap-5 md:gap-8 lg:gap-10 overflow-x-auto md:overflow-visible snap-x snap-mandatory hide-scrollbar -mx-margin-mobile px-margin-mobile md:mx-0 md:px-0 pb-6 md:pb-0">
          {curatedShowcaseServices.slice(0, 3).map((card, index) => (
            <div
              key={card.id}
              onClick={() => navigate(`/services/${card.slug}`)}
              className="group relative h-[480px] sm:h-[540px] md:h-[600px] lg:h-[640px] w-[84vw] sm:w-[320px] md:w-auto flex-shrink-0 md:flex-shrink snap-center rounded-sm overflow-hidden shadow-xl flex flex-col justify-between p-6 sm:p-8 md:p-10 reveal-up border border-warm-ivory/10 cursor-pointer transition-all duration-500 hover:shadow-2xl"
              style={{ transitionDelay: `${150 * (index + 1)}ms` }}
            >
              {/* Full-bleed background video / high-res photo fallback */}
              <video
                src={card.video}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105 z-0"
              />

              {/* Tonal gradient overlay for contrast */}
              <div className="absolute inset-0 bg-gradient-to-t from-deep-charcoal/95 via-deep-charcoal/40 to-deep-charcoal/30 group-hover:from-deep-charcoal group-hover:via-deep-charcoal/50 transition-colors duration-500 z-10" />

              {/* Top Bar / Category Tag & Clickable Visual Cue */}
              <div className="relative z-20 flex justify-between items-center">
                <span className="font-label-caps text-[10px] sm:text-xs uppercase tracking-[0.2em] text-champagne-gold bg-deep-charcoal/60 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-champagne-gold/30">
                  {card.category}
                </span>

                {/* Click visual cue arrow */}
                <div className="w-9 h-9 rounded-full bg-warm-ivory/15 backdrop-blur-sm border border-warm-ivory/40 flex items-center justify-center text-warm-ivory group-hover:bg-champagne-gold group-hover:border-champagne-gold group-hover:text-white transition-all duration-300 group-hover:scale-110">
                  <span className="material-symbols-outlined text-sm transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    north_east
                  </span>
                </div>
              </div>

              {/* Middle Area / Title & Tagline */}
              <div className="relative z-20 flex-1 flex flex-col justify-end my-4">
                <div className="transform transition-transform duration-500 group-hover:-translate-y-1">
                  <h3 className="font-display-lg text-3xl sm:text-4xl lg:text-[44px] text-warm-ivory font-light tracking-wide leading-tight drop-shadow-md mb-2">
                    {card.name}
                  </h3>
                  <p className="font-body-md text-xs sm:text-sm text-warm-ivory/70 line-clamp-2 transition-opacity duration-500 group-hover:text-warm-ivory/90 font-light">
                    {card.tagline}
                  </p>
                </div>
              </div>

              {/* Bottom Area / Price & Small Rounded White CTA */}
              <div className="relative z-20 pt-4 border-t border-warm-ivory/15 flex justify-between items-center gap-2">
                <span className="font-body-md text-xs sm:text-sm text-champagne-gold font-medium">
                  {card.price}
                </span>

                <Link
                  to={`/services/${card.slug}`}
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1.5 bg-warm-ivory text-deep-charcoal font-button text-[10px] sm:text-xs uppercase tracking-widest px-5 py-2.5 rounded-full hover:bg-champagne-gold hover:text-white transition-all duration-300 shadow-md group-hover:scale-105 active:scale-95"
                >
                  <span>BOOK NOW</span>
                  <span className="material-symbols-outlined text-xs">arrow_forward</span>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile — More Services link */}
        <div className="mt-8 text-center md:hidden reveal-up">
          <Link
            to="/services"
            className="inline-block font-button text-button uppercase tracking-widest text-primary border-b border-primary pb-1 hover:text-champagne-gold hover:border-champagne-gold transition-all duration-300"
          >
            EXPLORE ALL SERVICES &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}
