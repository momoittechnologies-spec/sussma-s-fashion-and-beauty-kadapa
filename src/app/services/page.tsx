import type { Metadata } from "next";
import Link from "next/link";
import {
  CalendarHeart,
  ChevronRight,
  Clock,
  HeartHandshake,
  Leaf,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { BUSINESS } from "@/data/business";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { ServiceShowcase } from "@/components/ServiceShowcase";
import { StudentPackagesSection } from "@/components/StudentPackagesSection";
import { InquiryButton } from "@/components/InquiryButton";
import { FaqSection } from "@/components/FaqSection";
import { BrandDivider } from "@/components/BrandDivider";
import { Reveal } from "@/components/Reveal";

const SERVICES_TITLE =
  "Salon Services — Hair, Facials, Body Spa, Mehndi & Nails";
const SERVICES_DESCRIPTION = `Explore ladies-only salon services at ${BUSINESS.name} in Vishwanathapuram, Kadapa: haircuts, hair color, hair spa, facials, body spa, waxing, manicure, pedicure, mehndi & bridal makeup.`;

export const metadata: Metadata = {
  title: SERVICES_TITLE,
  description: SERVICES_DESCRIPTION,
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    url: "/services",
    title: `${SERVICES_TITLE} | ${BUSINESS.name}`,
    description: SERVICES_DESCRIPTION,
    images: ["/images/hair-studio.jpg"],
  },
};

const QUICK_FACTS = [
  {
    icon: ShieldCheck,
    label: "Where We Are",
    value: "Ladies-Only Parlour · Utukuru & Vishwanathapuram",
  },
  {
    icon: Clock,
    label: "Open Daily",
    value: "Mon–Sun · 10 AM – 8 PM",
  },
  {
    icon: Sparkles,
    label: "What We Do",
    value: "Hair, Skin, Spa, Nails & Mehndi",
  },
  {
    icon: CalendarHeart,
    label: "How to Book",
    value: "Walk-Ins & WhatsApp Booking",
  },
];

const WHY_VISIT_US = [
  {
    icon: ShieldCheck,
    title: "100% Ladies Only",
    description:
      "Every room and chair in our Vishwanathapuram parlour is private and only for women and brides.",
  },
  {
    icon: Sparkles,
    title: "Fresh & Clean Tools",
    description:
      "Clean stations, sanitized tools, and fresh single-use items prepared for every guest.",
  },
  {
    icon: Leaf,
    title: "Gentle Care",
    description:
      "Soft herbal and salon-tested products chosen for your skin type, hair texture, and comfort.",
  },
  {
    icon: HeartHandshake,
    title: "Friendly Staff",
    description:
      "Warm, honest advice from K. Sussma Reddy's team with calm service and zero rush.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Salon Services", path: "/services" },
        ]}
      />
      <section className="bg-obsidian py-12 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex items-center gap-2 text-xs font-medium text-white/65"
          >
            <Link href="/" className="transition hover:text-gold-light">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-gold/70" />
            <span className="text-gold-light">Services</span>
          </nav>

          <div className="max-w-3xl space-y-4 sm:space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-gold-light">
              <ShieldCheck className="h-4 w-4" />
              {BUSINESS.ladiesOnlyBadge}
            </span>
            <h1 className="font-display text-4xl font-semibold leading-tight sm:text-6xl">
              Ladies Salon, Spa &amp; Beauty Services
            </h1>
            <p className="text-sm leading-relaxed text-white/80 sm:text-lg">
              From quick haircuts and glowing facials to relaxing body spa,
              mehndi, and wedding makeup—everything in our Vishwanathapuram
              parlour is clean, gentle, and tailored just for you.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <InquiryButton
                mode="salon"
                className="inline-flex items-center gap-2 rounded-full bg-magenta px-6 py-3 text-sm font-semibold text-white transition hover:bg-rose-glow"
              >
                <CalendarHeart className="h-4 w-4" />
                Book Your Visit
              </InquiryButton>
              <InquiryButton
                mode="bridal"
                className="inline-flex items-center gap-2 rounded-full border border-gold/45 px-5 py-3 text-sm font-semibold text-gold-light transition hover:bg-white/5"
              >
                <Sparkles className="h-4 w-4" />
                Bridal Makeup
              </InquiryButton>
            </div>
          </div>

          {/* 2-Column Mobile Bento Quick Facts */}
          <dl
            aria-label="Salon services at a glance"
            className="mt-8 grid grid-cols-2 gap-3 border-t border-white/10 pt-6 sm:mt-10 sm:gap-4 sm:pt-7 lg:grid-cols-4"
          >
            {QUICK_FACTS.map((fact) => {
              const Icon = fact.icon;
              return (
                <div
                  key={fact.label}
                  className="flex min-w-0 items-start gap-2.5 rounded-2xl border border-white/10 bg-white/5 p-3.5 sm:gap-3 sm:p-4"
                >
                  <Icon className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" />
                  <div className="min-w-0">
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.15em] text-gold-light sm:text-[11px]">
                      {fact.label}
                    </dt>
                    <dd className="mt-1 text-xs font-medium leading-relaxed text-white/85">
                      {fact.value}
                    </dd>
                  </div>
                </div>
              );
            })}
          </dl>
        </div>
      </section>

      {/* 2x2 Mobile Bento "Why Visit Us" Tiles */}
      <section className="border-b border-blush-deep bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-magenta">
              Why Visit Us
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
              Clean, Gentle &amp; Friendly Care Every Day
            </h2>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-5 lg:grid-cols-4">
            {WHY_VISIT_US.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delayMs={idx * 75}>
                  <div className="h-full min-w-0 rounded-3xl border border-blush-deep bg-ivory p-4 shadow-sm sm:p-6">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-blush text-magenta sm:h-11 sm:w-11">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-ink sm:mt-4 sm:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-muted sm:mt-2 sm:text-xs">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <BrandDivider theme="light" />

      <Reveal>
        <ServiceShowcase defaultCategory="hair" />
      </Reveal>

      <Reveal delayMs={60}>
        <StudentPackagesSection />
      </Reveal>

      <BrandDivider theme="light" />

      <Reveal>
        <FaqSection categoryFilter="Salon" />
      </Reveal>
    </>
  );
}
