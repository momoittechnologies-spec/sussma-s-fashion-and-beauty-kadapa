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
    label: "Hair",
    eyebrow: "Cuts · Color · Spa",
    title: "Haircuts, Hairstyles, Color & Hair Spa",
    description:
      "Clean trims, stylish cuts, natural hair color, and relaxing hair spa for healthy, easy-to-manage hair.",
    image: "/images/hair-studio.jpg",
  },
  {
    id: "skin-spa",
    label: "Skin & Spa",
    eyebrow: "Glow · Relax · Care",
    title: "Glowing Facials, Skin Care & Full Body Spa",
    description:
      "Gentle facials, tan removal, relaxing full-body spa, and clean waxing and threading in complete privacy.",
    image: "/images/hero-bridal.jpg",
  },
  {
    id: "nails-mehndi",
    label: "Nails & Mehndi",
    eyebrow: "Hands · Feet · Henna",
    title: "Manicure, Pedicure & Bridal Mehndi",
    description:
      "Clean hand and foot care to leave your nails neat and soft, plus natural mehndi that gives a rich dark color.",
    image: "/images/bridal-muhurtham.jpg",
  },
  {
    id: "bridal",
    label: "Bridal",
    eyebrow: "Wedding · Haldi · Reception",
    title: "Wedding Day, Haldi & Reception Bridal Makeup",
    description:
      "Long-lasting bridal makeup that stays fresh all day, paired with neat saree draping, jewellery setting, and flower hair styling.",
    image: "/images/bridal-muhurtham.jpg",
  },
];

export const SALON_SERVICES: SalonService[] = [
  // Hair
  {
    id: "haircuts",
    name: "Haircuts & Trims",
    category: "hair",
    duration: "45 mins",
    summary:
      "Layers, feather cuts, and U or V trims shaped to suit your face and everyday style.",
    highlights: ["Suits your face shape", "Hair wash & blow-dry", "Split-end trim"],
    popular: true,
  },
  {
    id: "hair-styling",
    name: "Party Hairstyles",
    category: "hair",
    duration: "45–60 mins",
    summary:
      "Soft curls, neat blowouts, braids, and traditional flower buns for weddings and family functions.",
    highlights: ["Gentle heat styling", "Stays neat for hours", "Flower & pin setting"],
  },
  {
    id: "hair-coloring-treatments",
    name: "Hair Color & Care",
    category: "hair",
    duration: "90–180 mins",
    summary:
      "Full hair color, root touch-ups, soft highlights, and smoothing care to keep your hair shiny and frizz-free.",
    highlights: ["Shades that suit you", "Soft, shiny finish", "Dry hair repair"],
    popular: true,
  },
  {
    id: "hair-spa",
    name: "Hair Spa",
    category: "hair",
    duration: "60 mins",
    summary:
      "A soothing head massage, warm steam, and deep moisture cream to soften dry hair and help you relax.",
    highlights: ["Relaxing head massage", "Softens dry hair", "Reduces frizz"],
  },

  // Skin & Spa
  {
    id: "facials",
    name: "Glowing Facials",
    category: "skin-spa",
    duration: "60 mins",
    summary:
      "Tan-removal, brightening, and herbal facials picked for your skin type to give you a fresh, natural glow.",
    highlights: ["Checked for your skin", "Gentle clean-up & mask", "Relaxing face massage"],
    popular: true,
  },
  {
    id: "skin-care",
    name: "Clean-Ups & Skin Care",
    category: "skin-spa",
    duration: "45 mins",
    summary:
      "Simple face clean-ups, under-eye care, and tan-removal packs to keep your skin clear, soft, and fresh.",
    highlights: ["Deep pore clean-up", "Soothing skin pack", "Sun-tan care"],
  },
  {
    id: "body-spa",
    name: "Full Body Spa",
    category: "skin-spa",
    duration: "75–90 mins",
    summary:
      "A calming full-body scrub and relaxing massage in our private ladies-only room to refresh tired skin.",
    highlights: ["Gentle body scrub", "Relaxing massage", "Soft, smooth skin"],
  },
  {
    id: "waxing",
    name: "Waxing & Threading",
    category: "skin-spa",
    duration: "30–60 mins",
    summary:
      "Gentle Rica, chocolate, and regular waxing along with clean eyebrow and upper-lip threading for smooth skin.",
    highlights: ["Clean, fresh tools", "Cooling after-wax gel", "Gentle on sensitive skin"],
  },

  // Nails & Mehndi
  {
    id: "manicure",
    name: "Manicure (Hand Care)",
    category: "nails-mehndi",
    duration: "40 mins",
    summary:
      "Warm hand soak, nail shaping, gentle scrub, hand massage, and neat nail polish for clean, soft hands.",
    highlights: ["Nail & cuticle care", "Soft hand mask", "Neat nail polish"],
  },
  {
    id: "pedicure",
    name: "Pedicure (Foot Care)",
    category: "nails-mehndi",
    duration: "50 mins",
    summary:
      "Heel cleaning, warm foot soak, scrub, leg massage, and tidy nail polish to relax tired feet.",
    highlights: ["Smooths cracked heels", "Warm foot soak", "Relaxing foot massage"],
  },
  {
    id: "mehndi",
    name: "Bridal & Festive Mehndi",
    category: "nails-mehndi",
    duration: "By design",
    summary:
      "Pretty Telugu bridal designs, Arabic patterns, and festival mehndi made with pure natural henna for a deep stain.",
    highlights: ["100% natural henna", "Custom bridal designs", "Family group bookings"],
    popular: true,
  },

  // Bridal
  {
    id: "bridal-muhurtham",
    name: "Wedding Day Bridal Makeup",
    category: "bridal",
    duration: "Full Session",
    summary:
      "Long-lasting bridal makeup that handles heat and cameras well, plus neat saree draping, temple jewellery setting, and flower jadai.",
    highlights: ["Stays fresh all day", "Saree & jewel pinning", "Flower jadai & gajra"],
    popular: true,
  },
  {
    id: "bridal-reception",
    name: "Engagement & Reception Makeup",
    category: "bridal",
    duration: "2.5–3 hours",
    summary:
      "Soft, glowing makeup with pretty eye shades and modern hairstyles for your Engagement or Reception evening.",
    highlights: ["Looks great in photos", "Natural lash styling", "Gown or saree draping"],
  },
  {
    id: "bridal-haldi-prebridal",
    name: "Haldi & Pre-Wedding Care",
    category: "bridal",
    duration: "Custom Plan",
    summary:
      "Fresh, natural Haldi looks plus pre-wedding facials, hair spa, waxing, and hand-foot care planned before your big day.",
    highlights: ["30-day glow plan", "Fresh flower hair look", "Friendly staff support"],
  },
];

export interface BridalStep {
  phase: string;
  title: string;
  detail: string;
}

export const BRIDAL_JOURNEY: BridalStep[] = [
  {
    phase: "01 · Plan Your Look",
    title: "Saree & Look Discussion",
    detail:
      "We check your wedding saree, jewellery, skin tone, and function timings so your bridal look feels just right.",
  },
  {
    phase: "02 · Pre-Wedding Care",
    title: "Skin, Hair & Mehndi",
    detail:
      "Simple pre-wedding facials, hair spa, body spa, waxing, hand-foot care, and dark natural bridal mehndi.",
  },
  {
    phase: "03 · Wedding Day",
    title: "Calm & On-Time Ready",
    detail:
      "Our friendly team works smoothly together so your makeup, saree pleats, jewellery, and flowers are ready without any rush.",
  },
];
