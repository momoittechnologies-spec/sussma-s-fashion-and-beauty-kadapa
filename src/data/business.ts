export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://sussma-s-fashion-and-beauty-kadapa.momoit-technologies.workers.dev";

export const BUSINESS = {
  siteUrl: SITE_URL,
  name: "Sussma's Fashion & Beauty",
  shortName: "Sussma's F&B",
  proprietor: "K. Sussma Reddy",
  alternateSearchName: "Sushma's Fashion & Beauty",
  gmbCategory: "Beauty parlour in Utukuru, Andhra Pradesh",
  phoneLocal: "070366 66512",
  areaServed: [
    "Vishwanathapuram",
    "Viswanathapuram",
    "Bhakarapeta",
    "Utukuru",
    "Yerramukka Palli",
    "Professors Colony",
    "Kadapa",
    "Andhra Pradesh",
  ],
  tagline: "Ladies-Only Beauty Salon, Bridal Studio & Fashion Academy",
  description:
    "A premier ladies-only beauty salon, bridal makeover studio, and certified fashion & beauty academy in Vishwanathapuram, Kadapa. Open daily 10:00 AM – 8:00 PM.",
  ladiesOnlyBadge: "100% Ladies-Only Studio & Academy",
  address: {
    doorNo: "101/147",
    street: "101/147, Vishwanathapuram",
    landmark: "Near Yerramukka Palli Railway Gate",
    locality: "Bhakarapeta",
    city: "Kadapa",
    state: "AP",
    stateFull: "Andhra Pradesh",
    postalCode: "516004",
    country: "India",
    full: "101/147, Vishwanathapuram, Near Yerramukka Palli Railway Gate, Bhakarapeta, Kadapa, AP - 516004",
  },
  hours: {
    display: "Monday – Sunday, 10:00 AM – 8:00 PM",
    short: "Daily · 10:00 AM – 8:00 PM",
    openHour: 10,
    closeHour: 20,
  },
  contact: {
    phoneDisplay: "+91 70366 66512",
    phoneRaw: "+917036666512",
    whatsappNumber: "917036666512",
  },
  rating: {
    score: 4.9,
    count: 35,
    label: "4.9 / 5 (35 Google Reviews)",
  },
  links: {
    googleProfile: "https://www.google.com/search?kgmid=%2Fg%2F11zz5cl2b8",
    reviewSmartUrl: "https://www.reviewsmart.online/r/sushmas-fashion-beauty",
    googleMapsDirections:
      "https://www.google.com/maps/search/?api=1&query=101%2F147+Vishwanathapuram+Near+Yerramukka+Palli+Railway+Gate+Bhakarapeta+Kadapa+516004",
    googleMapsEmbed:
      "https://maps.google.com/maps?q=Vishwanathapuram,+Near+Yerramukka+Palli+Railway+Gate,+Bhakarapeta,+Kadapa,+Andhra+Pradesh+516004&t=&z=15&ie=UTF8&iwloc=&output=embed",
    instagram: "https://www.instagram.com/sussmas.fashion.beauty.saloon/",
    instagramHandle: "@sussmas.fashion.beauty.saloon",
    reels: [
      {
        id: "C7uFSjAPgj6",
        title: "Bridal & Glam Transformation Reel",
        url: "https://www.instagram.com/reel/C7uFSjAPgj6/",
      },
      {
        id: "DaPzy3LS1s0",
        title: "Salon Craft & Makeover Showcase",
        url: "https://www.instagram.com/reel/DaPzy3LS1s0/",
      },
    ],
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS.contact.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}
