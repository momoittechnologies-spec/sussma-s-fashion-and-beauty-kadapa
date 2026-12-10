import { BUSINESS } from "@/data/business";
import { FAQ_ITEMS } from "@/data/faq";

export function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["BeautySalon", "LocalBusiness"],
        "@id": "https://sussmasfashionbeauty.in/#salon",
        name: BUSINESS.name,
        alternateName: [BUSINESS.alternateSearchName, BUSINESS.shortName],
        founder: {
          "@type": "Person",
          name: BUSINESS.proprietor,
        },
        description: BUSINESS.description,
        telephone: BUSINESS.contact.phoneRaw,
        image: "/images/logo.jpg",
        address: {
          "@type": "PostalAddress",
          streetAddress: `${BUSINESS.address.street}, ${BUSINESS.address.landmark}, ${BUSINESS.address.locality}`,
          addressLocality: BUSINESS.address.city,
          addressRegion: BUSINESS.address.stateFull,
          postalCode: BUSINESS.address.postalCode,
          addressCountry: "IN",
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "10:00",
            closes: "20:00",
          },
        ],
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: BUSINESS.rating.score,
          reviewCount: BUSINESS.rating.count,
          bestRating: 5,
        },
        sameAs: [BUSINESS.links.instagram, BUSINESS.links.googleProfile],
      },
      {
        "@type": "EducationalOrganization",
        "@id": "https://sussmasfashionbeauty.in/#academy",
        name: `${BUSINESS.name} — Beauty & Fashion Academy`,
        founder: {
          "@type": "Person",
          name: BUSINESS.proprietor,
        },
        description:
          "Ladies-only academy in Vishwanathapuram, Kadapa offering training in beauty salon services, advanced haircuts, and fashion designing.",
        telephone: BUSINESS.contact.phoneRaw,
        address: {
          "@type": "PostalAddress",
          streetAddress: `${BUSINESS.address.street}, ${BUSINESS.address.landmark}, ${BUSINESS.address.locality}`,
          addressLocality: BUSINESS.address.city,
          addressRegion: BUSINESS.address.stateFull,
          postalCode: BUSINESS.address.postalCode,
          addressCountry: "IN",
        },
        sameAs: [BUSINESS.links.instagram],
      },
      {
        "@type": "FAQPage",
        "@id": "https://sussmasfashionbeauty.in/#faq",
        mainEntity: FAQ_ITEMS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
