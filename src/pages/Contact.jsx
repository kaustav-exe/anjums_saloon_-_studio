import { useRevealAnimation } from "../hooks/useRevealAnimation";
import ContactForm from "../components/contact/ContactForm";
import { salonConfig } from "../data/salonConfig";
import { socialLinks } from "../data/socialConfig";

export default function Contact() {
  const containerRef = useRevealAnimation();

  return (
    <main ref={containerRef} className="bg-warm-ivory overflow-hidden">
      {/* Page Hero */}
      <section className="pt-32 pb-12 md:pt-section-hero md:pb-16 px-margin-mobile md:px-margin-desktop reveal-up">
        <span className="font-label-caps text-label-caps uppercase text-champagne-gold tracking-widest block mb-4 md:mb-8">
          Get In Touch
        </span>
        <h1 className="font-display-lg text-[42px] sm:text-[56px] md:text-display-lg leading-none text-primary mb-6 md:mb-12">
          CONTACT.
        </h1>
        <p className="font-body-md md:font-body-lg text-body-md md:text-body-lg text-on-surface-variant max-w-2xl">
          We'd love to hear from you. Reach out for enquiries, collaborations, or
          simply to say hello.
        </p>
      </section>

      {/* Contact Content */}
      <section className="pb-16 md:pb-section-normal px-margin-mobile md:px-margin-desktop">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
          {/* Info Column */}
          <div className="col-span-1 md:col-span-4 space-y-8 md:space-y-16 reveal-up">
            <div>
              <p className="font-label-caps text-label-caps uppercase tracking-widest text-champagne-gold mb-3 md:mb-4">
                VISIT US
              </p>
              <p className="font-body-lg text-body-lg text-primary">
                {salonConfig.address.street}
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                {salonConfig.address.city}, India
              </p>
            </div>

            <div>
              <p className="font-label-caps text-label-caps uppercase tracking-widest text-champagne-gold mb-3 md:mb-4">
                HOURS
              </p>
              <div className="space-y-2 md:space-y-3">
                {salonConfig.hours.map((h) => (
                  <div key={h.days} className="flex flex-col">
                    <span className="font-body-md text-body-md text-primary font-medium">{h.days}</span>
                    <span className="font-body-md text-body-md text-on-surface-variant">{h.time}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="font-label-caps text-label-caps uppercase tracking-widest text-champagne-gold mb-3 md:mb-4">
                CONTACT
              </p>
              <a
                href={`tel:${salonConfig.phone}`}
                className="block font-body-lg text-body-lg text-primary hover:text-champagne-gold transition-colors duration-300"
              >
                {salonConfig.phone}
              </a>
              <a
                href={`mailto:${salonConfig.email}`}
                className="block font-body-lg text-body-lg text-on-surface-variant hover:text-champagne-gold transition-colors duration-300 mt-1"
              >
                {salonConfig.email}
              </a>
            </div>

            <div>
              <p className="font-label-caps text-label-caps uppercase tracking-widest text-champagne-gold mb-3 md:mb-4">
                SOCIAL
              </p>
              <div className="flex flex-col space-y-2">
                {socialLinks.map((s) => (
                  <a
                    key={s.label}
                    href={s.url}
                    target={s.url !== "#" ? "_blank" : undefined}
                    rel={s.url !== "#" ? "noopener noreferrer" : undefined}
                    className="font-body-md text-body-md text-on-surface-variant hover:text-champagne-gold hover:underline underline-offset-4 decoration-champagne-gold transition-all duration-300"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div
            className="col-span-1 md:col-span-7 md:col-start-6 reveal-up mt-6 md:mt-0"
            style={{ transitionDelay: "0.2s" }}
          >
            <p className="font-label-caps text-label-caps uppercase tracking-widest text-on-surface-variant mb-6 md:mb-12">
              SEND A MESSAGE
            </p>
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      {salonConfig.mapEmbedUrl ? (
        <section className="h-96 w-full">
          <iframe
            src={salonConfig.mapEmbedUrl}
            className="w-full h-full border-0"
            title="Anjum's Salon & Studio on Google Maps"
            loading="lazy"
          />
        </section>
      ) : (
        <section className="h-48 bg-surface-container-high flex items-center justify-center border-t border-outline-variant">
          <p className="font-label-caps text-label-caps uppercase tracking-widest text-on-surface-variant">
            {salonConfig.address.display}
          </p>
        </section>
      )}
    </main>
  );
}
