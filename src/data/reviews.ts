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
      "Very welcoming, ladies-only atmosphere in Viswanathapuram. The staff listens patiently, coordinates smoothly without waiting, and the pricing feels very fair compared to other salons in Kadapa.",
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

export interface LookbookItem {
  id: string;
  title: string;
  category: "Bridal" | "Hair" | "Skin & Spa" | "Mehndi" | "Academy";
  image: string;
  caption: string;
}

export const LOOKBOOK_ITEMS: LookbookItem[] = [
  {
    id: "look-1",
    title: "Regal Telugu Muhurtham Bridal",
    category: "Bridal",
    image: "/images/bridal-muhurtham.jpg",
    caption: "Warm gold-terracotta eyes, HD base & traditional floral jadai",
  },
  {
    id: "look-2",
    title: "Editorial Berry & Gold Glam",
    category: "Bridal",
    image: "/images/hero-bridal.jpg",
    caption: "Reception & evening spotlight makeup crafted for camera glow",
  },
  {
    id: "look-3",
    title: "Glossy Layered Waves & Color",
    category: "Hair",
    image: "/images/hair-studio.jpg",
    caption: "Dimensional tone with bouncy salon blowout finish",
  },
  {
    id: "look-4",
    title: "Sussma's Signature Studio Seal",
    category: "Academy",
    image: "/images/logo.jpg",
    caption: "Ladies-only beauty salon & fashion academy in Viswanathapuram",
  },
];
