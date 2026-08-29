import { Link } from "react-router-dom";
import BookingForm from "../components/booking/BookingForm";

const BOOKING_IMG = "https://images.unsplash.com/photo-1600948836101-f9ffda59d250?q=80&w=2000&auto=format&fit=crop";

export default function BookAppointment() {
  return (
    <main className="min-h-screen flex flex-col md:flex-row bg-deep-charcoal">
      {/* Left Hero Panel */}
      <section className="w-full md:w-5/12 bg-deep-charcoal pt-12 pb-8 md:pt-section-hero md:pb-section-small px-margin-mobile md:px-12 md:sticky md:top-0 md:h-screen flex flex-col justify-between overflow-hidden relative border-b md:border-b-0 border-surface-tint/20">
        <div className="relative z-10">
          <Link
            to="/"
            className="font-label-caps text-label-caps text-champagne-gold uppercase tracking-widest inline-block mb-6 md:mb-12 hover:text-warm-ivory transition-colors duration-300"
            aria-label="Back to home"
          >
            ← ANJUM'S
          </Link>
          <span className="font-label-caps text-label-caps text-secondary-fixed-dim uppercase tracking-widest block mb-4 md:mb-6">
            Begin Your Experience
          </span>
          <h1 className="font-headline-lg text-3xl sm:text-[44px] md:text-[48px] leading-tight text-warm-ivory mb-4 md:mb-8">
            BOOK AN<br />APPOINTMENT.
          </h1>
          <p className="font-body-md md:font-body-lg text-body-md md:text-body-lg text-secondary-fixed-dim max-w-xs">
            A dedicated concierge experience. Reserve your transformation at Anjum's.
          </p>
        </div>

        {/* Hero image */}
        <div className="absolute inset-0 z-0">
          <img
            src={BOOKING_IMG}
            alt="Luxury salon atmosphere"
            className="w-full h-full object-cover opacity-20 grayscale"
            loading="eager"
            fetchPriority="high"
          />
        </div>

        {/* Bottom info */}
        <div className="relative z-10 mt-8 md:mt-auto">
          <div className="border-t border-surface-tint/30 pt-6 md:pt-8 grid grid-cols-2 gap-6 md:gap-8">
            <div>
              <p className="font-label-caps text-label-caps text-secondary-fixed-dim uppercase tracking-widest mb-2">
                HOURS
              </p>
              <p className="font-body-md text-body-md text-warm-ivory/80">
                Tue – Sun<br />10:00 AM – 7:00 PM
              </p>
            </div>
            <div>
              <p className="font-label-caps text-label-caps text-secondary-fixed-dim uppercase tracking-widest mb-2">
                LOCATION
              </p>
              <p className="font-body-md text-body-md text-warm-ivory/80">
                Sodepur,<br />Kolkata
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Right Booking Form Panel */}
      <section className="w-full md:w-7/12 bg-deep-charcoal/95 py-12 md:pt-section-hero md:pb-section-normal px-margin-mobile md:px-16 min-h-screen flex flex-col justify-center border-l border-surface-tint/20">
        <BookingForm />
      </section>
    </main>
  );
}
