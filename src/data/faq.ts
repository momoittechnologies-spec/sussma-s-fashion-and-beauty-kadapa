export type FaqCategory = "Salon" | "Bridal" | "Academy" | "Booking";

export interface FaqItem {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "walk-ins-vs-appointments",
    category: "Booking",
    question: "Do I need an appointment, or are walk-ins welcome in Kadapa?",
    answer:
      "Walk-ins are welcome during our daily studio hours (Monday – Sunday, 10:00 AM – 8:00 PM). However, we strongly recommend booking your slot in advance via WhatsApp or phone (+91 70366 66512) for weekends, hair coloring or smoothing treatments, body spa sessions, and bridal consultations so our team can attend to you without any wait.",
  },
  {
    id: "ladies-only-privacy",
    category: "Salon",
    question: "Is Sussma's Fashion & Beauty strictly a 100% ladies-only studio?",
    answer:
      "Yes. Sussma's Fashion & Beauty is an exclusively ladies-only salon, bridal studio, and academy led by Proprietor K. Sussma Reddy. Every treatment room, styling station, and training area is staffed by trained female professionals to guarantee complete privacy, comfort, and peace of mind.",
  },
  {
    id: "studio-only-no-home-service",
    category: "Booking",
    question: "Do you offer home salon or on-location bridal visits?",
    answer:
      "All salon treatments, bridal makeovers, saree draping, mehndi, and academy classes are conducted exclusively at our Vishwanathapuram studio—we do not offer home visits. Working inside our dedicated studio ensures calibrated lighting, sanitized equipment, full hair-wash and spa stations, and smooth team coordination for every appointment.",
  },
  {
    id: "herbal-and-consultation-approach",
    category: "Salon",
    question: "What products do you use, and how are service recommendations shared?",
    answer:
      "We assess your skin type and hair texture before starting any service, pairing gentle herbal care with trusted salon-grade formulations. Because hair length, treatment density, and bridal requirements differ for every guest, our team guides you clearly on the right treatment plan during your studio or WhatsApp consultation.",
  },
  {
    id: "student-package-validity",
    category: "Salon",
    question: "Who can book the Student Packages (₹599–₹4,999), and how do they work?",
    answer:
      "Our five curated Student Packages—from the ₹599 Cut & Brow Refresh to the ₹4,999 Luxury Hair Transformation (Cysteine, Nanoplastia, or Hair Botox)—are specially priced for college and academy students. Carry a valid student ID to the studio during regular hours (10:00 AM – 8:00 PM). We recommend booking ahead on WhatsApp for Hair Spa and advanced hair treatments.",
  },
  {
    id: "bridal-trial-and-booking-window",
    category: "Bridal",
    question: "How early should I reserve my Muhurtham date, and is a bridal consultation available?",
    answer:
      "We recommend reserving your Muhurtham, Pellikooturu, Engagement, or Reception dates 4 to 8 weeks in advance—and even earlier during peak Telugu wedding months in Kadapa. Before your ceremony, we invite you for a dedicated studio consultation to review your Kanjivaram saree, temple jewellery, hair references, and ceremony timings.",
  },
  {
    id: "pre-bridal-timeline",
    category: "Bridal",
    question: "When should a bride start her pre-bridal skin, hair, and mehndi prep?",
    answer:
      "Ideally begin 3 to 4 weeks before the wedding so your skin has time to respond calmly to brightening facials, de-tan rituals, nourishing hair spa, and body polishing. Waxing, manicure, and pedicure are scheduled closer to the celebration, and bridal mehndi is best applied 1 to 2 days before the Muhurtham for a rich, dark natural stain.",
  },
  {
    id: "academy-beginner-eligibility",
    category: "Academy",
    question: "Can complete beginners join the Beauty & Fashion Academy?",
    answer:
      "Yes! Our Complete Beauty Salon Services, Advanced Haircuts & Hair Styling, and Fashion Designing & Boutique Styling programs are designed for complete beginners, college students, and homemakers—no prior experience is needed. You learn step by step with live demonstrations and supervised hands-on studio practice.",
  },
  {
    id: "academy-batches-and-certification",
    category: "Academy",
    question: "What are the academy batch timings, and do students receive a certificate?",
    answer:
      "We offer flexible weekday and weekend-friendly batches within our 10:00 AM – 8:00 PM studio schedule so learners can balance college or family commitments. Upon completing practical modules, every student receives a Sussma's Fashion & Beauty Academy completion certificate along with practical guidance for salon roles or starting an independent studio.",
  },
  {
    id: "directions-and-parking",
    category: "Booking",
    question: "How do I reach the studio near Yerramukka Palli Railway Gate, and is parking available?",
    answer:
      "Find us at 101/147, Vishwanathapuram, Near Yerramukka Palli Railway Gate, Bhakarapeta, Kadapa, AP - 516004—just minutes from Bhakarapeta and Utukuru roads. Convenient two-wheeler and street-side parking is available right outside the studio. Call or WhatsApp +91 70366 66512 anytime if you need quick landmark directions.",
  },
];
