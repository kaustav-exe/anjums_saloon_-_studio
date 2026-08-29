import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import BrandLogo from "../common/BrandLogo";
import { salonConfig } from "../../data/salonConfig";

export default function Footer() {
  const svgRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    function fitWatermark() {
      if (svgRef.current && textRef.current) {
        try {
          const bbox = textRef.current.getBBox();
          svgRef.current.setAttribute("viewBox", `${bbox.x} ${bbox.y} ${bbox.width} ${bbox.height}`);
        } catch (e) {
          // Fallback if getBBox fails before render
        }
      }
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(fitWatermark);
    } else {
      window.addEventListener("load", fitWatermark);
    }
    window.addEventListener("resize", fitWatermark);
    fitWatermark();

    return () => {
      window.removeEventListener("load", fitWatermark);
      window.removeEventListener("resize", fitWatermark);
    };
  }, []);

  return (
    <footer className="footer-section w-full bg-white pt-12 pb-8 px-margin-mobile md:px-margin-desktop relative overflow-hidden text-[#2d3148]">
      <div className="footer-wrapper max-w-[1150px] mx-auto grid grid-cols-1 md:grid-cols-[350px_1fr] gap-4 items-stretch">
        
        {/* LEFT CARD: Video Background */}
        <div className="footer-left relative min-h-[340px] rounded-[28px] p-8 overflow-hidden shadow-[0_12px_40px_rgba(21,76,189,0.25)] bg-[#1e4fc0] flex flex-col justify-between">
          <video
            className="footer-left-video absolute inset-0 w-full h-full object-cover z-0 pointer-events-none"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          >
            <source
              src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260503_104800_bc43ae09-f494-43e3-97d7-2f8c1692cfd7.mp4"
              type="video/mp4"
            />
          </video>

          {/* Top Logo Header */}
          <div className="footer-logo flex flex-row items-center gap-2.5 relative z-10">
            <BrandLogo variant="dark" size="sm" />
          </div>

          {/* Official Scannable QR Code Box */}
          <div className="my-6 relative z-10 bg-black/60 backdrop-blur-md border border-white/20 p-4 rounded-xl flex flex-col items-center text-center shadow-lg">
            <span className="font-label-caps text-[10px] uppercase tracking-widest text-red-400 font-bold mb-3 block">
              — Scan To Connect —
            </span>
            <div className="bg-white p-2.5 rounded-xl shadow-md mb-2">
              <img
                src="/anjums_QR.png"
                alt="Official Anjum's Salon & Studio QR Code — Scan To Connect"
                className="w-28 h-28 sm:w-32 sm:h-32 object-contain block"
                loading="lazy"
              />
            </div>
            <span className="font-sans text-xs text-white/70 font-medium">
              Scan with phone camera
            </span>
          </div>

          {/* Official Contact & Social Handles */}
          <div className="footer-social-row flex flex-col gap-3 relative z-10 border-t border-white/20 pt-4">
            <div className="flex flex-col gap-1.5 text-xs text-white/90">
              <div className="flex items-center gap-2">
                <span className="text-red-400 font-bold">@</span>
                <span className="font-medium">@anjumssalonstudio</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-sm text-champagne-gold">call</span>
                <a href="tel:+919163667166" className="hover:text-champagne-gold transition-colors">
                  +91 9163667166 | 9330711041
                </a>
              </div>
            </div>

            <div className="footer-social-icons flex flex-row gap-2 pt-1">
              {/* Instagram */}
              <a
                href="https://instagram.com/anjumssalonstudio"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon w-8 h-8 rounded-[8px] bg-[#0e1014] flex items-center justify-center shadow-md hover:bg-champagne-gold hover:-translate-y-0.5 transition-all duration-200 text-white"
                aria-label="Instagram @anjumssalonstudio"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              {/* WhatsApp */}
              <a
                href="https://wa.me/919163667166"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon w-8 h-8 rounded-[8px] bg-[#0e1014] flex items-center justify-center shadow-md hover:bg-champagne-gold hover:-translate-y-0.5 transition-all duration-200 text-white"
                aria-label="WhatsApp +919163667166"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-1.007 3.676 3.75-1.009zm11.233-6.368c-.288-.144-1.705-.842-1.968-.938-.263-.096-.455-.144-.647.144-.192.288-.744.938-.912 1.13-.168.192-.336.216-.624.072-.288-.144-1.219-.449-2.322-1.433-.859-.766-1.439-1.713-1.607-2.001-.168-.288-.018-.444.126-.587.13-.13.288-.336.432-.504.144-.168.192-.288.288-.48.096-.192.048-.36-.024-.504-.072-.144-.647-1.56-.887-2.136-.233-.56-.47-.484-.647-.492-.168-.008-.36-.01-.552-.01s-.504.072-.768.36c-.264.288-1.008.984-1.008 2.4 0 1.416 1.032 2.784 1.176 2.976.144.192 2.032 3.102 4.922 4.35.688.297 1.225.474 1.644.608.692.221 1.322.19 1.82.115.556-.083 1.705-.697 1.944-1.368.24-.672.24-1.248.168-1.368-.072-.12-.264-.192-.552-.336z"/>
                </svg>
              </a>
              {/* Facebook */}
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon w-8 h-8 rounded-[8px] bg-[#0e1014] flex items-center justify-center shadow-md hover:bg-champagne-gold hover:-translate-y-0.5 transition-all duration-200 text-white"
                aria-label="Facebook @Anjum's Salon & Studio"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              {/* YouTube */}
              <a
                href="https://youtube.com/@anjumssalonstudio"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon w-8 h-8 rounded-[8px] bg-[#0e1014] flex items-center justify-center shadow-md hover:bg-red-600 hover:-translate-y-0.5 transition-all duration-200 text-white"
                aria-label="YouTube @anjumssalonstudio"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* RIGHT CARD: Light Gray */}
        <div className="footer-right bg-[#f0f1f5] rounded-[28px] p-6 sm:p-10 overflow-visible shadow-[0_4px_20px_rgba(0,0,0,0.04)] flex flex-col justify-between relative mt-8 md:mt-0">
          
          {/* Floating "Feeling lucky?" badge */}
          <div className="footer-lucky-graphic absolute -top-9 right-4 sm:right-10 z-10 flex flex-col items-start gap-1.5">
            <div className="lucky-cube w-18 h-18 sm:w-24 sm:h-24 rounded-2xl sm:rounded-[22px] -rotate-12 bg-gradient-to-br from-[#d4af37] via-[#b79a6a] to-[#151412] shadow-[inset_3px_3px_8px_rgba(255,255,255,0.35),inset_-3px_-3px_12px_rgba(0,0,0,0.18),8px_14px_28px_rgba(183,154,106,0.35)] flex items-center justify-center">
              <span className="lucky-cube-mark font-sans text-3xl sm:text-[42px] font-bold text-white tracking-tight rotate-12 drop-shadow-md leading-none">
                A
              </span>
            </div>
            <div className="lucky-text-row flex flex-row gap-1.5 items-center -rotate-6 mt-1">
              <div className="lucky-arrow w-5 h-5 text-[#9ca3af]">
                <svg className="w-full h-full stroke-current fill-none stroke-[2] stroke-round" viewBox="0 0 24 24">
                  <path d="M3 20 C 6 14, 10 9, 18 5" />
                  <path d="M18 5 L 12 5" />
                  <path d="M18 5 L 18 11" />
                </svg>
              </div>
              <span className="lucky-text font-handwriting text-xl font-semibold text-[#9ca3af] whitespace-nowrap">
                Feeling lucky?
              </span>
            </div>
          </div>

          {/* Top Nav Cols */}
          <div className="footer-right-top pt-2">
            <div className="footer-nav-cols flex flex-row gap-10 sm:gap-18">
              {/* Column 1 */}
              <div className="footer-col">
                <h3 className="footer-col-title font-handwriting text-2xl font-semibold italic text-[#9ca3af] mb-4">
                  Services
                </h3>
                <Link to="/services#hair" className="block font-sans text-sm font-semibold text-[#111827] mb-3.5 hover:text-[#b79a6a] transition-colors duration-200">
                  Hair Architecture
                </Link>
                <Link to="/services#beauty" className="block font-sans text-sm font-semibold text-[#111827] mb-3.5 hover:text-[#b79a6a] transition-colors duration-200">
                  Aesthetic Refinement
                </Link>
                <Link to="/services#nails" className="block font-sans text-sm font-semibold text-[#111827] mb-3.5 hover:text-[#b79a6a] transition-colors duration-200">
                  Nail Architecture
                </Link>
                <Link to="/services#rituals" className="block font-sans text-sm font-semibold text-[#111827] mb-3.5 hover:text-[#b79a6a] transition-colors duration-200">
                  Holistic Rituals
                </Link>
                <Link to="/book-appointment" className="block font-sans text-sm font-semibold text-[#111827] mb-3.5 hover:text-[#b79a6a] transition-colors duration-200">
                  Book Appointment
                </Link>
              </div>

              {/* Column 2 */}
              <div className="footer-col">
                <h3 className="footer-col-title font-handwriting text-2xl font-semibold italic text-[#9ca3af] mb-4">
                  Studio
                </h3>
                <Link to="/about" className="block font-sans text-sm font-semibold text-[#111827] mb-3.5 hover:text-[#b79a6a] transition-colors duration-200">
                  Our Story
                </Link>
                <Link to="/gallery" className="block font-sans text-sm font-semibold text-[#111827] mb-3.5 hover:text-[#b79a6a] transition-colors duration-200">
                  Gallery Reel
                </Link>
                <Link to="/reviews" className="block font-sans text-sm font-semibold text-[#111827] mb-3.5 hover:text-[#b79a6a] transition-colors duration-200">
                  Client Reviews
                </Link>
                <Link to="/contact" className="block font-sans text-sm font-semibold text-[#111827] mb-3.5 hover:text-[#b79a6a] transition-colors duration-200">
                  Contact Concierge
                </Link>
                <Link to="/contact" className="block font-sans text-sm font-semibold text-[#111827] mb-3.5 hover:text-[#b79a6a] transition-colors duration-200">
                  Terms &amp; Privacy
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom Row */}
          <div className="footer-bottom flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 sm:gap-0 mt-12">
            <div className="footer-cta-mini flex flex-col gap-3.5 w-full sm:w-auto">
              <h4 className="text-base font-normal text-[#6b7280] leading-relaxed">
                Aesthetic moves fast.<br />
                <strong className="block text-xl font-bold text-[#111827]">
                  Stay ahead with Anjum's.
                </strong>
              </h4>

              <form onSubmit={(e) => e.preventDefault()} className="footer-subscribe-row flex flex-row w-full sm:w-[310px] bg-white border border-[#e5e7eb] rounded-xl p-1 shadow-sm">
                <input
                  type="email"
                  placeholder="Enter email address"
                  aria-label="Enter email address"
                  className="flex-1 px-3.5 py-2.5 bg-transparent border-none font-sans text-sm text-[#111827] outline-none placeholder-[#9ca3af]"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#111214] text-white font-sans text-sm font-semibold rounded-lg shadow-md hover:bg-black hover:-translate-y-0.5 transition-all duration-200"
                >
                  Subscribe
                </button>
              </form>
            </div>

            <p className="footer-copyright font-sans text-xs font-medium text-[#9ca3af] self-start sm:self-end">
              &copy; 2025 Anjum's Salon &amp; Studio. All rights reserved.
            </p>
          </div>

        </div>

      </div>

      {/* Watermark */}
      <div className="footer-watermark max-w-[1150px] -mt-8 sm:-mt-14 mx-auto pointer-events-none select-none relative z-0 leading-none" aria-hidden="true">
        <svg ref={svgRef} id="watermarkSvg" viewBox="62 95 876 175" preserveAspectRatio="xMidYMid meet" className="block w-full h-auto overflow-visible">
          <text ref={textRef} id="watermarkText" x="500" y="240" textAnchor="middle" fontSize="320" className="font-sans font-bold tracking-tight fill-black/5">
            Anjum's
          </text>
        </svg>
      </div>
    </footer>
  );
}
