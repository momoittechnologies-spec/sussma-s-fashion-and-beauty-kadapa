export interface StudentPackage {
  id: string;
  price: string;
  title: string;
  tag: string;
  includes: string[];
  featured?: boolean;
}

export const STUDENT_PACKAGES: StudentPackage[] = [
  {
    id: "student-599",
    price: "₹599",
    title: "Haircut & Brow Deal",
    tag: "Daily Essential",
    includes: [
      "Eyebrow shaping",
      "Hair Wash & Conditioner",
      "Advanced Hair Cut",
    ],
  },
  {
    id: "student-999",
    price: "₹999",
    title: "Facial & Waxing Deal",
    tag: "Student Favorite",
    includes: [
      "Eyebrow shaping",
      "Hand or Half-Leg Waxing",
      "Refreshing Facial",
    ],
  },
  {
    id: "student-1399",
    price: "₹1,399",
    title: "Manicure / Pedicure Deal",
    tag: "Full Grooming",
    includes: [
      "Face Wax",
      "Underarms Waxing",
      "Eyebrows & Forehead",
      "Crystal Pedicure or Crystal Manicure",
    ],
  },
  {
    id: "student-1499",
    price: "₹1,499",
    title: "Hair Spa & Cut Deal",
    tag: "Best Value",
    includes: [
      "Nourishing Hair Spa",
      "Advanced Hair Cut",
      "Hair Wash & Conditioner",
      "Eyebrow shaping",
    ],
  },
  {
    id: "student-4999",
    price: "₹4,999",
    title: "Smooth & Silky Hair Treatment",
    tag: "Special Hair Repair",
    includes: [
      "Choice of Cysteine Treatment, Nanoplastia Treatment, or Hair Botox Treatment",
    ],
    featured: true,
  },
];
