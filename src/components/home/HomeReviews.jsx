import { useRevealAnimation } from "../../hooks/useRevealAnimation";
import { reviewsData } from "../../data/reviewsData";

export default function HomeReviews() {
  const containerRef = useRevealAnimation();
  const featured = reviewsData.filter((r) => r.featured).slice(0, 3);

  return (
    <section
      ref={containerRef}
      className="py-16 md:py-24 bg-warm-ivory border-y border-outline-variant overflow-hidden relative z-10"
    >
      <div className="container mx-auto px-margin-mobile md:px-margin-desktop text-center">
        <p className="font-label-caps text-label-caps uppercase tracking-[0.2em] text-champagne-gold mb-3 md:mb-6 reveal-up">
          CLIENT LOVE
        </p>
        <h2 className="font-headline-lg text-3xl sm:text-headline-lg-mobile md:text-headline-lg text-primary mb-10 md:mb-16 reveal-up">
          REVIEWS
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {featured.map((review, i) => (
            <div
              key={review.id}
              className="p-6 sm:p-8 border border-outline-variant/40 bg-surface-container-low/30 rounded-sm hover:border-champagne-gold/50 transition-all duration-300 shadow-sm reveal-up flex flex-col justify-between"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div>
                <div className="flex justify-center mb-4 text-champagne-gold">
                  {[...Array(5)].map((_, si) => (
                    <span
                      key={si}
                      className="material-symbols-outlined text-lg sm:text-xl"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      star
                    </span>
                  ))}
                </div>
                <p className="font-body-md text-sm sm:text-base text-on-surface-variant italic mb-6">
                  "{review.text}"
                </p>
              </div>
              <p className="font-label-caps text-label-caps uppercase tracking-widest text-primary font-semibold">
                — {review.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
