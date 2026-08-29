import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import BrandLogo from "../common/BrandLogo";
import { navLinks } from "../../data/navConfig";
import { cn } from "../../utils/cn";

/**
 * MobileMenu — full-screen slide-in navigation.
 * Slides from right, auto-closes on link click.
 */
export default function MobileMenu({ isOpen, onClose }) {
  const location = useLocation();

  // Close on route change
  useEffect(() => {
    onClose();
  }, [location.pathname]);

  // Prevent body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <div
      className={cn(
        "fixed inset-0 z-[60] w-full h-full bg-warm-ivory flex flex-col justify-between p-6 sm:p-8 overflow-y-auto",
        "transform transition-transform duration-500 ease-in-out md:hidden",
        isOpen ? "translate-x-0" : "translate-x-full"
      )}
      role="dialog"
      aria-modal="true"
      aria-label="Navigation menu"
    >
      {/* Top Header Row with Logo & Close button */}
      <div className="flex justify-between items-center pt-2 pb-4 border-b border-outline-variant/30">
        <BrandLogo variant="light" size="sm" />

        <button
          className="text-primary p-1.5 hover:text-champagne-gold transition-colors duration-300 rounded-full hover:bg-black/5"
          onClick={onClose}
          aria-label="Close navigation menu"
        >
          <span className="material-symbols-outlined text-2xl">close</span>
        </button>
      </div>

      {/* Nav Links */}
      <nav className="flex flex-col space-y-2.5 sm:space-y-3 py-6" aria-label="Mobile navigation">
        {navLinks.map((link) => {
          const isActive = location.pathname === link.to;
          return (
            <Link
              key={link.to}
              to={link.to}
              className={cn(
                "font-headline-md text-xl sm:text-[22px] flex items-center space-x-3 py-1 px-2 rounded-sm",
                "hover:translate-x-1.5 transition-all duration-300",
                isActive
                  ? "text-champagne-gold font-semibold"
                  : "text-on-surface-variant hover:text-primary"
              )}
              onClick={onClose}
            >
              <span className="material-symbols-outlined text-lg sm:text-xl">{link.icon}</span>
              <span>{link.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer CTA & Info inside Menu */}
      <div className="pt-4 border-t border-outline-variant/30 flex flex-col gap-4">
        <Link
          to="/book-appointment"
          className="w-full text-center bg-deep-charcoal text-warm-ivory py-3.5 px-6 font-button text-xs uppercase tracking-widest hover:bg-champagne-gold transition-colors duration-300 rounded-sm shadow-sm"
          onClick={onClose}
        >
          BOOK APPOINTMENT
        </Link>
        
        <div className="flex justify-between items-center text-[11px] font-label-caps text-on-surface-variant/70 uppercase tracking-widest pt-1">
          <span>Tue – Sun: 10AM – 7PM</span>
          <span>Sodepur, Kolkata</span>
        </div>
      </div>
    </div>
  );
}
