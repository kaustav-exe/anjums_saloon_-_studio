import { useRevealAnimation } from "../../hooks/useRevealAnimation";

export default function HeritageSection() {
  const containerRef = useRevealAnimation();

  return (
    <section
      ref={containerRef}
      className="py-16 md:py-section-hero bg-warm-ivory overflow-hidden relative z-10"
    >
      <div className="container mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="grid grid-cols-12 gap-gutter items-center">
          {/* Text column */}
          <div className="col-span-12 md:col-span-5 mb-8 md:mb-0 reveal-up">
            <p className="font-label-caps text-label-caps uppercase tracking-[0.2em] text-champagne-gold mb-4 md:mb-6">
              OUR LEGACY
            </p>
            <h2 className="font-headline-lg text-3xl sm:text-headline-lg-mobile md:text-headline-lg text-primary mb-6 md:mb-8">
              THE HERITAGE
            </h2>
            <div className="space-y-6 font-body-md md:font-body-lg text-body-md md:text-body-lg text-on-surface-variant">
              <p>
                Founded on the principles of meticulous craftsmanship and quiet luxury,
                Anjum's Salon &amp; Studio has evolved into Kolkata's premier destination
                for editorial aesthetics.
              </p>
            </div>
          </div>

          {/* Video column — replaces the static image */}
          <div
            className="col-span-12 md:col-span-7 reveal-up"
            style={{ transitionDelay: "150ms" }}
          >
            <div className="relative aspect-[4/5] sm:aspect-[16/10] md:aspect-video bg-surface-container overflow-hidden z-0 rounded-sm shadow-md">
              <video
                src="/heritage.mp4"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                className="w-full h-full object-cover heritage-img"
              />
              {/* Overlay card — preserved exactly from original */}
              <div className="absolute inset-0 flex items-center justify-center p-4">
                <div className="p-6 sm:p-8 bg-warm-ivory/95 border border-champagne-gold/30 max-w-xs text-center shadow-xl backdrop-blur-sm">
                  <p className="font-label-caps text-label-caps uppercase tracking-widest text-primary font-semibold">
                    EST. 2014
                  </p>
                  <div className="h-px w-12 bg-champagne-gold mx-auto my-3" />
                  <p className="font-body-md text-body-md italic text-primary">
                    A decade of redefining the art of personal aesthetics.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
