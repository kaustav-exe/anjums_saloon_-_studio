import { Link } from "react-router-dom";
import { useRevealAnimation } from "../hooks/useRevealAnimation";
import { reviewsData, overallRating } from "../data/reviewsData";

export default function Reviews() {
  const containerRef = useRevealAnimation();
  const featured = reviewsData.filter((r) => r.featured);
  const all = reviewsData;

  return (
    <main ref={containerRef} className="bg-warm-ivory overflow-hidden">
      {/* Hero */}
      <section className="pt-32 pb-12 md:pt-section-hero md:pb-24 px-margin-mobile md:px-margin-desktop reveal-up">
        <span className="font-label-caps text-label-caps uppercase text-champagne-gold tracking-widest block mb-4 md:mb-8">
          Client Stories
        </span>
        <h1 className="font-display-lg text-[42px] sm:text-[56px] md:text-display-lg leading-none text-primary mb-6 md:mb-12">
          REVIEWS.
        </h1>
        <p className="font-body-md md:font-body-lg text-body-md md:text-body-lg text-on-surface-variant max-w-2xl">
          The measure of our craft is found in the stories of the people who wear it.
        </p>
      </section>

      {/* Rating Banner */}
      <section className="py-10 md:py-12 bg-deep-charcoal text-warm-ivory text-center reveal-up">
        <p className="font-display-lg text-4xl sm:text-display-lg-mobile md:text-display-lg text-champagne-gold leading-none">
          {overallRating.score}
        </p>
        <div className="flex justify-center my-3 md:my-4 text-champagne-gold">
          {[...Array(5)].map((_, i) => (
            <span key={i} className="material-symbols-outlined text-xl sm:text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
              star
            </span>
          ))}
        </div>
        <p className="font-label-caps text-label-caps text-secondary-fixed-dim uppercase tracking-widest text-xs sm:text-sm">
          {overallRating.totalReviews} Reviews — {overallRating.platform}
        </p>
      </section>

      {/* Reviews Grid */}
      <section className="py-12 md:py-section-normal px-margin-mobile md:px-margin-desktop">
        {/* Large featured review */}
        {reviewsData
          .filter((r) => r.size === "large")
          .map((review, i) => (
            <div
              key={review.id}
              className="reveal-up border border-outline-variant rounded-sm p-6 sm:p-12 mb-6 md:mb-8 bg-surface-container-low/50 shadow-sm"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="flex gap-1 text-champagne-gold mb-4 sm:mb-6">
                {[...Array(5)].map((_, si) => (
                  <span key={si} className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                    star
                  </span>
                ))}
              </div>
              <p className="font-body-md sm:font-body-lg text-body-md sm:text-body-lg text-on-surface-variant italic mb-6 sm:mb-8 max-w-3xl">
                "{review.text}"
              </p>
              <div>
                <p className="font-label-caps text-label-caps text-primary uppercase tracking-widest font-semibold">
                  — {review.name}
                </p>
                <p className="font-label-caps text-label-caps text-on-surface-variant mt-1 text-xs">{review.date}</p>
              </div>
            </div>
          ))}

        {/* Small reviews grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mt-6 md:mt-8">
          {reviewsData
            .filter((r) => r.size === "small")
            .map((review, i) => (
              <div
                key={review.id}
                className="reveal-up border border-outline-variant rounded-sm p-6 sm:p-8 bg-surface-container-low/30 hover:border-champagne-gold/40 transition-all duration-300 shadow-sm"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="flex gap-1 text-champagne-gold mb-4">
                  {[...Array(5)].map((_, si) => (
                    <span key={si} className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>
                      star
                    </span>
                  ))}
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant italic mb-6">
                  "{review.text}"
                </p>
                <div>
                  <p className="font-label-caps text-label-caps text-primary uppercase tracking-widest font-semibold">
                    — {review.name}
                  </p>
                  <p className="font-label-caps text-label-caps text-on-surface-variant mt-1 text-xs">{review.date}</p>
                </div>
              </div>
            ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-section-normal px-margin-mobile md:px-margin-desktop text-center bg-surface border-t border-outline-variant">
        <div className="reveal-up">
          <h2 className="font-headline-lg text-2xl sm:text-headline-lg-mobile md:text-headline-lg text-primary mb-6 md:mb-8">
            READY TO BEGIN YOUR STORY?
          </h2>
          <Link
            to="/book-appointment"
            className="inline-block bg-deep-charcoal text-warm-ivory px-8 sm:px-12 py-4 sm:py-5 font-button text-button uppercase tracking-widest hover:bg-champagne-gold transition-all duration-500 rounded-sm shadow-md"
          >
            BOOK APPOINTMENT
          </Link>
        </div>
      </section>
    </main>
  );
}
