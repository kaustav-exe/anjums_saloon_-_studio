import { useEffect, useState } from "react";

/**
 * BootLoader — restored from the original Google Stitch
 * "cinematic_booting_experience_anjum_s_salon_studio" design.
 *
 * Sequence (total ~3.2s):
 *  0.0s  — EST. 2014 fades in
 *  0.3s  — "ANJUM'S" mask-reveals upward + glow starts
 *  1.2s  — "SALON & STUDIO" fades in
 *  0.2s  — champagne-gold progress line runs across
 *  2.6s  — whole scene fades out
 *  3.2s  — component unmounts from DOM
 *
 * Only shown on first load (sessionStorage flag ensures it doesn't
 * re-appear on client-side navigation or refresh during the session).
 */
export default function BootLoader({ onComplete }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // Unmount after full animation completes (2600ms fade-out + 600ms buffer)
    const timer = setTimeout(() => {
      setVisible(false);
      if (onComplete) onComplete();
    }, 3200);

    return () => clearTimeout(timer);
  }, [onComplete]);

  if (!visible) return null;

  return (
    <div
      id="boot-loader"
      aria-hidden="true"
      className="boot-loader fixed inset-0 z-[9999] flex items-center justify-center bg-deep-charcoal overflow-hidden"
    >
      {/* Subtle radial glow behind logo */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(183,154,106,0.08),transparent_80%)]" />

      {/* Central content */}
      <div className="relative z-10 flex flex-col items-center justify-center px-8">

        {/* EST. 2014 label */}
        <p className="font-label-caps text-label-caps uppercase tracking-[0.3em] text-champagne-gold mb-7 boot-fade-in boot-delay-0">
          EST. 2014
        </p>

        {/* ANJUM'S — mask-up reveal */}
        <div className="overflow-hidden mb-3">
          <h1 className="font-display-lg text-display-lg-mobile md:text-[96px] md:leading-[88px] text-warm-ivory tracking-tight leading-none boot-mask-up boot-glow">
            ANJUM'S
          </h1>
        </div>

        {/* SALON & STUDIO subtext */}
        <p className="font-label-caps text-label-caps uppercase tracking-[0.35em] text-surface-dim boot-fade-in boot-delay-1">
          SALON &amp; STUDIO
        </p>

        {/* Champagne-gold progress line */}
        <div className="w-48 h-px bg-white/10 mt-14 relative overflow-hidden">
          <div className="absolute top-0 left-0 h-full bg-champagne-gold boot-progress shadow-[0_0_8px_rgba(183,154,106,0.6)]" />
        </div>
      </div>

      {/* Full scene fade-out overlay (triggers after progress completes) */}
      <div className="boot-fade-out absolute inset-0 bg-deep-charcoal pointer-events-none" />
    </div>
  );
}
