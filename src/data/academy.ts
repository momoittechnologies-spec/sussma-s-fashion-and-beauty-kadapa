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
    badge: "Flagship Career Program",
    title: "Complete Beauty Salon Services",
    subtitle: "Skin Care · Makeup · Spa · Client Mastery",
    duration: "Flexible Batches · Beginner Friendly",
    format: "Hands-On Studio Practice",
    description:
      "Master every essential salon discipline—from facial anatomy and hygienic grooming to festive & bridal makeovers—inside a real ladies-only salon environment in Kadapa.",
    modules: [
      "Skin analysis, CTM routines & customized facial protocols",
      "Hygienic threading, Rica/classic waxing, manicure & pedicure",
      "Hair spa rituals, scalp therapy & everyday blow-dry styling",
      "Foundation matching for Indian skin tones, bridal & party makeup",
      "Saree draping, client consultation & salon hygiene standards",
    ],
    outcomes: [
      "Work-ready confidence for top ladies salons",
      "Foundation to launch your own home studio or parlour",
      "Course completion certificate from Sussma's Academy",
    ],
    image: "/images/hero-bridal.jpg",
  },
  {
    id: "advanced-haircuts",
    badge: "Specialist Track",
    title: "Advanced Haircuts & Hair Styling",
    subtitle: "Precision Cutting · Coloring · Bridal Hair",
    duration: "Intensive Practical Workshops",
    format: "Live Model & Mannequin Practice",
    description:
      "Build technical precision in modern women's haircuts, dimensional hair coloring, chemical treatments, and traditional-to-contemporary bridal hairstyles.",
    modules: [
      "Sectioning geometry, face-shape mapping & elevation angles",
      "Layered, feather, step, bob & textured signature cuts",
      "Color theory, root coverage, highlights & gloss treatments",
      "Deep-repair hair spa & smoothing care techniques",
      "Bridal buns, waves, extensions & South Indian floral jadai setting",
    ],
    outcomes: [
      "Confident scissor-and-comb control on diverse hair types",
      "High-demand hair stylist specialization",
      "Portfolio guidance for Instagram & client bookings",
    ],
    image: "/images/hair-studio.jpg",
  },
  {
    id: "fashion-designing",
    badge: "Creative Craft Track",
    title: "Fashion Designing & Boutique Styling",
    subtitle: "Drafting · Garment Craft · Bridal Silhouettes",
    duration: "Structured Studio Curriculum",
    format: "Guided Sketch-to-Stitch Training",
    description:
      "Turn creative inspiration into wearable women's fashion—covering measurement accuracy, pattern drafting, blouse & ethnic wear construction, and client styling.",
    modules: [
      "Fashion illustration, fabric selection & color coordination",
      "Body measurements, pattern drafting & custom fitting",
      "Designer blouses, bridal silhouettes & ethnic ensembles",
      "Finishing, surface detailing & boutique presentation",
      "Client measurement consultations & custom order workflow",
    ],
    outcomes: [
      "Design custom outfits and bridal blouses independently",
      "Prepare for boutique entrepreneurship or freelance styling",
      "Personalized mentorship in a supportive ladies-only space",
    ],
    image: "/images/bridal-muhurtham.jpg",
  },
];

export const ACADEMY_PILLARS = [
  {
    title: "100% Ladies-Only Learning Space",
    description:
      "A safe, comfortable, encouraging environment in Viswanathapuram designed exclusively for women learners.",
  },
  {
    title: "Practical Live-Studio Exposure",
    description:
      "Learn beyond theory with real tools, guided demonstrations, and hands-on practice on salon techniques.",
  },
  {
    title: "Career & Boutique Readiness",
    description:
      "Gain practical product knowledge, client coordination habits, and creative skills to earn independently.",
  },
];
