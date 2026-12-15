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
      "Yes, walk-ins are welcome daily at Sussma's Fashion & Beauty in Vishwanathapuram, Kadapa 516004 from Monday to Sunday, 10:00 AM – 8:00 PM. For weekends, hair coloring, hair spa, body spa sessions, or bridal consultations, we recommend booking ahead via WhatsApp or +91 70366 66512 so our team can attend to you without any wait.",
  },
  {
    id: "ladies-only-privacy",
    category: "Salon",
    question: "Is Sussma's Fashion & Beauty strictly a 100% ladies-only studio?",
    answer:
      "Yes, Sussma's Fashion & Beauty is a 100% ladies-only beauty salon, bridal studio, and academy in Vishwanathapuram, Bhakarapeta, Kadapa 516004 led by Proprietor K. Sussma Reddy. Every treatment room, styling station, and training space is staffed exclusively by trained female professionals for complete privacy and comfort.",
  },
  {
    id: "studio-only-no-home-service",
    category: "Booking",
    question: "Do you offer home salon or on-location bridal visits?",
    answer:
      "No, Sussma's Fashion & Beauty provides all salon, bridal, mehndi, and academy services strictly at our Vishwanathapuram studio in Bhakarapeta, Kadapa 516004 and does not offer home visits. Working inside our dedicated studio ensures calibrated lighting, sanitized equipment, full hair-wash and spa suites, and smooth team coordination for every appointment.",
  },
  {
    id: "herbal-and-consultation-approach",
    category: "Salon",
    question: "What products do you use, and how are service recommendations shared?",
    answer:
      "Sussma's Fashion & Beauty pairs gentle herbal care with trusted salon-grade formulations chosen after assessing your skin type and hair texture. Because hair length, treatment density, and bridal needs differ for every guest, our Vishwanathapuram team recommends the right plan during an in-studio or WhatsApp (+91 70366 66512) consultation.",
  },
  {
    id: "student-package-validity",
    category: "Salon",
    question: "Who can book the Student Packages (₹599–₹4,999), and how do they work?",
    answer:
      "College and academy students carrying a valid student ID can book any of the five curated Student Packages (₹599 to ₹4,999) at Sussma's Fashion & Beauty in Kadapa 516004 during regular 10:00 AM – 8:00 PM hours. Options range from the ₹599 Cut & Brow Refresh to the ₹4,999 Luxury Hair Transformation, and advance WhatsApp booking on +91 70366 66512 is recommended for Hair Spa and advanced hair treatments.",
  },
  {
    id: "bridal-trial-and-booking-window",
    category: "Bridal",
    question: "How early should I reserve my Muhurtham date, and is a bridal consultation available?",
    answer:
      "Brides should reserve Muhurtham, Pellikooturu, Engagement, or Reception dates at Sussma's Fashion & Beauty 4 to 8 weeks in advance, and earlier during peak Telugu wedding months in Kadapa. Before your ceremony, we invite you to our Vishwanathapuram studio (open 10:00 AM – 8:00 PM) for a dedicated bridal consultation covering your Kanjivaram saree, temple jewellery, hair references, and ceremony timings.",
  },
  {
    id: "pre-bridal-timeline",
    category: "Bridal",
    question: "When should a bride start her pre-bridal skin, hair, and mehndi prep?",
    answer:
      "Pre-bridal skin and hair preparation at Sussma's Fashion & Beauty ideally begins 3 to 4 weeks before the wedding so your skin responds calmly to brightening facials, de-tan rituals, hair spa, and body polishing. Waxing, manicure, and pedicure are scheduled closer to the celebration, while natural bridal mehndi is applied 1 to 2 days before the Muhurtham at our Kadapa 516004 studio.",
  },
  {
    id: "academy-beginner-eligibility",
    category: "Academy",
    question: "Can complete beginners join the Beauty & Fashion Academy?",
    answer:
      "Yes, complete beginners, college students, and homemakers can join Sussma's Fashion & Beauty Academy in Vishwanathapuram, Utukuru–Bhakarapeta, Kadapa 516004 with no prior experience needed. All three tracks—Complete Beauty Salon Services, Advanced Haircuts & Hair Styling, and Fashion Designing & Boutique Styling—feature step-by-step live demonstrations and supervised hands-on studio practice.",
  },
  {
    id: "academy-batches-and-certification",
    category: "Academy",
    question: "What are the academy batch timings, and do students receive a certificate?",
    answer:
      "Sussma's Fashion & Beauty Academy runs flexible weekday and weekend-friendly batches within daily 10:00 AM – 8:00 PM studio hours, and every graduate receives a completion certificate. Call +91 70366 66512 or visit our Vishwanathapuram, Kadapa 516004 studio to choose a batch schedule and receive career guidance for salon roles or starting an independent studio.",
  },
  {
    id: "directions-and-parking",
    category: "Booking",
    question: "How do I reach the studio near Yerramukka Palli Railway Gate, and is parking available?",
    answer:
      "Sussma's Fashion & Beauty is located at 101/147, Vishwanathapuram, Near Yerramukka Palli Railway Gate, Bhakarapeta, Kadapa, AP - 516004, with convenient two-wheeler and street-side parking right outside. Open Monday – Sunday from 10:00 AM – 8:00 PM just minutes from Utukuru and Bhakarapeta roads, you can call +91 70366 66512 anytime for quick landmark directions.",
  },
  {
    id: "kadapa-service-areas",
    category: "Booking",
    question: "Which areas in Kadapa does Sussma's Fashion & Beauty serve?",
    answer:
      "Sussma's Fashion & Beauty serves ladies across Vishwanathapuram (Viswanathapuram), Bhakarapeta, Utukuru, Yerramukka Palli Railway Gate, Professors Colony, and all neighborhoods of Kadapa, Andhra Pradesh 516004. Centrally situated at 101/147, Vishwanathapuram, our ladies-only studio welcomes walk-ins and pre-booked salon, bridal, and academy visitors daily from 10:00 AM – 8:00 PM.",
  },
  {
    id: "beauty-and-hair-services-list",
    category: "Salon",
    question: "What beauty and hair services are available at Sussma's Fashion & Beauty?",
    answer:
      "Sussma's Fashion & Beauty offers designer haircuts, occasion hair styling, hair coloring and smoothing treatments, nourishing hair spa, glow facials, skin care rituals, relaxing body spa, hygienic waxing, spa manicure, restorative pedicure, bridal mehndi, and Telugu bridal makeovers. All services take place inside our ladies-only studio in Vishwanathapuram, Bhakarapeta, Kadapa 516004—call or WhatsApp +91 70366 66512 to reserve a slot.",
  },
];
