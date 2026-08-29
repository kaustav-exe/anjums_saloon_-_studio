// =============================================
// Services Data — Migrated from Stitch export
// Backend-ready: replace with GET /api/services
// =============================================

const IMG_HAIR = "https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=2000&auto=format&fit=crop";
const IMG_NAILS = "https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=2000&auto=format&fit=crop";
const IMG_BEAUTY = "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=2000&auto=format&fit=crop";
const IMG_RITUALS = "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=2000&auto=format&fit=crop";
const IMG_FEAT_STYLING = "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=2000&auto=format&fit=crop";
const IMG_FEAT_COLOR = "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=2000&auto=format&fit=crop";
const IMG_FEAT_SKIN = "https://images.unsplash.com/photo-1512290900673-700200411b41?q=80&w=2000&auto=format&fit=crop";

export const servicesCategories = [
  {
    id: "hair",
    key: "HAIR",
    title: "Hair Architecture",
    image: IMG_HAIR,
    imageAlt: "Editorial hair styling",
    tag: "EDITORIAL CUTS",
    imageAlign: "right",
    items: [
      {
        id: "hair-001",
        name: "Bespoke Styling & Cut",
        description: "A sculptural approach to styling, tailored to facial structure and personal aesthetic. Includes intensive structural consultation.",
        price: "FROM ₹12,000",
        duration: "90 MIN",
        featured: true,
      },
      {
        id: "hair-002",
        name: "Advanced Color Matrix",
        description: "Multi-dimensional color processing using premium low-toxicity pigments. Formulated for high-impact, long-lasting vibrancy.",
        price: "FROM ₹22,000",
        duration: "180 MIN",
        featured: true,
      },
      {
        id: "hair-003",
        name: "Balayage & Ombre",
        description: "Hand-painted highlights for a seamless, sun-kissed gradient. Customized toner application included for perfect tonal harmony.",
        price: "FROM ₹28,000",
        duration: "240 MIN",
        featured: false,
      },
      {
        id: "hair-004",
        name: "Keratin Smoothing Treatment",
        description: "A transformative smoothing process that eliminates frizz and restores structural integrity, leaving hair immaculately glossy and manageable.",
        price: "FROM ₹18,500",
        duration: "150 MIN",
        featured: false,
      },
      {
        id: "hair-005",
        name: "Bridal Hair Styling",
        description: "Exquisite, long-lasting styling designed for your momentous day. Includes extensive pre-wedding trial and consultation.",
        price: "FROM ₹35,000",
        duration: "120 MIN",
        featured: false,
      },
    ],
  },
  {
    id: "nails",
    key: "NAILS",
    title: "Nail Architecture",
    image: IMG_NAILS,
    imageAlt: "Luxury nail care",
    tag: "NAIL CARE",
    imageAlign: "left",
    items: [
      {
        id: "nails-001",
        name: "Luxury Spa Manicure & Pedicure",
        description: "An indulgent ritual for hands and feet featuring aromatic exfoliation, deeply nourishing masks, and meticulous nail grooming.",
        price: "₹6,500",
        duration: "90 MIN",
        featured: true,
      },
      {
        id: "nails-002",
        name: "Gel Extensions & Art",
        description: "Premium gel extensions with bespoke nail artistry, designed for durability and high-impact aesthetics.",
        price: "FROM ₹4,500",
        duration: "120 MIN",
        featured: false,
      },
    ],
  },
  {
    id: "beauty",
    key: "BEAUTY",
    title: "Aesthetic Refinement",
    image: IMG_BEAUTY,
    imageAlt: "Skin protocol facial",
    tag: "SKIN PROTOCOL",
    imageAlign: "right",
    items: [
      {
        id: "beauty-001",
        name: "Signature Facial Treatment",
        description: "A deeply restorative protocol targeting cellular renewal. Utilizes clinical-grade serums and advanced massage techniques.",
        price: "₹15,500",
        duration: "60 MIN",
        featured: true,
      },
      {
        id: "beauty-002",
        name: "HydraFacial MD®",
        description: "Medical-grade resurfacing treatment that clears out pores and hydrates skin. Delivers instant, enduring glow with zero downtime.",
        price: "₹12,000",
        duration: "45 MIN",
        featured: false,
      },
      {
        id: "beauty-003",
        name: "Editorial Makeup Application",
        description: "High-definition makeup artistry designed for events or photography. Focuses on skin luminosity and structural contouring.",
        price: "₹12,000",
        duration: "75 MIN",
        featured: false,
      },
      {
        id: "beauty-004",
        name: "Eyebrow Microblading",
        description: "Semi-permanent structural enhancement for brows using ultra-fine hair strokes. Achieves flawless symmetry and natural volume.",
        price: "₹45,000",
        duration: "150 MIN",
        featured: false,
      },
    ],
  },
  {
    id: "rituals",
    key: "RITUALS",
    title: "Holistic Rituals",
    image: IMG_RITUALS,
    imageAlt: "Holistic wellness rituals",
    tag: "WELLNESS",
    imageAlign: "left",
    items: [
      {
        id: "rituals-001",
        name: "Signature Body Polish",
        description: "A full-body exfoliation ritual using organic salts and essential oils to stimulate circulation and reveal luminous skin.",
        price: "₹8,000",
        duration: "60 MIN",
        featured: false,
      },
      {
        id: "rituals-002",
        name: "Deep Tissue Harmony",
        description: "Intensive massage therapy targeting deep muscle layers to release chronic tension and restore energetic flow.",
        price: "₹9,500",
        duration: "90 MIN",
        featured: false,
      },
    ],
  },
];

// Curated showcase services for Interactive Luxury Service Showcase & Detail Pages
export const curatedShowcaseServices = [
  {
    id: "hair",
    slug: "hair",
    category: "hair architecture",
    name: "Hair Architecture",
    tagline: "Sculptural cuts, bespoke styling & multi-dimensional color matrix.",
    subtitle: "Precision Cutting & Advanced Color Matrix",
    description: "An editorial approach to hair design. Our master stylists analyze facial architecture, hair texture, and natural fall to create bespoke shapes that elevate your personal aesthetic.",
    price: "FROM ₹12,000",
    duration: "90 – 240 MIN",
    image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=2000&auto=format&fit=crop",
    video: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260518_203023_87a26602-2898-4acc-a396-c7a2b5ad84fd.mp4",
    ctaText: "EXPLORE HAIR",
    shopText: "shop hair",
    highlights: [
      "Bespoke Consultation & Structural Bone Analysis",
      "Low-Toxicity Pigment Matrix Formulation",
      "Hand-Painted Balayage & Tonal Gloss",
      "Keratin & Silk Protein Reconstruction"
    ],
    protocol: [
      { step: "01", title: "Structural Assessment", desc: "Comprehensive analysis of facial symmetry and hair density." },
      { step: "02", title: "Custom Formulation", desc: "Custom-blended organic pigments tailored to skin undertones." },
      { step: "03", title: "Precision Sculpting", desc: "Ergonomic dry and wet cutting techniques." },
      { step: "04", title: "Thermal & Silk Polish", desc: "Nourishing blow-dry finish and heat seal." }
    ]
  },
  {
    id: "facial",
    slug: "facial",
    category: "aesthetic refinement",
    name: "Aesthetic Refinement",
    tagline: "Clinical-grade skin resurfacing & restorative dermal protocols.",
    subtitle: "Cellular Renewal & Hydration Protocols",
    description: "Targeted dermal rejuvenation using clinical-grade serums, lymphatic massage, and micro-current therapy designed to restore skin luminosity and natural contour.",
    price: "FROM ₹12,000",
    duration: "45 – 150 MIN",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=2000&auto=format&fit=crop",
    video: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260518_203415_b86e3f19-2aec-46cd-9a86-b64c40118e38.mp4",
    ctaText: "EXPLORE FACIAL",
    shopText: "shop face",
    highlights: [
      "HydraFacial MD® Deep Pore Resurfacing",
      "Sculptural Lymphatic Drainage Massage",
      "Clinical Collagen Infusion & Micro-Current",
      "High-Definition Editorial Prep"
    ],
    protocol: [
      { step: "01", title: "Dermal Diagnostics", desc: "Computerized skin moisture and clarity evaluation." },
      { step: "02", title: "Hydro-Exfoliation", desc: "Vortex suction extraction and deep pore cleansing." },
      { step: "03", title: "Serum Infusion", desc: "Hyaluronic acid and peptide micro-infusion." },
      { step: "04", title: "Cryo Shield", desc: "Chilled globe contouring and restorative seal." }
    ]
  },
  {
    id: "body",
    slug: "body",
    category: "holistic rituals",
    name: "Holistic Rituals",
    tagline: "Deep tissue tension release & restorative body exfoliation.",
    subtitle: "Sensory Renewal & Deep Relaxation",
    description: "Immerse in pure tranquility with full-body exfoliating polishes, organic essential oils, and deep tissue muscle therapy crafted to re-align body and mind.",
    price: "FROM ₹8,000",
    duration: "60 – 120 MIN",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=2000&auto=format&fit=crop",
    video: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260518_203051_85fee398-ea01-4aa0-972b-137a74213be5.mp4",
    ctaText: "EXPLORE RITUALS",
    shopText: "shop body",
    highlights: [
      "Mineral Salt & Botanical Exfoliation",
      "Aromatherapy Muscle Decompression",
      "Warm Stone Energetic Balancing",
      "Hydrating Silk Elixir Wrapping"
    ],
    protocol: [
      { step: "01", title: "Aromatic Awakening", desc: "Custom essential oil selection and breathwork." },
      { step: "02", title: "Mineral Scrub", desc: "Full body exfoliation with mineral-rich salts." },
      { step: "03", title: "Tissue Decompression", desc: "Targeted pressure point therapy for tension relief." },
      { step: "04", title: "Hydration Envelopment", desc: "Moisture seal with warm botanical oils." }
    ]
  },
  {
    id: "bridal",
    slug: "bridal",
    category: "bridal architecture",
    name: "Bridal Architecture",
    tagline: "Bespoke bridal hair, high-definition makeup & concierge care.",
    subtitle: "Complete Bridal Transformation Suite",
    description: "Exclusive bridal styling curated for your momentous day. Includes comprehensive trials, skin prep protocols, and on-location luxury concierge support.",
    price: "FROM ₹35,000",
    duration: "180 – 300 MIN",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2000&auto=format&fit=crop",
    video: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260518_203023_87a26602-2898-4acc-a396-c7a2b5ad84fd.mp4",
    ctaText: "EXPLORE BRIDAL",
    shopText: "shop bridal",
    highlights: [
      "Pre-Wedding Styling & Makeup Trials",
      "HD Airbrush Waterproof Makeup",
      "Ornate Hair Architecture & Dupatta Setting",
      "Draping & On-Location Concierge"
    ],
    protocol: [
      { step: "01", title: "Bridal Trial", desc: "Pre-event styling and makeup trial session." },
      { step: "02", title: "Radiance Prep", desc: "Hydrating facial mask and skin illumination." },
      { step: "03", title: "HD Artistry", desc: "Waterproof airbrush makeup application." },
      { step: "04", title: "Couture Styling", desc: "Hair sculpting, accessory placement, and draping." }
    ]
  }
];

// All service names for booking form dropdown
export const serviceNames = servicesCategories.flatMap((cat) =>
  cat.items.map((item) => item.name)
);
