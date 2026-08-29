import { useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { curatedShowcaseServices, servicesCategories } from "../data/servicesData";
import { useRevealAnimation } from "../hooks/useRevealAnimation";

export default function ServiceDetail() {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const containerRef = useRevealAnimation();

  // Find target service by slug or id, or fallback
  const service =
    curatedShowcaseServices.find(
      (s) => s.slug === serviceId || s.id === serviceId
    ) || curatedShowcaseServices[0];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [serviceId]);

  return (
    <main ref={containerRef} className="min-h-screen bg-warm-ivory pt-24 pb-20">
      {/* Hero Section */}
      <section className="relative w-full h-[60vh] min-h-[420px] max-h-[680px] overflow-hidden bg-deep-charcoal">
        <video
          src={service.video}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="absolute inset-0 w-full h-full object-cover opacity-60 scale-105 animate-pan"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-deep-charcoal via-deep-charcoal/40 to-transparent z-10" />

        <div className="container mx-auto px-margin-mobile md:px-margin-desktop h-full flex flex-col justify-between relative z-20 pt-8 pb-12">
          {/* Breadcrumb / Back button */}
          <div className="reveal-up">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 font-label-caps text-xs sm:text-label-caps uppercase tracking-widest text-champagne-gold hover:text-warm-ivory transition-colors duration-300"
            >
              <span className="material-symbols-outlined text-sm">arrow_back</span>
              <span>BACK TO SERVICES</span>
            </Link>
          </div>

          {/* Service Title & Tagline */}
          <div className="reveal-up">
            <span className="font-label-caps text-label-caps uppercase tracking-[0.25em] text-champagne-gold block mb-3">
              {service.category}
            </span>
            <h1 className="font-headline-lg text-3xl sm:text-5xl lg:text-7xl text-warm-ivory mb-4 tracking-tight">
              {service.name}
            </h1>
            <p className="font-body-md text-base sm:text-xl text-warm-ivory/80 max-w-2xl font-light">
              {service.tagline}
            </p>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="container mx-auto px-margin-mobile md:px-margin-desktop py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Detailed Information */}
          <div className="lg:col-span-8 space-y-12">
            
            {/* Overview */}
            <div className="reveal-up">
              <h2 className="font-label-caps text-label-caps uppercase tracking-[0.25em] text-champagne-gold mb-4">
                THE EXPERIENCE
              </h2>
              <p className="font-body-lg text-lg sm:text-2xl text-primary leading-relaxed font-light mb-6">
                {service.subtitle}
              </p>
              <p className="font-body-md text-base sm:text-lg text-on-surface-variant leading-relaxed">
                {service.description}
              </p>
            </div>

            {/* Service Highlights */}
            <div className="border-t border-outline-variant/40 pt-10 reveal-up">
              <h3 className="font-headline-md text-xl sm:text-2xl text-primary mb-6">
                WHAT THE SERVICE INCLUDES
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.highlights.map((highlight, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 p-4 bg-surface-container-low/40 rounded-sm border border-outline-variant/30"
                  >
                    <span className="material-symbols-outlined text-champagne-gold text-lg mt-0.5">
                      check_circle
                    </span>
                    <span className="font-body-md text-sm sm:text-base text-primary font-medium">
                      {highlight}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Step-by-Step Protocol */}
            <div className="border-t border-outline-variant/40 pt-10 reveal-up">
              <h3 className="font-headline-md text-xl sm:text-2xl text-primary mb-8">
                TREATMENT PROTOCOL
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {service.protocol.map((step) => (
                  <div
                    key={step.step}
                    className="p-6 bg-surface-container-low/20 rounded-sm border border-outline-variant/30 relative"
                  >
                    <span className="font-label-caps text-3xl font-bold text-champagne-gold/40 block mb-2">
                      {step.step}
                    </span>
                    <h4 className="font-headline-md text-lg text-primary mb-2">
                      {step.title}
                    </h4>
                    <p className="font-body-md text-sm text-on-surface-variant">
                      {step.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Related Treatments & Sub-services */}
            <div className="border-t border-outline-variant/40 pt-10 reveal-up">
              <span className="font-label-caps text-xs uppercase tracking-[0.2em] text-champagne-gold block mb-2">
                ALL TREATMENTS IN THIS CATEGORY
              </span>
              <h3 className="font-headline-md text-2xl sm:text-3xl text-primary mb-8">
                AVAILABLE TREATMENTS
              </h3>
              
              <div className="space-y-6">
                {(
                  servicesCategories.find(
                    (cat) =>
                      cat.id === service.id ||
                      cat.id === service.slug ||
                      (service.id === "facial" && cat.id === "beauty") ||
                      (service.id === "body" && cat.id === "rituals")
                  )?.items || servicesCategories[0].items
                ).map((item, idx) => (
                  <div
                    key={item.id}
                    className="p-6 sm:p-8 bg-surface-container-low/40 rounded-sm border border-outline-variant/40 hover:border-champagne-gold/60 transition-all duration-300 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 group"
                    style={{ transitionDelay: `${idx * 80}ms` }}
                  >
                    <div className="space-y-2 flex-1">
                      <div className="flex items-center gap-3">
                        <h4 className="font-headline-md text-xl sm:text-2xl text-primary group-hover:text-champagne-gold transition-colors duration-300">
                          {item.name}
                        </h4>
                        {item.featured && (
                          <span className="font-label-caps text-[10px] uppercase tracking-widest text-champagne-gold bg-champagne-gold/10 px-2.5 py-0.5 rounded-full border border-champagne-gold/30">
                            SIGNATURE
                          </span>
                        )}
                      </div>
                      <p className="font-body-md text-sm sm:text-base text-on-surface-variant max-w-xl">
                        {item.description}
                      </p>
                      <div className="flex items-center gap-4 text-xs font-label-caps text-on-surface-variant/80 pt-1">
                        <span>DURATION: {item.duration}</span>
                        <span>•</span>
                        <span className="text-champagne-gold font-semibold">{item.price}</span>
                      </div>
                    </div>

                    <Link
                      to="/book-appointment"
                      state={{ preselectedService: item.name }}
                      className="inline-flex items-center gap-2 bg-deep-charcoal text-warm-ivory px-6 py-3 font-button text-xs uppercase tracking-widest hover:bg-champagne-gold transition-all duration-300 rounded-sm shadow-md flex-shrink-0"
                    >
                      <span>BOOK NOW</span>
                      <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </Link>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Pricing, Duration & Booking CTA Card */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="p-8 bg-surface-container rounded-sm border border-outline-variant/50 shadow-xl space-y-6 reveal-up">
              <div>
                <span className="font-label-caps text-xs uppercase tracking-widest text-on-surface-variant block mb-1">
                  STARTING INVESTMENT
                </span>
                <span className="font-headline-lg text-3xl sm:text-4xl text-champagne-gold font-semibold">
                  {service.price}
                </span>
              </div>

              <div className="border-t border-outline-variant/40 pt-4 grid grid-cols-2 gap-4">
                <div>
                  <span className="font-label-caps text-xs uppercase tracking-widest text-on-surface-variant block mb-1">
                    DURATION
                  </span>
                  <span className="font-body-md text-sm font-semibold text-primary">
                    {service.duration}
                  </span>
                </div>
                <div>
                  <span className="font-label-caps text-xs uppercase tracking-widest text-on-surface-variant block mb-1">
                    LOCATION
                  </span>
                  <span className="font-body-md text-sm font-semibold text-primary">
                    Sodepur, Kolkata
                  </span>
                </div>
              </div>

              <div className="border-t border-outline-variant/40 pt-6 space-y-3">
                <Link
                  to="/book-appointment"
                  state={{ preselectedService: service.name }}
                  className="w-full inline-flex justify-center items-center gap-2 bg-deep-charcoal text-warm-ivory px-8 py-4 font-button text-xs uppercase tracking-widest hover:bg-champagne-gold transition-colors duration-300 rounded-sm shadow-md"
                >
                  <span>RESERVE THIS EXPERIENCE</span>
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </Link>

                <Link
                  to="/contact"
                  className="w-full inline-flex justify-center items-center gap-2 bg-transparent text-primary border border-primary/30 px-8 py-3 font-button text-xs uppercase tracking-widest hover:bg-primary/5 transition-colors duration-300 rounded-sm text-center"
                >
                  SPEAK WITH CONCIERGE
                </Link>
              </div>

              <p className="font-body-md text-xs text-on-surface-variant text-center italic">
                * Personalized consultations included prior to every treatment.
              </p>
            </div>
          </div>

        </div>
      </section>
    </main>
  );
}
