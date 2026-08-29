import { useRevealAnimation } from "../../hooks/useRevealAnimation";

const BEFORE_IMG = "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=2000&auto=format&fit=crop";
const AFTER_IMG = "https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=2000&auto=format&fit=crop";

export default function TransformationsSection() {
  const containerRef = useRevealAnimation();

  return (
    <section
      ref={containerRef}
      className="py-16 md:py-section-hero bg-deep-charcoal text-warm-ivory overflow-hidden relative z-10"
    >
      <div className="container mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="text-center mb-10 md:mb-20 reveal-up">
          <p className="font-label-caps text-label-caps uppercase tracking-[0.2em] text-champagne-gold mb-4">
            BEFORE &amp; AFTER
          </p>
          <h2 className="font-headline-lg text-3xl sm:text-headline-lg-mobile md:text-headline-lg">
            TRANSFORMATIONS
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-gutter">
          <div className="group relative aspect-[4/5] bg-primary-container overflow-hidden reveal-up rounded-sm shadow-lg">
            <img
              src={BEFORE_IMG}
              alt="Before transformation"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter brightness-90"
              loading="lazy"
            />
            <div className="absolute top-6 left-6 bg-deep-charcoal/85 backdrop-blur-sm text-warm-ivory px-4 py-2 font-label-caps text-label-caps uppercase tracking-widest border border-white/10">
              BEFORE
            </div>
          </div>

          <div
            className="group relative aspect-[4/5] bg-primary-container overflow-hidden reveal-up rounded-sm shadow-lg"
            style={{ transitionDelay: "200ms" }}
          >
            <img
              src={AFTER_IMG}
              alt="After transformation"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute top-6 left-6 bg-champagne-gold text-deep-charcoal font-semibold px-4 py-2 font-label-caps text-label-caps uppercase tracking-widest shadow-md">
              AFTER
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
