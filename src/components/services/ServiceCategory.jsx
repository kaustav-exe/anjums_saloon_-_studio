import { Link } from "react-router-dom";
import { useParallax } from "../../hooks/useParallax";
import { useRevealAnimation } from "../../hooks/useRevealAnimation";

export default function ServiceCategory({ category, index }) {
  useParallax();
  const containerRef = useRevealAnimation();
  const isRight = category.imageAlign === "right";

  return (
    <section
      ref={containerRef}
      className="grid grid-cols-1 md:grid-cols-12 gap-gutter relative"
    >
      {/* Image column */}
      <div
        className={`col-span-1 md:col-span-5 relative h-[380px] sm:h-[480px] md:h-[700px] mb-8 md:mb-0 img-container reveal-up ${
          isRight ? "order-1 md:col-start-1" : "order-1 md:order-2 md:col-start-8 md:-translate-y-12"
        }`}
      >
        <img
          src={category.image}
          alt={category.imageAlt}
          className="parallax-image w-full h-[120%] object-cover absolute top-[-10%] left-0 shadow-md rounded-sm"
          data-speed="0.15"
          loading="lazy"
        />
        <span
          className={`absolute font-label-caps text-label-caps py-2 px-4 shadow-md z-10 font-semibold tracking-widest ${
            isRight
              ? "bottom-4 left-4 md:bottom-[-20px] md:left-[-20px] bg-warm-ivory text-primary border border-champagne-gold/30"
              : "top-4 right-4 md:top-[-20px] md:right-[-20px] bg-deep-charcoal text-warm-ivory"
          }`}
        >
          {category.tag}
        </span>
      </div>

      {/* Content column */}
      <div
        className={`col-span-1 md:col-span-6 flex flex-col justify-center space-y-8 md:space-y-16 py-6 md:py-12 ${
          isRight ? "order-2 md:col-start-7" : "order-2 md:order-1"
        }`}
      >
        <div className="reveal-up">
          <h2 className="font-headline-lg text-2xl sm:text-headline-lg-mobile md:text-headline-lg text-primary mb-4 border-b border-outline-variant pb-6 md:pb-8">
            {category.title}
          </h2>
        </div>

        {category.items.map((item, itemIndex) => (
          <div
            key={item.id}
            className="flex flex-col md:flex-row justify-between items-start md:items-baseline border-b border-outline-variant pb-6 md:pb-8 group reveal-up"
            style={{ transitionDelay: `${(itemIndex + 1) * 100}ms` }}
          >
            <div className="w-full md:w-8/12">
              <h3 className="font-headline-md text-xl sm:text-headline-md text-primary mb-2">
                {item.name}
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant mb-4 md:mb-6">
                {item.description}
              </p>
              <div className="flex space-x-6">
                <Link
                  to="/book-appointment"
                  className="font-button text-button text-champagne-gold uppercase tracking-widest service-underline font-medium"
                >
                  BOOK NOW
                </Link>
              </div>
            </div>
            <div className="w-full md:w-auto text-left md:text-right mt-4 md:mt-0 flex flex-row md:flex-col justify-between md:justify-start items-center md:items-end pt-3 md:pt-0 border-t border-outline-variant/30 md:border-0">
              <span className="font-label-caps text-label-caps text-on-surface-variant block mb-0 md:mb-2">
                {item.duration}
              </span>
              <span className="font-body-lg text-body-lg text-primary font-semibold block">
                {item.price}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
