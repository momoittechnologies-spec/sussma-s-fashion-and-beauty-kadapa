import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Noto_Serif_Telugu,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { BUSINESS, SITE_URL } from "@/data/business";
import { JsonLd } from "@/components/JsonLd";
import { BookingProvider } from "@/components/BookingContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BookingDrawer } from "@/components/BookingDrawer";
import { MobileActionBar } from "@/components/MobileActionBar";
import { FloatingConcierge } from "@/components/FloatingConcierge";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
});

const notoTelugu = Noto_Serif_Telugu({
  subsets: ["telugu"],
  weight: ["600", "700"],
  variable: "--font-telugu",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BUSINESS.name} | Ladies Beauty Salon & Academy in Kadapa`,
    template: `%s | ${BUSINESS.name}`,
  },
  description: BUSINESS.description,
  alternates: {
    canonical: "/",
  },
  keywords: [
    "Sussma's Fashion & Beauty",
    "Sushma's Fashion & Beauty",
    "Sushma's Beauty Saloon Kadapa",
    "Beauty parlour in Utukuru Kadapa",
    "Ladies beauty parlour Vishwanathapuram",
    "Bhakarapeta beauty salon",
    "Bridal makeup artist in Kadapa",
    "Telugu bridal makeup Kadapa",
    "Beauty academy Kadapa",
    "Fashion designing course Kadapa",
    "Student salon packages Kadapa",
  ],
  openGraph: {
    url: SITE_URL,
    siteName: BUSINESS.name,
    title: `${BUSINESS.name} — Ladies-Only Salon & Academy, Kadapa`,
    description: BUSINESS.description,
    type: "website",
    locale: "en_IN",
    images: ["/images/bridal-muhurtham.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BUSINESS.name} — Ladies-Only Salon & Academy, Kadapa`,
    description: BUSINESS.description,
    images: ["/images/hero-beauty.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} ${notoTelugu.variable}`}
    >
      <body className="min-h-screen bg-ivory text-ink antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:border focus:border-gold focus:bg-obsidian focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-gold-light focus:shadow-xl"
        >
          Skip to content
        </a>
        <JsonLd />
        <BookingProvider>
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
          <MobileActionBar />
          <FloatingConcierge />
          <BookingDrawer />
        </BookingProvider>
      </body>
    </html>
  );
}
