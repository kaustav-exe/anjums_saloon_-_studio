import { useState } from "react";
import { serviceNames } from "../../data/servicesData";

const STATUS = { IDLE: "idle", LOADING: "loading", SUCCESS: "success", ERROR: "error" };
const STEPS = ["Service", "Details", "Confirm"];

const initialForm = {
  name: "",
  phone: "",
  email: "",
  service: "",
  date: "",
  time: "",
  message: "",
};

export default function BookingForm() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(STATUS.IDLE);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validateStep = () => {
    const errs = {};
    if (step === 0 && !form.service) errs.service = "Please select a service";
    if (step === 1) {
      if (!form.name.trim()) errs.name = "Name is required";
      if (!form.phone.trim()) errs.phone = "Phone is required";
      if (!form.date) errs.date = "Date is required";
    }
    return errs;
  };

  const nextStep = () => {
    const errs = validateStep();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setStep((s) => s + 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(STATUS.LOADING);
    // FUTURE INTEGRATION: POST /api/appointments
    setTimeout(() => setStatus(STATUS.SUCCESS), 1500);
  };

  if (status === STATUS.SUCCESS) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-16 space-y-6">
        <span
          className="material-symbols-outlined text-6xl text-champagne-gold"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          check_circle
        </span>
        <h3 className="font-headline-md text-headline-md text-warm-ivory">
          Appointment Requested
        </h3>
        <p className="font-body-lg text-body-lg text-secondary-fixed-dim max-w-md">
          Thank you, {form.name}. We've received your booking request for{" "}
          <strong className="text-champagne-gold">{form.service}</strong>. Our team will
          confirm your appointment within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Step Indicators */}
      <div className="flex items-center gap-4 mb-12">
        {STEPS.map((label, i) => (
          <div key={label} className="flex items-center gap-3">
            <div
              className={`w-6 h-6 rounded-full flex items-center justify-center font-label-caps text-label-caps text-xs transition-colors duration-300 ${
                i <= step
                  ? "bg-champagne-gold text-white"
                  : "bg-surface-tint/30 text-secondary-fixed-dim"
              }`}
            >
              {i < step ? "✓" : i + 1}
            </div>
            <span
              className={`font-label-caps text-label-caps uppercase tracking-widest ${
                i === step ? "text-warm-ivory" : "text-secondary-fixed-dim"
              }`}
            >
              {label}
            </span>
            {i < STEPS.length - 1 && (
              <div className="w-8 h-px bg-surface-tint/30 ml-1" />
            )}
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} noValidate>
        {/* Step 0: Service Selection */}
        {step === 0 && (
          <div className="space-y-8">
            <div>
              <label className="wizard-label" htmlFor="service">
                Select Service
              </label>
              <select
                id="service"
                name="service"
                value={form.service}
                onChange={handleChange}
                className="wizard-input bg-transparent"
                aria-required="true"
                aria-invalid={!!errors.service}
              >
                <option value="" disabled>Choose your service...</option>
                {serviceNames.map((name) => (
                  <option key={name} value={name} className="bg-deep-charcoal text-warm-ivory">
                    {name}
                  </option>
                ))}
              </select>
              {errors.service && (
                <p className="mt-2 text-error text-sm font-body-md">{errors.service}</p>
              )}
            </div>
            <button
              type="button"
              onClick={nextStep}
              className="bg-champagne-gold text-warm-ivory font-button text-button uppercase tracking-widest py-4 px-10 w-full hover:bg-white hover:text-primary transition-colors duration-300"
            >
              CONTINUE
            </button>
          </div>
        )}

        {/* Step 1: Personal Details */}
        {step === 1 && (
          <div className="space-y-8">
            <div>
              <label className="wizard-label" htmlFor="bk-name">Name</label>
              <input
                id="bk-name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                placeholder="Your full name"
                className="wizard-input"
                aria-required="true"
              />
              {errors.name && <p className="mt-2 text-error text-sm">{errors.name}</p>}
            </div>
            <div>
              <label className="wizard-label" htmlFor="bk-phone">Phone</label>
              <input
                id="bk-phone"
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
                placeholder="+91 ___ ___ ____"
                className="wizard-input"
                aria-required="true"
              />
              {errors.phone && <p className="mt-2 text-error text-sm">{errors.phone}</p>}
            </div>
            <div>
              <label className="wizard-label" htmlFor="bk-email">Email (optional)</label>
              <input
                id="bk-email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="hello@example.com"
                className="wizard-input"
              />
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="wizard-label" htmlFor="bk-date">Preferred Date</label>
                <input
                  id="bk-date"
                  name="date"
                  type="date"
                  value={form.date}
                  onChange={handleChange}
                  min={new Date().toISOString().split("T")[0]}
                  className="wizard-input"
                  aria-required="true"
                />
                {errors.date && <p className="mt-2 text-error text-sm">{errors.date}</p>}
              </div>
              <div>
                <label className="wizard-label" htmlFor="bk-time">Preferred Time</label>
                <input
                  id="bk-time"
                  name="time"
                  type="time"
                  value={form.time}
                  onChange={handleChange}
                  className="wizard-input"
                />
              </div>
            </div>
            <div>
              <label className="wizard-label" htmlFor="bk-message">Special Requests (optional)</label>
              <textarea
                id="bk-message"
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Anything we should know..."
                rows={3}
                className="wizard-input resize-none"
              />
            </div>
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => setStep(0)}
                className="border border-secondary-fixed-dim text-secondary-fixed-dim font-button text-button uppercase tracking-widest py-4 px-8 hover:border-warm-ivory hover:text-warm-ivory transition-colors duration-300"
              >
                BACK
              </button>
              <button
                type="button"
                onClick={nextStep}
                className="flex-1 bg-champagne-gold text-warm-ivory font-button text-button uppercase tracking-widest py-4 px-10 hover:bg-white hover:text-primary transition-colors duration-300"
              >
                REVIEW
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Confirm */}
        {step === 2 && (
          <div className="space-y-8">
            <div className="border border-surface-tint/30 p-8 space-y-4">
              {[
                { label: "Service", value: form.service },
                { label: "Name", value: form.name },
                { label: "Phone", value: form.phone },
                form.email ? { label: "Email", value: form.email } : null,
                { label: "Date", value: form.date },
                form.time ? { label: "Time", value: form.time } : null,
                form.message ? { label: "Notes", value: form.message } : null,
              ]
                .filter(Boolean)
                .map(({ label, value }) => (
                  <div key={label} className="flex justify-between border-b border-surface-tint/20 pb-3">
                    <span className="font-label-caps text-label-caps uppercase tracking-widest text-secondary-fixed-dim">
                      {label}
                    </span>
                    <span className="font-body-md text-body-md text-warm-ivory">{value}</span>
                  </div>
                ))}
            </div>
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="border border-secondary-fixed-dim text-secondary-fixed-dim font-button text-button uppercase tracking-widest py-4 px-8 hover:border-warm-ivory hover:text-warm-ivory transition-colors duration-300"
              >
                EDIT
              </button>
              <button
                type="submit"
                disabled={status === STATUS.LOADING}
                className="flex-1 bg-champagne-gold text-warm-ivory font-button text-button uppercase tracking-widest py-4 px-10 hover:bg-white hover:text-primary transition-colors duration-300 disabled:opacity-60"
              >
                {status === STATUS.LOADING ? "CONFIRMING..." : "CONFIRM BOOKING"}
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
