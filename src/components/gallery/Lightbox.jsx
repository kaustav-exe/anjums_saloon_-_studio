import { useEffect } from "react";

export default function Lightbox({ src, alt, onClose }) {
  // Close on Escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] bg-deep-charcoal/95 backdrop-blur-sm flex justify-center items-center p-8"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      role="dialog"
      aria-modal="true"
      aria-label="Image lightbox"
    >
      <button
        className="absolute top-8 right-8 text-warm-ivory hover:text-champagne-gold transition-colors duration-300"
        onClick={onClose}
        aria-label="Close lightbox"
      >
        <span className="material-symbols-outlined text-4xl">close</span>
      </button>
      <img
        src={src}
        alt={alt}
        className="max-w-full max-h-[90vh] object-contain shadow-2xl"
      />
    </div>
  );
}
