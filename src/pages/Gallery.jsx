import { useRevealAnimation } from "../hooks/useRevealAnimation";
import GalleryGrid from "../components/gallery/GalleryGrid";

export default function Gallery() {
  const containerRef = useRevealAnimation();

  return (
    <main ref={containerRef}>
      {/* Page Hero */}
      <section className="pt-32 pb-12 md:pt-section-hero md:pb-16 px-margin-mobile md:px-margin-desktop relative overflow-hidden bg-warm-ivory">
        <div className="w-full md:w-8/12 reveal-up">
          <span className="font-label-caps text-label-caps uppercase text-champagne-gold tracking-widest block mb-4 md:mb-8">
            Our Work
          </span>
          <h1 className="font-display-lg text-[42px] sm:text-[56px] md:text-display-lg leading-none text-primary mb-6 md:mb-12">
            GALLERY.
          </h1>
          <p className="font-body-md md:font-body-lg text-body-md md:text-body-lg text-on-surface-variant max-w-2xl">
            A curated reel of precision and artistry. Every frame is a story of
            quiet transformation and elevated personal care.
          </p>
        </div>
      </section>

      <GalleryGrid />
    </main>
  );
}
