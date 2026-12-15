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
const SERVICES_DESCRIPTION = `Explore ladies-only salon services at ${BUSINESS.name} in Viswanathapuram, Kadapa: haircuts, hair coloring, hair spa, facials, body spa, waxing, manicure, pedicure, mehndi & bridal makeovers.`;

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

const SERVICES_AT_A_GLANCE = [
  {
    icon: ShieldCheck,
    label: "Studio & Location",
    value: "Ladies-Only Studio · Utukuru & Vishwanathapuram",
  },
  {
    icon: Clock,
    label: "Opening Hours",
    value: "Open Mon–Sun · 10 AM – 8 PM",
  },
  {
    icon: Sparkles,
    label: "Treatment Menu",
    value: "Hair, Skin, Spa, Nails & Mehndi",
  },
  {
    icon: CalendarHeart,
    label: "Appointments",
    value: "Walk-ins & WhatsApp Booking",
  },
];

const STUDIO_ASSURANCES = [
  {
    icon: ShieldCheck,
    title: "100% Ladies-Only Privacy",
    description:
      "Every treatment room and styling chair in our Viswanathapuram studio is reserved exclusively for women and brides.",
  },
  {
    icon: Sparkles,
    title: "Sanitized Tools & Single-Use Hygiene",
    description:
      "Fresh disposables, sterilized instruments, and spotless stations prepared before every waxing, facial, and nail session.",
  },
  {
    icon: Leaf,
    title: "Herbal & Salon-Grade Care",
    description:
      "Skin-assessed botanical facials, ammonia-conscious hair rituals, and 100% natural henna tailored to Indian skin and hair.",
  },
  {
    icon: HeartHandshake,
    title: "Unhurried Personal Consultation",
    description:
      "Friendly guidance from K. Sussma Reddy's team so each service matches your comfort level, skin sensitivity, and schedule.",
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
      <section className="bg-obsidian py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 text-xs font-medium text-white/65"
          >
            <Link href="/" className="transition hover:text-gold-light">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-gold/70" />
            <span className="text-gold-light">Salon Services</span>
          </nav>

          <div className="max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/5 px-4 py-1.5 text-xs font-semibold text-gold-light">
              <ShieldCheck className="h-4 w-4" />
              {BUSINESS.ladiesOnlyBadge}
            </span>
            <h1 className="font-display text-4xl font-semibold sm:text-6xl">
              Complete Ladies Salon &amp; Wellness Menu
            </h1>
            <p className="text-base leading-relaxed text-white/80 sm:text-lg">
              From routine grooming and restorative hair &amp; skin therapies to
              festive mehndi and wedding makeovers—every service in our
              Viswanathapuram studio is delivered with friendly care and strict
              hygiene.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <InquiryButton
                mode="salon"
                className="inline-flex items-center gap-2 rounded-full bg-magenta px-6 py-3 text-sm font-semibold text-white transition hover:bg-rose-glow"
              >
                <CalendarHeart className="h-4 w-4" />
                Book Your Appointment
              </InquiryButton>
              <InquiryButton
                mode="bridal"
                className="inline-flex items-center gap-2 rounded-full border border-gold/45 px-6 py-3 text-sm font-semibold text-gold-light transition hover:bg-white/5"
              >
                <Sparkles className="h-4 w-4" />
                Bridal Inquiry
              </InquiryButton>
            </div>
          </div>

          {/* AEO At-a-Glance Fact Grid */}
          <dl
            aria-label="Salon services at a glance"
            className="mt-10 grid gap-4 border-t border-white/10 pt-7 sm:grid-cols-2 lg:grid-cols-4"
          >
            {SERVICES_AT_A_GLANCE.map((fact) => {
              const Icon = fact.icon;
              return (
                <div
                  key={fact.label}
                  className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4"
                >
                  <Icon className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" />
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-light">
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

      {/* Studio Hygiene & Herbal-Care Assurance Highlights */}
      <section className="border-b border-blush-deep bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-magenta">
              The Studio Standard
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
              Hygiene, Herbal Care &amp; Gentle Craft in Every Ritual
            </h2>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STUDIO_ASSURANCES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delayMs={idx * 75}>
                  <div className="h-full rounded-3xl border border-blush-deep bg-ivory p-6 shadow-sm">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-blush text-magenta">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 font-display text-2xl font-semibold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-muted">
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
