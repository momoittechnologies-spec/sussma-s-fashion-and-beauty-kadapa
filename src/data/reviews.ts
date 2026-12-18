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
    serviceTag: "Bridal Makeup · Kadapa",
    rating: 5,
    highlight: "Neat Bridal Work",
    quote:
      "Booked my wedding makeup at Sussma's and felt completely comfortable. My makeup stayed fresh through every ritual, and the saree draping and jewellery pinning were so neat.",
  },
  {
    id: "rev-2",
    author: "Swapna R.",
    serviceTag: "Haircut & Facial",
    rating: 5,
    highlight: "Kind Staff & Clean Parlour",
    quote:
      "Such a warm, ladies-only parlour in Vishwanathapuram. The staff listens patiently, works smoothly without long waits, and takes real care of your skin and hair.",
  },
  {
    id: "rev-3",
    author: "Anusha K.",
    serviceTag: "Academy Student",
    rating: 5,
    highlight: "Helpful Hands-On Training",
    quote:
      "Joining the beauty and tailoring course gave me real confidence. Every haircut and makeup step was shown clearly until I could do it well on my own.",
  },
  {
    id: "rev-4",
    author: "Divya M.",
    serviceTag: "Family Makeup & Mehndi",
    rating: 5,
    highlight: "Ready Right on Time",
    quote:
      "Our whole family booked hairstyles, mehndi, and party makeup together. Everyone looked lovely and we were all ready right on time.",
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
    title: "Traditional Telugu Bridal Look",
    category: "Bridal",
    tag: "Wedding Makeup & Jadai",
    image: "/images/bridal-muhurtham.jpg",
    caption:
      "Soft golden eyes, fresh long-lasting makeup, neat Kanjivaram saree draping, and a fresh jasmine flower jadai.",
  },
  {
    id: "look-2",
    title: "Engagement & Reception Glam",
    category: "Bridal",
    tag: "Party & Reception",
    image: "/images/hero-bridal.jpg",
    caption:
      "Bright, photo-ready glow and soft shimmer eyes made for evening receptions and engagement functions.",
  },
  {
    id: "look-3",
    title: "Layered Haircut & Soft Waves",
    category: "Hair",
    tag: "Haircut & Styling",
    image: "/images/hair-studio.jpg",
    caption:
      "Soft face-framing layers, natural hair color, and a bouncy blow-dry for easy everyday styling.",
  },
  {
    id: "look-4",
    title: "Smooth & Silky Hair Spa",
    category: "Hair",
    tag: "Hair Spa & Repair",
    image: "/images/hero-beauty.jpg",
    caption:
      "Deep conditioning hair spa and frizz-control care to leave hair soft, shiny, and easy to comb.",
  },
  {
    id: "look-5",
    title: "Fresh Pre-Wedding Glow Facial",
    category: "Skin & Spa",
    tag: "Herbal & Glow Facial",
    image: "/images/hero-beauty.jpg",
    caption:
      "Gentle herbal and salon facials, soothing face massage, and tan removal for a natural glow before big days.",
  },
  {
    id: "look-6",
    title: "Relaxing Body Spa & Haldi Prep",
    category: "Skin & Spa",
    tag: "Private Ladies Room",
    image: "/images/hero-bridal.jpg",
    caption:
      "Calming full-body scrub, clean waxing, and soft skin care in complete ladies-only privacy.",
  },
  {
    id: "look-7",
    title: "Real Parlour Practice Classes",
    category: "Academy",
    tag: "Hands-On Training",
    image: "/images/hair-studio.jpg",
    caption:
      "Step-by-step live demos in haircuts, bridal hairstyles, and friendly client care for women learners.",
  },
  {
    id: "look-8",
    title: "Sussma's Certified Academy",
    category: "Academy",
    tag: "Beauty & Tailoring",
    image: "/images/logo.jpg",
    caption:
      "Helping women in Vishwanathapuram, Kadapa learn Beauty Parlour and Fashion & Tailoring skills with a certificate.",
  },
];
