export interface ClientReview {
  id: string;
  author: string;
  serviceTag: string;
  rating: number;
  quote: string;
  highlight: string;
}

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: "rev-1",
    author: "Lakshmi P.",
    serviceTag: "Bridal Makeover · Kadapa",
    rating: 5,
    highlight: "Flawless Bridal Work",
    quote:
      "Booked my wedding makeover at Sussma's and felt completely at ease. The base stayed fresh through every ritual and the saree draping with temple jewellery was effortless.",
  },
  {
    id: "rev-2",
    author: "Swapna R.",
    serviceTag: "Haircut & Facial",
    rating: 5,
    highlight: "Friendly Staff & Clean Studio",
    quote:
      "Very welcoming, ladies-only atmosphere in Vishwanathapuram. The staff listens patiently, coordinates smoothly without waiting, and takes genuine care of your skin and hair.",
  },
  {
    id: "rev-3",
    author: "Anusha K.",
    serviceTag: "Academy Student",
    rating: 5,
    highlight: "Supportive Practical Training",
    quote:
      "Joining the beauty and fashion course gave me real confidence. Every haircut and makeup technique was demonstrated step by step until I got it right.",
  },
  {
    id: "rev-4",
    author: "Divya M.",
    serviceTag: "Bridal Party & Mehndi",
    rating: 5,
    highlight: "Smooth Coordination",
    quote:
      "Our entire family booked hair styling, mehndi, and party makeup together. Everyone looked radiant and we were ready right on schedule.",
  },
];

export type LookbookCategory = "Bridal" | "Hair" | "Skin & Spa" | "Academy";

export interface LookbookItem {
  id: string;
  title: string;
  category: LookbookCategory;
  tag: string;
  image: string;
  caption: string;
}

export const LOOKBOOK_ITEMS: LookbookItem[] = [
  {
    id: "look-1",
    title: "Regal Telugu Muhurtham Bridal",
    category: "Bridal",
    tag: "HD Base & Jadai",
    image: "/images/bridal-muhurtham.jpg",
    caption:
      "Warm gold-terracotta eyes, sweat-resistant HD base, Kanjivaram draping & fresh jasmine floral jadai.",
  },
  {
    id: "look-2",
    title: "Editorial Berry & Gold Glam",
    category: "Bridal",
    tag: "Reception & Engagement",
    image: "/images/hero-bridal.jpg",
    caption:
      "Flash-friendly sculpted radiance and soft shimmer eyes tailored for evening receptions & Nischitartham.",
  },
  {
    id: "look-3",
    title: "Glossy Layered Waves & Color",
    category: "Hair",
    tag: "Cut & Blowout",
    image: "/images/hair-studio.jpg",
    caption:
      "Face-framing layers, dimensional color tone, and bouncy salon blowout crafted for natural movement.",
  },
  {
    id: "look-4",
    title: "Silk-Smooth Hair Spa & Repair",
    category: "Hair",
    tag: "Cysteine · Botox · Spa",
    image: "/images/hero-beauty.jpg",
    caption:
      "Deep-conditioning scalp ritual and frizz-control finish for lustrous, easy-to-manage everyday hair.",
  },
  {
    id: "look-5",
    title: "Luminous Pre-Bridal Glow Facial",
    category: "Skin & Spa",
    tag: "Herbal & Glow Care",
    image: "/images/hero-beauty.jpg",
    caption:
      "Gentle herbal and salon-grade skin assessment, lymphatic massage, and de-tan brightening before big occasions.",
  },
  {
    id: "look-6",
    title: "Dewy Pellikooturu & Body Polishing",
    category: "Skin & Spa",
    tag: "Private Ladies Suite",
    image: "/images/hero-bridal.jpg",
    caption:
      "Relaxing aromatic body spa, hygienic grooming, and breathable hydration in complete ladies-only privacy.",
  },
  {
    id: "look-7",
    title: "Hands-On Bridal & Hair Mastery",
    category: "Academy",
    tag: "Live Studio Practice",
    image: "/images/hair-studio.jpg",
    caption:
      "Step-by-step live demonstrations in precision haircuts, bridal styling, and client consultation skills.",
  },
  {
    id: "look-8",
    title: "Sussma's Certified Academy Seal",
    category: "Academy",
    tag: "Career & Boutique Track",
    image: "/images/logo.jpg",
    caption:
      "Empowering women in Vishwanathapuram, Kadapa with practical Beauty Salon & Fashion Designing certification.",
  },
];
