import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import PageMeta from "./components/layout/PageMeta";
import ScrollToTop from "./components/layout/ScrollToTop";
import BootLoader from "./components/common/BootLoader";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import ServiceDetail from "./pages/ServiceDetail";
import Gallery from "./pages/Gallery";
import Reviews from "./pages/Reviews";
import Contact from "./pages/Contact";
import BookAppointment from "./pages/BookAppointment";

/**
 * App — the root component.
 * Routes: / | /about | /services | /gallery | /reviews | /contact | /book-appointment
 *
 * Boot loader appears only on the very first page load of the session.
 * sessionStorage prevents it from showing again on tab refresh or navigation.
 */
export default function App() {
  // Show loader only once per browser session
  const [showLoader, setShowLoader] = useState(() => {
    if (typeof window === "undefined") return false;
    const seen = sessionStorage.getItem("anjums_booted");
    if (seen) return false;
    sessionStorage.setItem("anjums_booted", "1");
    return true;
  });

  return (
    <BrowserRouter>
      {/* Boot Loader — renders above everything, unmounts after 3.2s */}
      {showLoader && (
        <BootLoader onComplete={() => setShowLoader(false)} />
      )}

      <ScrollToTop />
      <PageMeta />
      <Routes>
        {/* Booking page — no standard navbar/footer (has its own layout) */}
        <Route path="/book-appointment" element={<BookAppointment />} />

        {/* Standard pages — with Navbar + Footer */}
        <Route
          path="/*"
          element={
            <>
              <Navbar />
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/services" element={<Services />} />
                <Route path="/services/:serviceId" element={<ServiceDetail />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/reviews" element={<Reviews />} />
                <Route path="/contact" element={<Contact />} />
              </Routes>
              <Footer />
            </>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
