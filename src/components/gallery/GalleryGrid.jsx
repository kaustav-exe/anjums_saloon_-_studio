import { useState, useEffect } from "react";
import { galleryItems, galleryFilters } from "../../data/galleryData";
import Lightbox from "./Lightbox";

function getAspectClass(item) {
  if (item.category === "space") return "aspect-[4/3]";
  if (item.category === "beauty") return "aspect-square";
  return item.id % 2 === 0 ? "aspect-[3/4]" : "aspect-[2/3]";
}

export default function GalleryGrid() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [lightboxSrc, setLightboxSrc] = useState(null);
  const [lightboxAlt, setLightboxAlt] = useState("");

  const filtered =
    activeFilter === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeFilter);

  const openLightbox = (src, alt) => {
    setLightboxSrc(src);
    setLightboxAlt(alt);
  };

  return (
    <>
      {/* Filters */}
      <section className="px-margin-mobile md:px-margin-desktop pb-16 flex justify-center border-b border-surface-variant mb-16">
        <div className="flex gap-8 overflow-x-auto pb-4 hide-scrollbar" role="toolbar" aria-label="Gallery filters">
          {galleryFilters.map((f) => (
            <button
              key={f.value}
              onClick={() => setActiveFilter(f.value)}
              aria-pressed={activeFilter === f.value}
              className={
                activeFilter === f.value
                  ? "font-label-caps text-label-caps text-primary border-b border-primary pb-1 whitespace-nowrap transition-colors duration-300"
                  : "font-label-caps text-label-caps text-on-surface-variant hover:text-champagne-gold pb-1 whitespace-nowrap transition-colors duration-300"
              }
            >
              {f.label}
            </button>
          ))}
        </div>
      </section>

      {/* Film Reel / Masonry Grid */}
      <section className="px-margin-mobile md:px-margin-desktop pb-section-normal">
        <div className="film-reel-viewport">
          <div className="film-reel-track">
            {/* First pass */}
            <div className="masonry-grid pb-8">
              {filtered.map((item) => (
                <div
                  key={item.id}
                  className="masonry-item gallery-item group"
                  onClick={() => openLightbox(item.src, item.alt)}
                  role="button"
                  tabIndex={0}
                  aria-label={`View ${item.title}`}
                  onKeyDown={(e) => e.key === "Enter" && openLightbox(item.src, item.alt)}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    className={`w-full object-cover ${getAspectClass(item)}`}
                    loading="lazy"
                  />
                  <div className="gallery-overlay">
                    <span className="font-label-caps text-label-caps tracking-widest mb-4 uppercase">
                      {item.category}
                    </span>
                    <span className="font-headline-md text-headline-md">VIEW</span>
                  </div>
                </div>
              ))}
            </div>
            {/* Duplicate for seamless scroll */}
            <div className="masonry-grid pb-8" aria-hidden="true">
              {filtered.map((item) => (
                <div
                  key={`dup-${item.id}`}
                  className="masonry-item gallery-item group"
                  onClick={() => openLightbox(item.src, item.alt)}
                  role="button"
                  tabIndex={-1}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    className={`w-full object-cover ${getAspectClass(item)}`}
                    loading="lazy"
                  />
                  <div className="gallery-overlay">
                    <span className="font-label-caps text-label-caps tracking-widest mb-4 uppercase">
                      {item.category}
                    </span>
                    <span className="font-headline-md text-headline-md">VIEW</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxSrc && (
        <Lightbox
          src={lightboxSrc}
          alt={lightboxAlt}
          onClose={() => setLightboxSrc(null)}
        />
      )}
    </>
  );
}
