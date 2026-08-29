import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { navLinks } from "../../data/navConfig";
import { useScrollNavbar } from "../../hooks/useScrollNavbar";
import MobileMenu from "./MobileMenu";
import BrandLogo from "../common/BrandLogo";
import { cn } from "../../utils/cn";

/**
 * Navbar — single responsive navbar.
 * Desktop: transparent → solid on scroll.
 * Mobile: hamburger → full-screen slide-in menu.
 */
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolled = useScrollNavbar(50);
  const location = useLocation();

  return (
    <>
      {/* ── Desktop Navbar ─────────────────────────── */}
      <header
        className={cn(
          "fixed top-0 w-full z-50 transition-all duration-500",
          "hidden md:flex justify-between items-center",
          "px-margin-desktop py-6",
          scrolled
            ? "bg-warm-ivory/95 shadow-sm"
            : "bg-transparent"
        )}
      >
        <BrandLogo
          variant={scrolled || location.pathname !== "/" ? "light" : "dark"}
          size="md"
        />

        <nav className="flex space-x-8" aria-label="Main navigation">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={cn(
                  "font-button text-button uppercase tracking-widest transition-all duration-300 pb-1",
                  isActive
                    ? "text-champagne-gold border-b border-champagne-gold"
                    : "text-on-surface-variant hover:text-champagne-gold border-b border-transparent"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <Link
          to="/book-appointment"
          className={cn(
            "font-button text-button uppercase tracking-widest transition-all duration-300",
            "bg-deep-charcoal text-warm-ivory px-6 py-3 rounded-sm",
            "hover:bg-champagne-gold hover:text-white shadow-sm hover:shadow"
          )}
        >
          BOOK APPOINTMENT
        </Link>
      </header>

      {/* ── Mobile Header Bar ──────────────────────── */}
      <div
        className={cn(
          "fixed top-0 w-full z-40 md:hidden flex justify-between items-center px-margin-mobile py-4 transition-all duration-300",
          scrolled
            ? "bg-warm-ivory/95 shadow-sm"
            : "bg-transparent"
        )}
      >
        <BrandLogo
          variant={scrolled || location.pathname !== "/" ? "light" : "dark"}
          size="sm"
        />

        <button
          className={cn(
            "p-2 transition-colors duration-300 flex items-center justify-center rounded-full active:scale-95",
            scrolled || location.pathname !== "/" ? "text-primary hover:text-champagne-gold" : "text-warm-ivory hover:text-champagne-gold"
          )}
          onClick={() => setMenuOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={menuOpen}
        >
          <span className="material-symbols-outlined text-3xl">menu</span>
        </button>
      </div>

      {/* ── Mobile Menu Overlay ────────────────────── */}
      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
