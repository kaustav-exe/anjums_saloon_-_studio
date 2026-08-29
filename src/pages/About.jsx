import { Link } from "react-router-dom";
import { useRevealAnimation } from "../hooks/useRevealAnimation";
import { useParallax } from "../hooks/useParallax";

const HERO_IMG = "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?q=80&w=2000&auto=format&fit=crop";
const APPROACH_IMG = "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?q=80&w=2000&auto=format&fit=crop";
const SPACE_IMG_1 = "https://images.unsplash.com/photo-1600948836101-f9ffda59d250?q=80&w=2000&auto=format&fit=crop";
const SPACE_IMG_2 = "https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=2000&auto=format&fit=crop";

export default function About() {
  useParallax();
  const containerRef = useRevealAnimation();

  return (
    <main ref={containerRef}>
      {/* Hero */}
      <section className="min-h-[85vh] md:min-h-screen flex flex-col justify-end pt-32 pb-16 md:pt-section-hero md:pb-section-normal px-margin-mobile md:px-margin-desktop relative overflow-hidden bg-warm-ivory">
        <div className="w-full md:w-8/12 z-10">
          <div className="reveal-up" style={{ transitionDelay: "0.1s" }}>
            <span className="font-label-caps text-label-caps uppercase text-champagne-gold tracking-widest block mb-4 md:mb-8">
              About Us
            </span>
            <h1 className="font-display-lg text-[42px] sm:text-[56px] md:text-display-lg leading-[1.0] md:leading-none text-primary mb-6 md:mb-12">
              OUR PHILOSOPHY.
            </h1>
          </div>
          <div className="reveal-up" style={{ transitionDelay: "0.3s" }}>
            <p className="font-body-md md:font-body-lg text-body-md md:text-body-lg text-on-surface-variant max-w-2xl">
              We believe that beauty is an act of quiet confidence. It is not about reinvention,
              but revelation. At Anjum's, we have cultivated a space where exceptional artistry
              meets deliberate slowness, allowing you to simply be.
            </p>
          </div>
        </div>
        {/* Background image */}
        <div className="absolute top-0 right-0 w-full md:w-1/2 h-[450px] md:h-screen -z-10 opacity-30 md:opacity-90 parallax-container">
          <img
            src={HERO_IMG}
            alt="Editorial close-up portrait in warm natural light"
            className="w-full h-[120%] object-cover -mt-[10%] parallax-image animate-pan"
            data-speed="0.15"
            loading="eager"
            fetchPriority="high"
          />
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-16 md:py-section-normal px-margin-mobile md:px-margin-desktop bg-white overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-center">
          <div className="md:col-span-5 md:col-start-2 order-2 md:order-1 mt-8 md:mt-0">
            <div className="reveal-up">
              <span className="font-label-caps text-label-caps uppercase text-champagne-gold tracking-widest block mb-4 md:mb-8">
                Methodology
              </span>
              <h2 className="font-headline-lg text-3xl sm:text-headline-lg-mobile md:text-headline-lg mb-6 md:mb-8 text-primary">
                OUR APPROACH
              </h2>
            </div>
            <div className="reveal-up" style={{ transitionDelay: "0.2s" }}>
              <p className="font-body-md md:font-body-lg text-body-md md:text-body-lg text-on-surface-variant mb-6">
                Every appointment begins with a dialogue. We listen to the architecture of your
                hair, the undertones of your skin, and the rhythm of your lifestyle.
              </p>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Our techniques are rooted in classic training but executed with a modern, editorial
                edge. We prioritize long-term health over immediate trends, utilizing formulations
                that protect and nourish. It is a meticulous, unhurried process designed to yield
                results that feel effortlessly yours.
              </p>
            </div>
          </div>
          <div
            className="md:col-span-5 md:col-start-8 order-1 md:order-2 relative group reveal-up parallax-container h-[400px] md:h-[600px] w-full"
            style={{ transitionDelay: "0.4s" }}
          >
            <img
              src={APPROACH_IMG}
              alt="Hairstylist mixing premium hair color"
              className="w-full h-[120%] object-cover -mt-[10%] parallax-image"
              data-speed="0.1"
              loading="lazy"
            />
            <div className="absolute -bottom-6 -left-4 md:-left-16 w-28 h-28 sm:w-36 sm:h-36 md:w-48 md:h-48 bg-deep-charcoal flex items-center justify-center p-4 md:p-6 transform hover:-translate-y-2 hover:scale-105 hover:bg-champagne-gold transition-all duration-500 ease-out z-10 cursor-default shadow-xl">
              <span className="font-headline-md text-base sm:text-headline-md text-warm-ivory text-center leading-tight">
                Precision &amp; Care
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* The Space */}
      <section className="py-16 md:py-section-hero bg-deep-charcoal text-warm-ivory relative overflow-hidden">
        <div className="px-margin-mobile md:px-margin-desktop grid grid-cols-1 md:grid-cols-12 gap-gutter">
          <div className="md:col-span-8 relative z-10 reveal-up">
            <h2 className="font-display-lg text-[42px] sm:text-display-lg-mobile md:text-display-lg leading-none mb-6 md:mb-12">
              THE SPACE
            </h2>
          </div>
          <div
            className="md:col-span-4 md:col-start-9 md:pt-32 relative z-10 reveal-up"
            style={{ transitionDelay: "0.2s" }}
          >
            <p className="font-body-md md:font-body-lg text-body-md md:text-body-lg text-secondary-fixed-dim">
              Designed as a sanctuary from the noise of the city. We eschewed the typical bustling
              salon environment in favor of an intimate, art-directed studio.
            </p>
          </div>
        </div>
        <div className="mt-12 md:mt-24 px-margin-mobile md:px-margin-desktop grid grid-cols-1 md:grid-cols-12 gap-gutter relative z-10">
          <div className="md:col-span-7 reveal-up parallax-container h-[400px] md:h-[716px]" style={{ transitionDelay: "0.1s" }}>
            <img
              src={SPACE_IMG_1}
              alt="High-end minimalist salon interior"
              className="w-full h-[120%] object-cover -mt-[10%] parallax-image animate-pan"
              data-speed="0.15"
              loading="lazy"
            />
          </div>
          <div
            className="md:col-span-4 md:col-start-9 mt-8 md:mt-auto reveal-up"
            style={{ transitionDelay: "0.3s" }}
          >
            <div className="parallax-container h-[300px] md:h-[400px] w-full mb-6 md:mb-8">
              <img
                src={SPACE_IMG_2}
                alt="Luxury hair care bottles on stone shelf"
                className="w-full h-[120%] object-cover -mt-[10%] parallax-image"
                data-speed="0.1"
                loading="lazy"
              />
            </div>
            <span className="font-label-caps text-label-caps uppercase tracking-widest text-champagne-gold">
              Curated Atmosphere
            </span>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-section-normal px-margin-mobile md:px-margin-desktop bg-warm-ivory text-center flex flex-col items-center justify-center min-h-[350px]">
        <div className="reveal-up">
          <h2 className="font-headline-lg text-2xl sm:text-headline-lg-mobile md:text-headline-lg mb-8 md:mb-12 max-w-3xl text-primary mx-auto">
            Experience the art of deliberate beauty.
          </h2>
          <Link
            to="/book-appointment"
            className="font-button text-button uppercase tracking-widest text-warm-ivory bg-deep-charcoal px-8 sm:px-12 py-4 sm:py-5 hover:bg-champagne-gold transition-all duration-500 inline-block shadow-md rounded-sm"
          >
            BOOK APPOINTMENT
          </Link>
        </div>
      </section>
    </main>
  );
}
