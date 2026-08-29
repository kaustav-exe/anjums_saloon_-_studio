import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useRevealAnimation } from "../hooks/useRevealAnimation";
import { useParallax } from "../hooks/useParallax";
import { curatedShowcaseServices } from "../data/servicesData";

export default function Services() {
  useParallax();
  const containerRef = useRevealAnimation();
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState("all");

  const filterCategories = [
    { id: "all", label: "ALL SERVICES" },
    { id: "hair", label: "HAIR ARCHITECTURE" },
    { id: "facial", label: "SKIN & FACIAL" },
    { id: "body", label: "BODY & RITUALS" },
    { id: "bridal", label: "BRIDAL COUTURE" },
  ];

  const filteredServices =
    activeFilter === "all"
      ? curatedShowcaseServices
      : curatedShowcaseServices.filter((s) => s.id === activeFilter || s.slug === activeFilter);

  return (
    <main ref={containerRef} className="bg-warm-ivory min-h-screen">
      {/* Page Hero Section */}
      <section className="pt-32 pb-12 md:pt-section-hero md:pb-16 px-margin-mobile md:px-margin-desktop relative overflow-hidden bg-warm-ivory border-b border-outline-variant/30">
        <div className="w-full md:w-8/12 reveal-up">
          <span className="font-label-caps text-label-caps uppercase text-champagne-gold tracking-[0.25em] block mb-4 md:mb-6">
            OUR EXPERTISE
          </span>
          <h1 className="font-display-lg text-[42px] sm:text-[56px] md:text-display-lg leading-none text-primary mb-6 md:mb-8">
            SERVICES MENU.
          </h1>
          <p className="font-body-md md:font-body-lg text-body-md md:text-body-lg text-on-surface-variant max-w-2xl font-light">
            Each service is a carefully crafted ritual, designed to honor the unique relationship between luxury artistry and personal expression.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="mt-10 md:mt-14 flex flex-wrap items-center gap-3 sm:gap-4 reveal-up">
          {filterCategories.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`font-label-caps text-xs uppercase tracking-widest px-5 py-2.5 rounded-full transition-all duration-300 ${
                activeFilter === filter.id
                  ? "bg-deep-charcoal text-warm-ivory shadow-md"
                  : "bg-surface-container-low/60 text-on-surface-variant hover:bg-champagne-gold/20 hover:text-primary"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </section>

      {/* Interactive Luxury Service Showcase Section */}
      <section className="py-16 md:py-24 px-margin-mobile md:px-margin-desktop">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {filteredServices.map((card, index) => (
            <div
              key={card.id}
              onClick={() => navigate(`/services/${card.slug}`)}
              className="group relative h-[520px] sm:h-[580px] md:h-[620px] rounded-sm overflow-hidden shadow-xl flex flex-col justify-between p-8 md:p-10 reveal-up border border-warm-ivory/10 cursor-pointer transition-all duration-500 hover:shadow-2xl"
              style={{ transitionDelay: `${120 * (index + 1)}ms` }}
            >
              {/* Full-bleed background video */}
              <video
                src={card.video}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105 z-0"
              />

              {/* Tonal gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-deep-charcoal/95 via-deep-charcoal/40 to-deep-charcoal/30 group-hover:from-deep-charcoal group-hover:via-deep-charcoal/50 transition-colors duration-500 z-10" />

              {/* Top Bar / Category Tag & Arrow Cue */}
              <div className="relative z-20 flex justify-between items-center">
                <span className="font-label-caps text-xs uppercase tracking-[0.2em] text-champagne-gold bg-deep-charcoal/60 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-champagne-gold/30">
                  {card.category}
                </span>

                <div className="w-9 h-9 rounded-full bg-warm-ivory/15 backdrop-blur-sm border border-warm-ivory/40 flex items-center justify-center text-warm-ivory group-hover:bg-champagne-gold group-hover:border-champagne-gold group-hover:text-white transition-all duration-300 group-hover:scale-110">
                  <span className="material-symbols-outlined text-sm transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    north_east
                  </span>
                </div>
              </div>

              {/* Middle Area / Title & Subtitle */}
              <div className="relative z-20 flex-1 flex flex-col justify-end my-4">
                <div className="transform transition-transform duration-500 group-hover:-translate-y-1">
                  <h2 className="font-display-lg text-3xl sm:text-4xl lg:text-[44px] text-warm-ivory font-light tracking-wide leading-tight drop-shadow-md mb-2">
                    {card.name}
                  </h2>
                  <p className="font-body-md text-sm text-warm-ivory/70 line-clamp-2 transition-opacity duration-500 group-hover:text-warm-ivory/90 font-light">
                    {card.tagline}
                  </p>
                </div>
              </div>

              {/* Bottom Area / Price & BOOK NOW Button */}
              <div className="relative z-20 pt-4 border-t border-warm-ivory/15 flex justify-between items-center gap-2">
                <span className="font-body-md text-sm text-champagne-gold font-medium">
                  {card.price}
                </span>

                <Link
                  to={`/services/${card.slug}`}
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1.5 bg-warm-ivory text-deep-charcoal font-button text-xs uppercase tracking-widest px-6 py-3 rounded-full hover:bg-champagne-gold hover:text-white transition-all duration-300 shadow-md group-hover:scale-105 active:scale-95"
                >
                  <span>BOOK NOW</span>
                  <span className="material-symbols-outlined text-xs">arrow_forward</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Book CTA Banner */}
      <section className="py-16 md:py-24 bg-deep-charcoal text-center text-warm-ivory">
        <div className="px-margin-mobile md:px-margin-desktop max-w-3xl mx-auto">
          <span className="font-label-caps text-xs uppercase tracking-[0.25em] text-champagne-gold block mb-3">
            BESPOKE CONCIERGE CARE
          </span>
          <h2 className="font-headline-lg text-2xl sm:text-4xl text-warm-ivory mb-6">
            READY TO RESERVE YOUR EXPERIENCE?
          </h2>
          <p className="font-body-md text-secondary-fixed-dim mb-8 font-light">
            Our master artists are ready to curate your transformation. Select your preferred date and service below.
          </p>
          <Link
            to="/book-appointment"
            className="inline-block bg-champagne-gold text-deep-charcoal font-semibold px-10 py-4 font-button text-xs uppercase tracking-widest hover:bg-white hover:text-primary transition-all duration-300 shadow-lg rounded-sm"
          >
            BOOK YOUR APPOINTMENT NOW
          </Link>
        </div>
      </section>
    </main>
  );
}
