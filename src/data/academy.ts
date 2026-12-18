export interface AcademyCourse {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  duration: string;
  format: string;
  description: string;
  modules: string[];
  outcomes: string[];
  image: string;
}

export const ACADEMY_COURSES: AcademyCourse[] = [
  {
    id: "beauty-salon-services",
    badge: "Most Popular Course",
    title: "Beauty Parlour Course",
    subtitle: "Skin Care · Makeup · Spa · Client Care",
    duration: "Flexible Timings · Great for Beginners",
    format: "Hands-On Parlour Practice",
    description:
      "Learn every everyday parlour skill—from facials and clean waxing to party and bridal makeup—inside our friendly ladies-only parlour in Kadapa.",
    modules: [
      "Understanding skin types, daily care, and facial steps",
      "Clean eyebrow threading, waxing, manicure, and pedicure",
      "Hair spa, head massage, and simple blow-dry hair styling",
      "Choosing the right makeup shades for party and bridal looks",
      "Neat saree draping, talking to clients, and keeping tools clean",
    ],
    outcomes: [
      "Feel ready to work in a good ladies beauty parlour",
      "Know how to start your own small parlour from home",
      "Get a course certificate from Sussma's Academy",
    ],
    image: "/images/hero-bridal.jpg",
  },
  {
    id: "advanced-haircuts",
    badge: "Hair Specialist Course",
    title: "Haircut & Styling Course",
    subtitle: "Haircuts · Hair Color · Bridal Hairstyles",
    duration: "Practical Step-by-Step Classes",
    format: "Live & Dummy Head Practice",
    description:
      "Get confident with modern women's haircuts, hair coloring, smoothing treatments, and traditional or party hairstyles.",
    modules: [
      "How to section hair and pick cuts that suit each face",
      "Layer, feather, step, bob, and simple U or V haircuts",
      "Hair coloring basics, grey coverage, highlights, and shine care",
      "Deep hair spa and smooth-hair treatment methods",
      "Bridal buns, soft curls, hair extensions, and flower jadai",
    ],
    outcomes: [
      "Handle scissors and combs smoothly on all hair types",
      "Grow your skills as a trained ladies hair stylist",
      "Tips for taking neat photos of your work for bookings",
    ],
    image: "/images/hair-studio.jpg",
  },
  {
    id: "fashion-designing",
    badge: "Tailoring & Design Course",
    title: "Fashion & Tailoring Course",
    subtitle: "Measurements · Cutting · Bridal Blouses",
    duration: "Step-by-Step Studio Classes",
    format: "Drawing to Stitching Practice",
    description:
      "Learn how to turn your outfit ideas into well-fitted women's clothes—from taking exact measurements to cutting and stitching designer blouses.",
    modules: [
      "Drawing outfit ideas, picking fabrics, and matching colors",
      "Taking accurate body measurements and making paper patterns",
      "Stitching designer blouses, bridal outfits, and ethnic wear",
      "Neat finishing, simple embroidery touches, and boutique care",
      "Talking with customers about fit and custom dress orders",
    ],
    outcomes: [
      "Cut and stitch custom outfits and bridal blouses on your own",
      "Get ready to run your own boutique or take home tailoring orders",
      "Friendly one-on-one help in a 100% ladies-only space",
    ],
    image: "/images/bridal-muhurtham.jpg",
  },
];

export const ACADEMY_PILLARS = [
  {
    title: "100% Ladies-Only Learning",
    description:
      "A safe, friendly place in Vishwanathapuram where women can learn comfortably.",
  },
  {
    title: "Real Hands-On Practice",
    description:
      "Learn by doing, with real parlour tools, clear demos, and step-by-step help.",
  },
  {
    title: "Skills to Earn on Your Own",
    description:
      "Build the practical skills and confidence to get a job or start your own parlour or boutique.",
  },
];
