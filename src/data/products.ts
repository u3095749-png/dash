export interface WatchSpec {
  caseMaterial: string;
  strapMaterial: string;
  movement: string;
  waterResistance: string;
  caseDiameter: string;
  glassType: string;
  powerReserve: string;
  warrantyYears: number;
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  date: string;
  comment: string;
  verified: boolean;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  collection: string;
  price: number;
  originalPrice: number;
  discountPercentage: number;
  image: string;
  additionalImages: string[];
  description: string;
  craftsmanship: string;
  colors: { name: string; hex: string }[];
  specs: WatchSpec;
  rating: number;
  reviewCount: number;
  reviews: Review[];
  stock: number;
  isFeatured?: boolean;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  isLimitedEdition?: boolean;
  category: 'Chronograph' | 'Automatic' | 'Dress' | 'Diver' | 'Digital';
}

export interface BrandInfo {
  id: string;
  name: string;
  origin: string;
  established: number;
  logoText: string;
  tagline: string;
  description: string;
  bannerColor: string;
}

export const BRANDS: BrandInfo[] = [
  {
    id: "rolex",
    name: "Rolex",
    origin: "Geneva, Switzerland",
    established: 1905,
    logoText: "ROLEX",
    tagline: "A Crown for Every Achievement",
    description: "Synonymous with luxury, prestige, and Swiss watchmaking perfection. Renowned for timeless Oyster Perpetual and Submariner icons.",
    bannerColor: "from-emerald-900 to-slate-900"
  },
  {
    id: "omega",
    name: "Omega",
    origin: "Bienne, Switzerland",
    established: 1848,
    logoText: "OMEGA",
    tagline: "Exact Time for Life",
    description: "The official timepiece of NASA space exploration and the Olympic Games. Master Chronometer certified precision.",
    bannerColor: "from-blue-900 to-slate-900" 
    
  },
  {
    id: "patek-philippe",
    name: "Patek Philippe",
    origin: "Geneva, Switzerland",
    established: 1839,
    logoText: "PATEK PHILIPPE",
    tagline: "Begin Your Own Tradition",
    description: "The pinnacle of high watchmaking artistry. Family-owned manufacture crafting grand complications and the iconic Nautilus.",
    bannerColor: "from-slate-900 to-amber-950"
  },
  {
    id: "tag-heuer",
    name: "TAG Heuer",
    origin: "La Chaux-de-Fonds, Switzerland",
    established: 1860,
    logoText: "TAG HEUER",
    tagline: "Swiss Avant-Garde Since 1860",
    description: "Pioneering motorsport chronographs. Engineered for high performance, accuracy, and bold masculine styling.",
    bannerColor: "from-red-950 to-slate-900"
  },
  {
    id: "tissot",
    name: "Tissot",
    origin: "Le Locle, Switzerland",
    established: 1853,
    logoText: "TISSOT",
    tagline: "Innovators by Tradition",
    description: "Accessible Swiss luxury blending traditional craftsmanship with contemporary integrated bracelet design like the famous PRX.",
    bannerColor: "from-[#082B59] to-[#1264D8]"
  },
  {
    id: "seiko",
    name: "Seiko",
    origin: "Tokyo, Japan",
    established: 1881,
    logoText: "SEIKO",
    tagline: "Always One Step Ahead of the Rest",
    description: "Japanese master horology. Celebrated for Grand Seiko finishing, textured dials, and robust mechanical dive movements.",
    bannerColor: "from-teal-950 to-slate-900"
  },
  {
    id: "casio",
    name: "Casio",
    origin: "Tokyo, Japan",
    established: 1946,
    logoText: "CASIO",
    tagline: "Speed & Intelligence",
    description: "Pioneers in high-tech stainless steel chronographs, solar technology, and indestructible G-Shock architecture.",
    bannerColor: "from-slate-900 to-blue-950"
  },
  {
    id: "citizen",
    name: "Citizen",
    origin: "Tokyo, Japan",
    established: 1918,
    logoText: "CITIZEN",
    tagline: "Better Starts Now",
    description: "Global leaders in light-powered Eco-Drive movement technology and Super Titanium case construction.",
    bannerColor: "from-cyan-950 to-slate-900"
  },
  {
    id: "hublot",
    name: "Hublot",
    origin: "Nyon, Switzerland",
    established: 1980,
    logoText: "HUBLOT",
    tagline: "The Art of Fusion",
    description: "Revolutionary fusion of precious gold, ceramic, and high-tech rubber. Maker of the disruptive Big Bang series.",
    bannerColor: "from-slate-900 to-neutral-900"
  },
  {
    id: "fossil",
    name: "Fossil",
    origin: "Texas, United States",
    established: 1984,
    logoText: "FOSSIL",
    tagline: "Vintage Authentic Quality",
    description: "Modern American lifestyle watchmaking blending classic mid-century design cues with everyday durability.",
    bannerColor: "from-amber-950 to-slate-900"
  }
];

export const PRODUCTS: Product[] = [
  {
    id: "chronos-rolex-sub",
    name: "Oyster Perpetual Submariner Date",
    brand: "Rolex",
    collection: "Oyster Professional",
    price: 13500,
    originalPrice: 15000,
    discountPercentage: 11,
    image: "data:image/jpeg;base64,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",
    additionalImages: [
      "/images/luxury_watch_rolex_style_1794307329032.webp",
      "data:image/jpeg;base64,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"
    ],
    description: "The archetype of the diver’s watch. Featuring a unidirectional rotatable bezel with Cerachrom insert and solid Oystersteel link bracelet.",
    craftsmanship: "Hand-assembled in Geneva, Switzerland with calibre 3235 automatic movement featuring a 70-hour power reserve.",
    colors: [
      { name: "Ocean Blue", hex: "#1264D8" },
      { name: "Midnight Black", hex: "#18181B" },
      { name: "Silver Steel", hex: "#CBD5E1" }
    ],
    specs: {
      caseMaterial: "Oystersteel 904L",
      strapMaterial: "Oystersteel Link",
      movement: "Perpetual Calibre 3235 Automatic",
      waterResistance: "300m / 1000 ft",
      caseDiameter: "41 mm",
      glassType: "Scratch-resistant Sapphire with Cyclops Lens",
      powerReserve: "70 Hours",
      warrantyYears: 5
    },
    rating: 4.9,
    reviewCount: 48,
    reviews: [
      {
        id: "r1",
        userName: "Marcus Vance",
        rating: 5,
        date: "2026-10-15",
        comment: "The wrist presence is second to none. The blue sunray finish catches light remarkably.",
        verified: true
      },
      {
        id: "r2",
        userName: "Elena Rostova",
        rating: 5,
        date: "2026-09-28",
        comment: "Exquisite packaging and lightning fast international delivery from Chronos.",
        verified: true
      }
    ],
    stock: 3,
    isFeatured: true,
    isBestSeller: true,
    category: "Diver"
  },
  {
    id: "chronos-patek-calatrava",
    name: "Calatrava Grand Complication Rose Gold",
    brand: "Patek Philippe",
    collection: "Calatrava Heritage",
    price: 34500,
    originalPrice: 38000,
    discountPercentage: 9,
    image: "/images/luxury_watch_patek_style_1794307328649.webp",
    additionalImages: [
      "/images/luxury_watch_patek_style_1794307328649.webp",
      "/images/watch_patek_nautilus_1794307428852.webp"
    ],
    description: "Pure elegance since 1932. Encased in 18k rose gold with an ivory sunburst dial and alligator strap with hand-stitched detail.",
    craftsmanship: "Equipped with ultra-thin self-winding mechanical calibre 240, finished with the Patek Philippe seal of excellence.",
    colors: [
      { name: "Warm Rose Gold", hex: "#E0A96D" },
      { name: "Pure Ivory", hex: "#FAF8F5" },
      { name: "Chestnut Brown", hex: "#5C3A21" }
    ],
    specs: {
      caseMaterial: "18k Rose Gold",
      strapMaterial: "Hand-stitched Alligator Leather",
      movement: "Calibre 240 Self-Winding",
      waterResistance: "30m / 100 ft",
      caseDiameter: "39 mm",
      glassType: "Sapphire Crystal Case Back",
      powerReserve: "48 Hours",
      warrantyYears: 5
    },
    rating: 5.0,
    reviewCount: 29,
    reviews: [
      {
        id: "r3",
        userName: "Lord Sterling",
        rating: 5,
        date: "2026-11-01",
        comment: "An heirloom piece for future generations. Outstanding craftsmanship.",
        verified: true
      }
    ],
    stock: 2,
    isFeatured: true,
    isLimitedEdition: true,
    category: "Dress"
  },
  {
    id: "chronos-patek-nautilus",
    name: "Nautilus Steel Blue Dial",
    brand: "Patek Philippe",
    collection: "Nautilus Sports",
    price: 48500,
    originalPrice: 52000,
    discountPercentage: 7,
    image: "/images/watch_patek_nautilus_1794307428852.webp",
    additionalImages: [
      "/images/watch_patek_nautilus_1794307428852.webp"
    ],
    description: "The quintessential luxury sport watch design by Gérald Genta, featuring a porthole case structure and horizontally embossed blue dial.",
    craftsmanship: "Bevelled edges, satin-brushed finish, self-winding mechanical movement with date display.",
    colors: [
      { name: "Oceanic Blue", hex: "#1264D8" },
      { name: "Brushed Steel", hex: "#94A3B8" }
    ],
    specs: {
      caseMaterial: "Satin Stainless Steel",
      strapMaterial: "Integrated Steel Bracelet",
      movement: "Calibre 26-330 S C Automatic",
      waterResistance: "120m / 400 ft",
      caseDiameter: "40 mm",
      glassType: "Dual Anti-reflective Sapphire",
      powerReserve: "45 Hours",
      warrantyYears: 5
    },
    rating: 4.95,
    reviewCount: 62,
    reviews: [
      {
        id: "r4",
        userName: "Henri De Valois",
        rating: 5,
        date: "2026-10-20",
        comment: "Flawless integrated bracelet design. Unmatched comfort and aesthetic.",
        verified: true
      }
    ],
    stock: 1,
    isFeatured: true,
    isBestSeller: true,
    category: "Automatic"
  },
  {
    id: "chronos-omega-speedmaster",
    name: "Speedmaster Professional Moonwatch",
    brand: "Omega",
    collection: "Moonwatch",
    price: 7600,
    originalPrice: 8200,
    discountPercentage: 7,
    image: "/images/watch_omega_speedmaster_1794307428053.webp",
    additionalImages: [
      "/images/watch_omega_speedmaster_1794307428053.webp"
    ],
    description: "The legendary Moonwatch tested and qualified by NASA for all manned space missions since 1965.",
    craftsmanship: "Co-Axial Master Chronometer Calibre 3861 manual-winding chronograph movement, resistant to magnetic fields up to 15,000 gauss.",
    colors: [
      { name: "Obsidian Black", hex: "#0F172A" },
      { name: "Refined Steel", hex: "#CBD5E1" }
    ],
    specs: {
      caseMaterial: "Stainless Steel",
      strapMaterial: "Polished-brushed Steel Bracelet",
      movement: "Omega Calibre 3861 Manual-Wind",
      waterResistance: "50m / 167 ft",
      caseDiameter: "42 mm",
      glassType: "Hesalite Crystal / Sapphire",
      powerReserve: "50 Hours",
      warrantyYears: 5
    },
    rating: 4.88,
    reviewCount: 112,
    reviews: [
      {
        id: "r5",
        userName: "David K.",
        rating: 5,
        date: "2026-09-12",
        comment: "A true icon of space exploration history. The manual wind mechanism feels incredible.",
        verified: true
      }
    ],
    stock: 5,
    isBestSeller: true,
    category: "Chronograph"
  },
  {
    id: "chronos-tag-monaco",
    name: "Monaco Calibre 11 Automatic Racing",
    brand: "TAG Heuer",
    collection: "Monaco Motorsport",
    price: 6900,
    originalPrice: 7500,
    discountPercentage: 8,
    image: "/images/watch_tag_heuer_monaco_1794307429348.webp",
    additionalImages: [
      "/images/watch_tag_heuer_monaco_1794307429348.webp"
    ],
    description: "The iconic square-cased racing chronograph made famous by Steve McQueen in Le Mans.",
    craftsmanship: "Features left-hand crown positioning, blue dial with silver sub-dials and red racing accents.",
    colors: [
      { name: "Monaco Racing Blue", hex: "#1E3A8A" },
      { name: "Perforated Calfskin", hex: "#451A03" }
    ],
    specs: {
      caseMaterial: "Fine-Brushed Steel",
      strapMaterial: "Perforated Black Calfskin Leather",
      movement: "TAG Heuer Calibre 11 Automatic",
      waterResistance: "100m / 330 ft",
      caseDiameter: "39 mm x 39 mm",
      glassType: "Domed Sapphire Crystal",
      powerReserve: "40 Hours",
      warrantyYears: 3
    },
    rating: 4.85,
    reviewCount: 37,
    reviews: [
      {
        id: "r6",
        userName: "Sebastian Vettel Fan",
        rating: 5,
        date: "2026-10-04",
        comment: "The square geometry is bold and unmistakable. Legendary racing heritage.",
        verified: true
      }
    ],
    stock: 4,
    isNewArrival: true,
    category: "Chronograph"
  },
  {
    id: "chronos-tissot-prx",
    name: "PRX Powermatic 80 Blue Dial",
    brand: "Tissot",
    collection: "PRX Modern Vintage",
    price: 725,
    originalPrice: 795,
    discountPercentage: 9,
    image: "/images/watch_tissot_prx_1794307428991.webp",
    additionalImages: [
      "/images/watch_tissot_prx_1794307428991.webp"
    ],
    description: "An evocative 1978 design featuring a slim 316L steel case, integrated bracelet, and distinctive waffle-pattern blue dial.",
    craftsmanship: "Powermatic 80 movement with Nivachron hairspring offering anti-magnetic precision and an extraordinary 80-hour power reserve.",
    colors: [
      { name: "Royal Waffle Blue", hex: "#1264D8" },
      { name: "Satin Stainless", hex: "#E2E8F0" }
    ],
    specs: {
      caseMaterial: "316L Stainless Steel",
      strapMaterial: "Integrated Steel Quick-release",
      movement: "Powermatic 80.111 Swiss Automatic",
      waterResistance: "100m / 330 ft",
      caseDiameter: "40 mm",
      glassType: "Anti-reflective Sapphire",
      powerReserve: "80 Hours",
      warrantyYears: 2
    },
    rating: 4.92,
    reviewCount: 210,
    reviews: [
      {
        id: "r7",
        userName: "Alex Chen",
        rating: 5,
        date: "2026-11-05",
        comment: "Best value Swiss automatic watch on the market today. The 80-hour power reserve is super convenient.",
        verified: true
      }
    ],
    stock: 12,
    isBestSeller: true,
    isNewArrival: true,
    category: "Automatic"
  },
  {
    id: "chronos-seiko-presage",
    name: "Presage Craftsmanship Emerald Sunburst",
    brand: "Seiko",
    collection: "Presage Cocktail Time",
    price: 595,
    originalPrice: 650,
    discountPercentage: 8,
    image: "/images/watch_seiko_presage_1794307430470.webp",
    additionalImages: [
      "/images/watch_seiko_presage_1794307430470.webp"
    ],
    description: "Inspired by classical Japanese cocktail bars. Features a radiant guilloché emerald green dial with applied faceted indices.",
    craftsmanship: "Self-winding 4R35 automatic movement with manual winding capability and see-through exhibition case back.",
    colors: [
      { name: "Emerald Green", hex: "#064E3B" },
      { name: "Rich Cognac", hex: "#78350F" }
    ],
    specs: {
      caseMaterial: "Polished Stainless Steel",
      strapMaterial: "Genuine Calfskin Leather with Deployant Clasp",
      movement: "Seiko 4R35 Automatic",
      waterResistance: "50m / 165 ft",
      caseDiameter: "40.5 mm",
      glassType: "Box-shaped Hardlex Crystal",
      powerReserve: "41 Hours",
      warrantyYears: 3
    },
    rating: 4.86,
    reviewCount: 94,
    reviews: [
      {
        id: "r8",
        userName: "Kenji Sato",
        rating: 5,
        date: "2026-09-18",
        comment: "The green dial plays with light in mesmerising ways. Truly artistic Japanese horology.",
        verified: true
      }
    ],
    stock: 8,
    isFeatured: true,
    category: "Dress"
  },
  {
    id: "chronos-casio-edifice",
    name: "Edifice Solar Chronograph Steel",
    brand: "Casio",
    collection: "Edifice High-Tech",
    price: 340,
    originalPrice: 390,
    discountPercentage: 13,
    image: "/images/luxury_watch_hero_banner_1794307328466.webp",
    additionalImages: [
      "/images/luxury_watch_hero_banner_1794307328466.webp"
    ],
    description: "High-performance solar powered chronograph with multi-layer carbon look dial and solid stainless link strap.",
    craftsmanship: "Tough Solar power system charging from minimal light sources, 1/1000th second split chronograph.",
    colors: [
      { name: "Cobalt Blue", hex: "#1264D8" },
      { name: "Gunmetal Steel", hex: "#475569" }
    ],
    specs: {
      caseMaterial: "Solid Stainless Steel",
      strapMaterial: "Solid Metal Link",
      movement: "Casio Solar Quartz Chrono",
      waterResistance: "100m / 330 ft",
      caseDiameter: "43 mm",
      glassType: "Mineral Glass",
      powerReserve: "6 Months Solar",
      warrantyYears: 2
    },
    rating: 4.75,
    reviewCount: 156,
    reviews: [
      {
        id: "r9",
        userName: "Robert Taylor",
        rating: 5,
        date: "2026-08-30",
        comment: "Durable, precise, never needs battery replacement. Perfect everyday driver.",
        verified: true
      }
    ],
    stock: 15,
    category: "Chronograph"
  },
  {
    id: "chronos-citizen-eco-titanium",
    name: "Super Titanium Eco-Drive Diver",
    brand: "Citizen",
    collection: "Promaster Marine",
    price: 650,
    originalPrice: 725,
    discountPercentage: 10,
    image: "data:image/jpeg;base64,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",
    additionalImages: [
      "/images/luxury_watch_rolex_style_1794307329032.webp"
    ],
    description: "Crafted from proprietary Super Titanium—5 times harder and 40% lighter than stainless steel.",
    craftsmanship: "Eco-Drive technology powered by any natural or artificial light source.",
    colors: [
      { name: "Titanium Matte Gray", hex: "#64748B" },
      { name: "Deep Sea Blue", hex: "#082B59" }
    ],
    specs: {
      caseMaterial: "Super Titanium Duratect",
      strapMaterial: "Titanium Bracelet",
      movement: "Citizen Eco-Drive B612",
      waterResistance: "200m / 660 ft ISO Certified",
      caseDiameter: "42 mm",
      glassType: "Non-reflective Sapphire",
      powerReserve: "270 Days",
      warrantyYears: 5
    },
    rating: 4.82,
    reviewCount: 78,
    reviews: [
      {
        id: "r10",
        userName: "Niels Lindqvist",
        rating: 5,
        date: "2026-10-11",
        comment: "Amazingly lightweight on the wrist yet indestructible during scuba dives.",
        verified: true
      }
    ],
    stock: 6,
    category: "Diver"
  },
  {
    id: "chronos-hublot-bigbang",
    name: "Big Bang Ceramic Blue Automatic",
    brand: "Hublot",
    collection: "Big Bang Fusion",
    price: 18900,
    originalPrice: 21000,
    discountPercentage: 10,
    image: "/images/watch_patek_nautilus_1794307428852.webp",
    additionalImages: [
      "/images/watch_patek_nautilus_1794307428852.webp"
    ],
    description: "The groundbreaking art of fusion. High-tech blue ceramic bezel with skeleton dial and structured rubber strap.",
    craftsmanship: "HUB1112 self-winding movement with titanium H-shaped bezel screws.",
    colors: [
      { name: "High-Tech Blue Ceramic", hex: "#1D4ED8" },
      { name: "Structured Rubber Black", hex: "#09090B" }
    ],
    specs: {
      caseMaterial: "Microblasted Blue Ceramic",
      strapMaterial: "Lined Black Rubber Strap",
      movement: "HUB1112 Self-Winding",
      waterResistance: "100m / 330 ft",
      caseDiameter: "42 mm",
      glassType: "Sapphire with Anti-reflective Treatment",
      powerReserve: "42 Hours",
      warrantyYears: 3
    },
    rating: 4.9,
    reviewCount: 31,
    reviews: [
      {
        id: "r11",
        userName: "Gianni Versace Jr.",
        rating: 5,
        date: "2026-10-25",
        comment: "Bold fashion forward luxury. The ceramic texture resists scratch beautifully.",
        verified: true
      }
    ],
    stock: 2,
    isLimitedEdition: true,
    category: "Automatic"
  },
  {
    id: "chronos-fossil-townsman",
    name: "Townsman Automatic Amber Skeleton",
    brand: "Fossil",
    collection: "Townsman Classic",
    price: 240,
    originalPrice: 280,
    discountPercentage: 14,
    image: "/images/watch_seiko_presage_1794307430470.webp",
    additionalImages: [
      "/images/watch_seiko_presage_1794307430470.webp"
    ],
    description: "Vintage-inspired open heart automatic movement revealing mechanical gears inside a polished stainless case.",
    craftsmanship: "Japanese automatic self-winding movement with exhibition crystal back.",
    colors: [
      { name: "Saddle Tan Leather", hex: "#9A3412" },
      { name: "Rose Gold Trim", hex: "#FDBA74" }
    ],
    specs: {
      caseMaterial: "Rose Gold Tone Stainless Steel",
      strapMaterial: "Genuine Amber Leather",
      movement: "Automatic Skeleton Mechanical",
      waterResistance: "50m / 165 ft",
      caseDiameter: "44 mm",
      glassType: "Hardened Mineral",
      powerReserve: "40 Hours",
      warrantyYears: 2
    },
    rating: 4.7,
    reviewCount: 88,
    reviews: [
      {
        id: "r12",
        userName: "James O'Connor",
        rating: 4,
        date: "2026-09-02",
        comment: "Love watching the gears turn. High quality leather strap.",
        verified: true
      }
    ],
    stock: 10,
    category: "Dress"
  }
];

export const FAQS = [
  {
    category: "Authenticity & Guarantee",
    question: "Are all watches sold on Chronos 100% authentic?",
    answer: "Yes. Chronos is an authorized luxury watch retailer. Every timepiece comes with original manufacturer international warranty papers, serialized authenticity cards, and factory seals."
  },
  {
    category: "Shipping & Delivery",
    question: "What are your international shipping timelines and costs?",
    answer: "We offer complimentary worldwide express insured shipping via DHL Express & FedEx Priority on all orders over $500. Delivery typically takes 2–4 business days with signature required upon receipt."
  },
  {
    category: "Returns & Exchanges",
    question: "What is your return policy?",
    answer: "We offer a 30-day hassle-free return window for unworn timepieces in original condition with protective plastics intact. Full refunds are processed within 48 hours of inspection."
  },
  {
    category: "Servicing & Care",
    question: "Do you offer watch maintenance and strap fitting services?",
    answer: "Our master horologists in Geneva and New York provide complimentary sizing, strap adjustments, and multi-year service checks for all Chronos customers."
  }
];
