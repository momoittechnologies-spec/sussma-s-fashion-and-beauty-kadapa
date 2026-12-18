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
    question: "Can I walk in without booking, or should I book first?",
    answer:
      "Yes, walk-ins are welcome every day at Sussma's Fashion & Beauty in Vishwanathapuram, Kadapa 516004 from Monday to Sunday, 10:00 AM – 8:00 PM. For weekends, hair spa, hair color, body spa, or bridal chats, it helps to message on WhatsApp or call +91 70366 66512 first so you do not have to wait.",
  },
  {
    id: "ladies-only-privacy",
    category: "Salon",
    question: "Is Sussma's Fashion & Beauty strictly for ladies only?",
    answer:
      "Yes, Sussma's Fashion & Beauty is a 100% ladies-only parlour, bridal studio, and training academy in Vishwanathapuram, Bhakarapeta, Kadapa 516004, run by Proprietor K. Sussma Reddy. All rooms and stations are handled only by trained women staff so every guest feels relaxed and safe.",
  },
  {
    id: "studio-only-no-home-service",
    category: "Booking",
    question: "Do you come home for salon services or bridal makeup?",
    answer:
      "No, Sussma's Fashion & Beauty only offers salon, bridal, mehndi, and training services inside our Vishwanathapuram parlour in Bhakarapeta, Kadapa 516004—we do not do home visits. Doing everything at our parlour gives you proper lighting, clean tools, full wash and spa rooms, and smooth team help.",
  },
  {
    id: "herbal-and-consultation-approach",
    category: "Salon",
    question: "What kind of products do you use, and how do I know what suits me?",
    answer:
      "Sussma's Fashion & Beauty uses gentle herbal packs along with trusted salon products picked for your skin and hair type. Since every person's hair and skin are different, our Vishwanathapuram team suggests the best option when you visit or message us on WhatsApp (+91 70366 66512).",
  },
  {
    id: "student-package-validity",
    category: "Salon",
    question: "Who can use the Student Packages (₹599–₹4,999), and how do I book?",
    answer:
      "College and academy students with a valid student ID can book any of the five Student Packages (₹599 to ₹4,999) at Sussma's Fashion & Beauty in Kadapa 516004 between 10:00 AM and 8:00 PM. Deals go from the ₹599 Haircut & Brow Deal up to the ₹4,999 Smooth & Silky Hair Treatment—book ahead on +91 70366 66512 for Hair Spa or smoothing treatments.",
  },
  {
    id: "bridal-trial-and-booking-window",
    category: "Bridal",
    question: "How early should I book bridal makeup, and can we discuss the look first?",
    answer:
      "Brides should book Muhurtham, Haldi, Engagement, or Reception dates at Sussma's Fashion & Beauty 4 to 8 weeks early, or even sooner during busy wedding months in Kadapa. Before your wedding, you can visit our Vishwanathapuram studio (10:00 AM – 8:00 PM) to talk about your saree, jewellery, hairstyle, and ready time.",
  },
  {
    id: "pre-bridal-timeline",
    category: "Bridal",
    question: "When should a bride start pre-wedding facials, hair spa, and mehndi?",
    answer:
      "At Sussma's Fashion & Beauty, it is best to start pre-wedding facials, hair spa, and body spa 3 to 4 weeks before the wedding so your skin looks fresh and calm. Waxing, manicure, and pedicure are done a few days before, and natural bridal mehndi is put on 1 to 2 days before the wedding at our Kadapa 516004 parlour.",
  },
  {
    id: "academy-beginner-eligibility",
    category: "Academy",
    question: "Can someone with zero experience join the Beauty & Tailoring Academy?",
    answer:
      "Yes, complete beginners, college students, and homemakers can join Sussma's Fashion & Beauty Academy in Vishwanathapuram, Utukuru–Bhakarapeta, Kadapa 516004 with no past experience needed. All three courses—Beauty Parlour Course, Haircut & Styling Course, and Fashion & Tailoring Course—teach step by step with real hands-on practice.",
  },
  {
    id: "academy-batches-and-certification",
    category: "Academy",
    question: "What are the class timings, and do students get a certificate?",
    answer:
      "Sussma's Fashion & Beauty Academy offers flexible batch timings during our daily 10:00 AM – 8:00 PM hours, and every student gets a certificate after finishing the course. Call +91 70366 66512 or visit our Vishwanathapuram, Kadapa 516004 studio to pick a batch and learn about jobs or starting your own parlour.",
  },
  {
    id: "directions-and-parking",
    category: "Booking",
    question: "How do I find your parlour near Yerramukka Palli Railway Gate, and is there parking?",
    answer:
      "Sussma's Fashion & Beauty is at 101/147, Vishwanathapuram, Near Yerramukka Palli Railway Gate, Bhakarapeta, Kadapa, AP - 516004, with easy two-wheeler and street parking right outside. We are open Monday – Sunday from 10:00 AM – 8:00 PM just minutes from Utukuru and Bhakarapeta—call +91 70366 66512 anytime if you need directions.",
  },
  {
    id: "kadapa-service-areas",
    category: "Booking",
    question: "Which areas in Kadapa do your customers visit from?",
    answer:
      "Women visit Sussma's Fashion & Beauty from Vishwanathapuram (Viswanathapuram), Bhakarapeta, Utukuru, Yerramukka Palli Railway Gate, Professors Colony, and all across Kadapa, Andhra Pradesh 516004. Our ladies-only parlour at 101/147, Vishwanathapuram welcomes both walk-ins and bookings daily from 10:00 AM – 8:00 PM.",
  },
  {
    id: "beauty-and-hair-services-list",
    category: "Salon",
    question: "What beauty and hair services can I get at Sussma's Fashion & Beauty?",
    answer:
      "Sussma's Fashion & Beauty offers haircuts, party hairstyles, hair color and smoothing care, hair spa, glowing facials, clean-ups, full body spa, waxing and threading, manicure, pedicure, bridal mehndi, and wedding makeup. Everything is done inside our ladies-only parlour in Vishwanathapuram, Bhakarapeta, Kadapa 516004—call or WhatsApp +91 70366 66512 to book.",
  },
];
