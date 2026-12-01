export type ServiceCategoryId =
  | "hair"
  | "skin-spa"
  | "nails-mehndi"
  | "bridal";

export interface SalonService {
  id: string;
  name: string;
  category: ServiceCategoryId;
  duration: string;
  summary: string;
  highlights: string[];
  popular?: boolean;
}

export interface ServiceCategory {
  id: ServiceCategoryId;
  label: string;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "hair",
    label: "Hair Studio",
    eyebrow: "Cut · Color · Spa",
    title: "Precision Haircuts, Color & Restorative Hair Spa",
    description:
      "Tailored cuts, glossy blowouts, dimensional coloring, and deep-nourishing hair spa rituals crafted for Indian hair textures.",
    image: "/images/hair-studio.jpg",
  },
  {
    id: "skin-spa",
    label: "Skin & Body Spa",
    eyebrow: "Glow · Relaxation · Care",
    title: "Signature Facials, Skin Care & Rejuvenating Body Spa",
    description:
      "Targeted glow facials, gentle herbal and salon-grade skin rituals, full-body relaxation spa, and hygienic waxing in complete ladies-only privacy.",
    image: "/images/hero-bridal.jpg",
  },
  {
    id: "nails-mehndi",
    label: "Nails & Mehndi",
    eyebrow: "Hands · Feet · Henna Art",
    title: "Manicure, Pedicure & Custom Bridal Mehndi",
    description:
      "Spa manicures, soothing pedicures, and intricate dark-stain mehndi artistry designed for weddings, festivals, and special occasions.",
    image: "/images/bridal-muhurtham.jpg",
  },
  {
    id: "bridal",
    label: "Bridal Makeovers",
    eyebrow: "Muhurtham · Haldi · Reception",
    title: "Signature South Indian & Contemporary Bridal Makeovers",
    description:
      "Sweat-resistant, camera-ready HD and bespoke bridal makeovers coordinated smoothly with saree draping, temple jewellery, and floral hair styling.",
    image: "/images/bridal-muhurtham.jpg",
  },
];

export const SALON_SERVICES: SalonService[] = [
  // Hair Studio
  {
    id: "haircuts",
    name: "Designer Haircuts",
    category: "hair",
    duration: "45 mins",
    summary:
      "Face-framing layers, feather cuts, U/V trims, and personalized consultations tailored to your natural volume and daily routine.",
    highlights: ["Face-shape consultation", "Wash & blow-dry finish", "Split-end care"],
    popular: true,
  },
  {
    id: "hair-styling",
    name: "Occasion Hair Styling",
    category: "hair",
    duration: "45–60 mins",
    summary:
      "Soft Hollywood waves, bouncy blowouts, braided half-up styles, and traditional flower-adorned buns for parties and family events.",
    highlights: ["Heat-protected styling", "Long-hold finish", "Floral & accessory pinning"],
  },
  {
    id: "hair-coloring-treatments",
    name: "Hair Coloring & Treatments",
    category: "hair",
    duration: "90–180 mins",
    summary:
      "Ammonia-conscious global color, root touch-ups, rich highlights, and smoothing or repair treatments for silky manageability.",
    highlights: ["Custom shade matching", "Shine-lock conditioning", "Damage repair care"],
    popular: true,
  },
  {
    id: "hair-spa",
    name: "Nourishing Hair Spa",
    category: "hair",
    duration: "60 mins",
    summary:
      "Deep-conditioning scalp massage, steam infusion, and moisture therapy to revive dry strands, soothe tension, and boost natural luster.",
    highlights: ["Scalp acupressure massage", "Deep follicle hydration", "Frizz control"],
  },

  // Skin & Body Spa
  {
    id: "facials",
    name: "Glow & Radiance Facials",
    category: "skin-spa",
    duration: "60 mins",
    summary:
      "Customized de-tan, brightening, hydrating, and herbal facials selected after assessing your skin type for an instant, healthy glow.",
    highlights: ["Skin-type assessment", "Gentle extraction & mask", "Lymphatic facial massage"],
    popular: true,
  },
  {
    id: "skin-care",
    name: "Targeted Skin Care Rituals",
    category: "skin-spa",
    duration: "45 mins",
    summary:
      "Clean-ups, under-eye revitalization, de-tan packs, and gentle skin maintenance designed to keep your complexion clear and balanced.",
    highlights: ["Pore-refining clean-up", "Soothing botanical serums", "Sun-tan recovery"],
  },
  {
    id: "body-spa",
    name: "Relaxing Body Spa",
    category: "skin-spa",
    duration: "75–90 mins",
    summary:
      "Full-body aromatic exfoliation, soothing massage, and skin polishing in a peaceful, private ladies-only suite.",
    highlights: ["Aromatic body scrub", "Stress-relief massage", "Velvet-soft skin finish"],
  },
  {
    id: "waxing",
    name: "Hygienic Waxing & Grooming",
    category: "skin-spa",
    duration: "30–60 mins",
    summary:
      "Gentle Rica, chocolate, and classic waxing along with precision threading for smooth, irritation-free results.",
    highlights: ["Single-use hygiene tools", "Soothing post-wax gel", "Gentle on sensitive skin"],
  },

  // Nails & Mehndi
  {
    id: "manicure",
    name: "Spa Manicure",
    category: "nails-mehndi",
    duration: "40 mins",
    summary:
      "Warm soak, gentle cuticle shaping, hand exfoliation, relaxing massage, and glossy polish for refined, well-groomed hands.",
    highlights: ["Cuticle & nail shaping", "Moisturizing hand mask", "Classic or shimmer polish"],
  },
  {
    id: "pedicure",
    name: "Restorative Pedicure",
    category: "nails-mehndi",
    duration: "50 mins",
    summary:
      "Heel smoothing, aromatic foot soak, scrub, calf massage, and tidy nail finishing to refresh tired feet.",
    highlights: ["Heel & callus smoothing", "Warm aromatic soak", "Relaxing foot massage"],
  },
  {
    id: "mehndi",
    name: "Bridal & Festive Mehndi",
    category: "nails-mehndi",
    duration: "By design",
    summary:
      "Fine-detail Telugu bridal motifs, Arabic trails, and festive mehndi crafted with natural henna cones for a rich, dark stain.",
    highlights: ["100% natural henna paste", "Custom bridal motifs", "Guest & family group bookings"],
    popular: true,
  },

  // Bridal Makeovers
  {
    id: "bridal-muhurtham",
    name: "Signature Telugu Muhurtham Bridal",
    category: "bridal",
    duration: "Full Session",
    summary:
      "Long-lasting, sweat-proof HD bridal makeup paired with traditional kohl-defined eyes, temple jewellery setting, Kanjivaram saree draping, and floral jadai.",
    highlights: ["Sweat-resistant HD base", "Saree & jewellery pinning", "Traditional jadai & gajra"],
    popular: true,
  },
  {
    id: "bridal-reception",
    name: "Reception & Engagement Glam",
    category: "bridal",
    duration: "2.5–3 hours",
    summary:
      "Luminous contemporary glam with soft smokey or shimmer eyes, sculpted glow, and modern hair waves for Nischitartham and Reception evenings.",
    highlights: ["Flash-friendly finish", "Custom lash styling", "Gown or lehenga draping"],
  },
  {
    id: "bridal-haldi-prebridal",
    name: "Pellikooturu, Haldi & Pre-Bridal Care",
    category: "bridal",
    duration: "Custom Plan",
    summary:
      "Fresh dewy Haldi looks plus multi-week pre-bridal skin polishing, hair spa, waxing, and manicure-pedicure prep tailored to your wedding calendar.",
    highlights: ["30-day glow roadmap", "Fresh floral hair styling", "Smooth staff coordination"],
  },
];

export interface BridalStep {
  phase: string;
  title: string;
  detail: string;
}

export const BRIDAL_JOURNEY: BridalStep[] = [
  {
    phase: "01 · Consultation",
    title: "Look & Saree Coordination",
    detail:
      "We review your Muhurtham saree, jewellery, skin tone, and ceremony timings to plan a cohesive, timeless bridal look.",
  },
  {
    phase: "02 · Pre-Bridal Glow",
    title: "Skin, Hair & Mehndi Prep",
    detail:
      "Structured pre-bridal facials, hair spa, body spa, waxing, manicure-pedicure, and rich natural bridal mehndi.",
  },
  {
    phase: "03 · Wedding Day",
    title: "Calm, Punctual Execution",
    detail:
      "Friendly team coordination ensures your HD makeup, saree pleats, temple jewellery, and fresh flowers come together without rush.",
  },
];
