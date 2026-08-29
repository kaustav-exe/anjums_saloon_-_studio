import { useState } from "react";
import { salonConfig } from "../../data/salonConfig";

const STATUS = { IDLE: "idle", LOADING: "loading", SUCCESS: "success", ERROR: "error" };

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(STATUS.IDLE);

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email))
      errs.email = "Valid email is required";
    if (!form.message.trim()) errs.message = "Message is required";
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setStatus(STATUS.LOADING);

    // FUTURE INTEGRATION: replace with API call
    // await fetch('/api/contact', { method: 'POST', body: JSON.stringify(form) });
    setTimeout(() => {
      setStatus(STATUS.SUCCESS);
    }, 1500);
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) {
      setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
    }
  };

  if (status === STATUS.SUCCESS) {
    return (
      <div className="py-16 text-center">
        <span className="material-symbols-outlined text-5xl text-champagne-gold mb-6 block" style={{ fontVariationSettings: "'FILL' 1" }}>
          check_circle
        </span>
        <h3 className="font-headline-md text-headline-md text-primary mb-4">
          Inquiry Received
        </h3>
        <p className="font-body-md text-on-surface-variant">
          Thank you. We'll be in touch within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-12" noValidate>
      {/* Name */}
      <div className="relative">
        <label className="font-label-caps text-label-caps uppercase text-on-surface-variant block mb-2" htmlFor="name">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          value={form.name}
          onChange={handleChange}
          placeholder="Your full name"
          className="w-full input-line py-3 font-body-lg text-body-lg text-primary placeholder-surface-tint"
          aria-required="true"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "name-error" : undefined}
        />
        {errors.name && (
          <p id="name-error" className="mt-2 text-error font-body-md text-sm">{errors.name}</p>
        )}
      </div>

      {/* Email + Phone */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="relative">
          <label className="font-label-caps text-label-caps uppercase text-on-surface-variant block mb-2" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="hello@example.com"
            className="w-full input-line py-3 font-body-lg text-body-lg text-primary placeholder-surface-tint"
            aria-required="true"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email && (
            <p id="email-error" className="mt-2 text-error font-body-md text-sm">{errors.email}</p>
          )}
        </div>
        <div className="relative">
          <label className="font-label-caps text-label-caps uppercase text-on-surface-variant block mb-2" htmlFor="phone">
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={handleChange}
            placeholder="+91 ___ ___ ____"
            className="w-full input-line py-3 font-body-lg text-body-lg text-primary placeholder-surface-tint"
          />
        </div>
      </div>

      {/* Message */}
      <div className="relative">
        <label className="font-label-caps text-label-caps uppercase text-on-surface-variant block mb-2" htmlFor="message">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          value={form.message}
          onChange={handleChange}
          placeholder="How can we assist you today?"
          rows={4}
          className="w-full input-line py-3 font-body-lg text-body-lg text-primary placeholder-surface-tint resize-none"
          aria-required="true"
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message && (
          <p id="message-error" className="mt-2 text-error font-body-md text-sm">{errors.message}</p>
        )}
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={status === STATUS.LOADING}
        className="bg-deep-charcoal text-warm-ivory font-button text-button uppercase tracking-widest py-4 px-12 w-full hover:bg-primary transition-colors duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === STATUS.LOADING ? "SENDING..." : "SEND INQUIRY"}
      </button>
    </form>
  );
}
