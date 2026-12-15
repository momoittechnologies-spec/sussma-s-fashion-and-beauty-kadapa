import { ACADEMY_COURSES } from "@/data/academy";
import { BUSINESS, SITE_URL } from "@/data/business";
import { FAQ_ITEMS } from "@/data/faq";
import { SALON_SERVICES } from "@/data/services";
import { STUDENT_PACKAGES } from "@/data/studentPackages";

function extractNumericPrice(priceLabel: string): number {
  return Number(priceLabel.replace(/[^0-9]/g, ""));
}

export function JsonLd() {
  const postalAddress = {
    "@type": "PostalAddress",
    streetAddress: `${BUSINESS.address.street}, ${BUSINESS.address.landmark}, ${BUSINESS.address.locality}`,
    addressLocality: BUSINESS.address.city,
    addressRegion: BUSINESS.address.stateFull,
    postalCode: BUSINESS.address.postalCode,
    addressCountry: "IN",
  };

  const areaServedPlaces = BUSINESS.areaServed.map((area) => ({
    "@type": "Place",
    name: area,
  }));

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: BUSINESS.name,
        alternateName: [
          BUSINESS.alternateSearchName,
          "Sushma's Beauty Saloon & Spa",
          BUSINESS.shortName,
        ],
        description: BUSINESS.description,
        inLanguage: "en-IN",
        publisher: {
          "@id": `${SITE_URL}/#salon`,
        },
      },
      {
        "@type": ["BeautySalon", "HealthAndBeautyBusiness"],
        "@id": `${SITE_URL}/#salon`,
        url: SITE_URL,
        name: BUSINESS.name,
        alternateName: [
          BUSINESS.alternateSearchName,
          "Sushma's Beauty Saloon & Spa",
          BUSINESS.shortName,
        ],
        description: BUSINESS.description,
        founder: {
          "@type": "Person",
          name: BUSINESS.proprietor,
        },
        telephone: BUSINESS.contact.phoneRaw,
        image: [
          `${SITE_URL}/images/logo.jpg`,
          `${SITE_URL}/images/bridal-muhurtham.jpg`,
          `${SITE_URL}/images/hero-beauty.jpg`,
          `${SITE_URL}/images/hair-studio.jpg`,
        ],
        logo: `${SITE_URL}/images/logo.jpg`,
        hasMap: BUSINESS.links.googleMapsDirections,
        address: postalAddress,
        areaServed: areaServedPlaces,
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
          worstRating: 1,
        },
        amenityFeature: [
          {
            "@type": "LocationFeatureSpecification",
            name: "Ladies-Only Salon",
            value: true,
          },
          {
            "@type": "LocationFeatureSpecification",
            name: "Private Bridal & Spa Suites",
            value: true,
          },
        ],
        knowsAbout: [
          "Bridal Makeup",
          "Telugu Muhurtham Bridal",
          "Hair Spa",
          "Haircuts",
          "Facials",
          "Body Spa",
          "Mehndi",
          "Manicure",
          "Pedicure",
          "Fashion Designing",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Salon Services & Student Packages",
          itemListElement: [
            {
              "@type": "OfferCatalog",
              name: "General Salon & Bridal Services",
              itemListElement: SALON_SERVICES.map((service) => ({
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: service.name,
                  description: service.summary,
                  provider: {
                    "@id": `${SITE_URL}/#salon`,
                  },
                },
              })),
            },
            {
              "@type": "OfferCatalog",
              name: "Student Salon Packages",
              itemListElement: STUDENT_PACKAGES.map((pkg) => ({
                "@type": "Offer",
                name: `${pkg.title} (${pkg.tag})`,
                price: extractNumericPrice(pkg.price),
                priceCurrency: "INR",
                availability: "https://schema.org/InStock",
                itemOffered: {
                  "@type": "Service",
                  name: pkg.title,
                  description: pkg.includes.join(", "),
                  provider: {
                    "@id": `${SITE_URL}/#salon`,
                  },
                },
              })),
            },
          ],
        },
        sameAs: [
          BUSINESS.links.instagram,
          BUSINESS.links.googleProfile,
          BUSINESS.links.reviewSmartUrl,
        ],
        isPartOf: {
          "@id": `${SITE_URL}/#website`,
        },
      },
      {
        "@type": "EducationalOrganization",
        "@id": `${SITE_URL}/#academy`,
        url: `${SITE_URL}/academy`,
        name: `${BUSINESS.name} — Beauty & Fashion Academy`,
        founder: {
          "@type": "Person",
          name: BUSINESS.proprietor,
        },
        description:
          "Ladies-only academy in Vishwanathapuram, Kadapa offering practical training in beauty salon services, advanced haircuts, and fashion designing.",
        telephone: BUSINESS.contact.phoneRaw,
        address: postalAddress,
        areaServed: areaServedPlaces,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Beauty & Fashion Academy Courses",
          itemListElement: ACADEMY_COURSES.map((course) => ({
            "@type": "Course",
            name: course.title,
            description: course.description,
            courseMode: course.format,
            educationalLevel: "Beginner to Professional",
            provider: {
              "@id": `${SITE_URL}/#academy`,
            },
          })),
        },
        sameAs: [BUSINESS.links.instagram, BUSINESS.links.googleProfile],
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        url: `${SITE_URL}/#faq`,
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["#main-content h1", "#faq"],
        },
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
