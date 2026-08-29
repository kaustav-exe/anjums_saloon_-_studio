import { useRevealAnimation } from "../../hooks/useRevealAnimation";

export default function PhilosophySection() {
  const containerRef = useRevealAnimation();

  return (
    <section
      ref={containerRef}
      className="py-24 bg-surface overflow-hidden relative z-10"
    >
      <div className="container mx-auto px-margin-mobile md:px-margin-desktop text-center max-w-4xl">
        <p className="font-label-caps text-label-caps uppercase tracking-[0.2em] text-champagne-gold mb-6 reveal-up">
          OUR ETHOS
        </p>
        <h2
          className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary mb-8 reveal-up"
          style={{ transitionDelay: "100ms" }}
        >
          THE PHILOSOPHY
        </h2>
        <p
          className="font-body-lg text-body-lg text-on-surface-variant md:text-2xl leading-relaxed reveal-up"
          style={{ transitionDelay: "200ms" }}
        >
          "We believe that true beauty is not about transformation, but about revelation.
          It is the subtle art of enhancing what is already uniquely yours, grounded in
          an atmosphere of absolute tranquility."
        </p>
      </div>
    </section>
  );
}
