import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Crown,
  Flower2,
  GraduationCap,
  MapPin,
  MessageCircle,
  Scissors,
  ShieldCheck,
  Sparkles,
  Star,
  Tag,
} from "lucide-react";
import { BUSINESS } from "@/data/business";
import { InquiryButton } from "@/components/InquiryButton";
import { LuxuryMarquee } from "@/components/LuxuryMarquee";
import { ServiceShowcase } from "@/components/ServiceShowcase";
import { StudentPackagesSection } from "@/components/StudentPackagesSection";
import { BridalSpotlight } from "@/components/BridalSpotlight";
import { AcademySection } from "@/components/AcademySection";
import { FounderStory } from "@/components/FounderStory";
import { LookbookGallery } from "@/components/LookbookGallery";
import { ReviewsSection } from "@/components/ReviewsSection";
import { FaqSection } from "@/components/FaqSection";
import { ServiceAreaStrip } from "@/components/ServiceAreaStrip";
import { BrandDivider } from "@/components/BrandDivider";
import { Reveal } from "@/components/Reveal";

const QUICK_MENU_TILES = [
  {
    title: "Haircuts & Hair Spa",
    subtitle: "Cuts, blow-dry & smoothing",
    href: "/#services",
    icon: Scissors,
    cardClass:
      "border-rose-200/80 bg-gradient-to-br from-blush to-white text-ink hover:border-magenta/50",
    iconClass: "bg-magenta/10 text-magenta",
  },
  {
    title: "Facials & Skin Care",
    subtitle: "Glow facials, clean-up & waxing",
    href: "/#services",
    icon: Sparkles,
    cardClass:
      "border-amber-200/80 bg-gradient-to-br from-amber-50 to-white text-ink hover:border-gold",
    iconClass: "bg-amber-100 text-amber-800",
  },
  {
    title: "Bridal Makeup",
    subtitle: "Wedding, Haldi & Reception",
    href: "/bridal",
    icon: Crown,
    cardClass:
      "border-gold/40 bg-gradient-to-br from-obsidian to-plum text-white hover:border-gold-light",
    iconClass: "bg-gold/20 text-gold-light",
    dark: true,
  },
  {
    title: "Mehndi & Nails",
    subtitle: "Henna, manicure & pedicure",
    href: "/#services",
    icon: Flower2,
    cardClass:
      "border-pink-200/80 bg-gradient-to-br from-pink-50 to-white text-ink hover:border-magenta/50",
    iconClass: "bg-pink-100 text-magenta",
  },
  {
    title: "Student Deals ₹599+",
    subtitle: "Campus beauty & hair combos",
    href: "/#student-packages",
    icon: Tag,
    cardClass:
      "border-gold/50 bg-gradient-to-br from-amber-50/90 via-ivory to-blush text-ink hover:border-magenta/50",
    iconClass: "bg-gold/25 text-obsidian",
  },
  {
    title: "Beauty Academy",
    subtitle: "Learn makeup, hair & tailoring",
    href: "/academy",
    icon: GraduationCap,
    cardClass:
      "border-purple-200/80 bg-gradient-to-br from-purple-50 to-white text-ink hover:border-magenta/50",
    iconClass: "bg-purple-100 text-purple-800",
  },
] as const;

export default function HomePage() {
  return (
    <>
      {/* Hero Bento */}
      <section className="relative overflow-hidden bg-obsidian text-white">
        <div className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-magenta/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 right-0 h-96 w-96 rounded-full bg-gold/15 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-6 px-4 py-8 sm:gap-10 sm:px-6 sm:py-14 lg:grid-cols-12 lg:py-16">
          {/* Left Bento Column: Welcome + Actions + 2x2 Stats */}
          <div className="space-y-5 lg:col-span-7">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-gold/40 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-gold-light">
              <ShieldCheck className="h-4 w-4 shrink-0" />
              <span>Ladies Beauty Parlour &amp; Academy in Kadapa</span>
            </div>

            <h1
              lang="te"
              className="font-telugu text-3xl font-bold leading-[1.35] tracking-normal text-white sm:text-5xl sm:leading-[1.28] lg:text-[3.35rem]"
            >
              కడపలో ప్రతిరోజూ{" "}
              <span className="text-gold-light drop-shadow-[0_2px_14px_rgba(243,213,122,0.22)]">
                అందంగా మెరిసిపోండి
              </span>
            </h1>

            <p className="max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
              Welcome to{" "}
              <strong className="font-semibold text-white">
                Sussma&apos;s Fashion &amp; Beauty
              </strong>{" "}
              in Vishwanathapuram — a warm, ladies-only parlour for haircuts,
              facials, mehndi, and wedding makeup, plus easy hands-on beauty
              and tailoring courses.
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <InquiryButton
                mode="salon"
                className="inline-flex items-center gap-2 rounded-full bg-magenta px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-magenta/30 transition hover:bg-rose-glow"
              >
                <MessageCircle className="h-4 w-4" />
                Book on WhatsApp
              </InquiryButton>

              <Link
                href="/academy"
                className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-white/5 px-6 py-3.5 text-sm font-semibold text-gold-light transition hover:bg-white/10"
              >
                <GraduationCap className="h-4 w-4" />
                Courses
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* 2x2 Mobile Bento Stats Grid */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="rounded-3xl border border-white/15 bg-white/5 p-3.5 backdrop-blur-sm sm:p-4">
                <div className="flex items-center gap-2 text-gold-light">
                  <Star className="h-4 w-4 shrink-0 fill-gold text-gold" />
                  <span className="text-xs font-semibold text-white sm:text-sm">
                    4.9 ★ · {BUSINESS.rating.count} Reviews
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-white/65">
                  Loved on Google Maps
                </p>
              </div>

              <div className="rounded-3xl border border-white/15 bg-white/5 p-3.5 backdrop-blur-sm sm:p-4">
                <div className="flex items-center gap-2 text-gold-light">
                  <Clock className="h-4 w-4 shrink-0" />
                  <span className="text-xs font-semibold text-white sm:text-sm">
                    Open 10 AM – 8 PM
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-white/65">
                  Open all 7 days
                </p>
              </div>

              <div className="rounded-3xl border border-white/15 bg-white/5 p-3.5 backdrop-blur-sm sm:p-4">
                <div className="flex items-center gap-2 text-gold-light">
                  <ShieldCheck className="h-4 w-4 shrink-0" />
                  <span className="text-xs font-semibold text-white sm:text-sm">
                    100% Ladies Only
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-white/65">
                  Safe &amp; private parlour
                </p>
              </div>

              <div className="rounded-3xl border border-white/15 bg-white/5 p-3.5 backdrop-blur-sm sm:p-4">
                <div className="flex items-center gap-2 text-gold-light">
                  <MapPin className="h-4 w-4 shrink-0" />
                  <span className="text-xs font-semibold text-white sm:text-sm">
                    Near Railway Gate
                  </span>
                </div>
                <p className="mt-1 truncate text-[11px] text-white/65">
                  Vishwanathapuram, Kadapa
                </p>
              </div>
            </div>
          </div>

          {/* Right Bento Photo Card */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-gold/40 bg-plum shadow-2xl sm:aspect-[3/4]">
                <Image
                  src="/images/hero-beauty.jpg"
                  alt="Smiling beauty makeover at Sussma's Fashion & Beauty Kadapa"
                  fill
                  priority
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-transparent to-transparent" />
                <div className="absolute bottom-3.5 left-3.5 right-3.5 rounded-2xl border border-gold/30 bg-obsidian/85 p-3.5 backdrop-blur-md sm:bottom-5 sm:left-5 sm:right-5 sm:p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-light sm:text-[11px]">
                        Proprietor: {BUSINESS.proprietor}
                      </p>
                      <p className="font-display text-lg font-semibold text-white sm:text-xl">
                        Hair · Skin · Bridal · Academy
                      </p>
                    </div>
                    <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-gold/70 bg-black sm:h-12 sm:w-12">
                      <Image
                        src="/images/logo.jpg"
                        alt="Sussma's Logo"
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Friendly Marquee */}
      <LuxuryMarquee />

      {/* 2-Column Mobile Bento Quick-Menu */}
      <section className="border-b border-blush-deep bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-magenta">
                Easy Quick Menu
              </p>
              <h2 className="mt-1 font-display text-3xl font-semibold text-ink sm:text-4xl">
                What Are You Looking For?
              </h2>
            </div>
            <p className="text-xs text-muted sm:text-sm">
              Tap any card below to jump straight to what you need.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            {QUICK_MENU_TILES.map((tile, idx) => {
              const Icon = tile.icon;
              const isDark = "dark" in tile && tile.dark;
              return (
                <Reveal key={tile.title} delayMs={idx * 50}>
                  <Link
                    href={tile.href}
                    className={`group flex h-full flex-col justify-between rounded-3xl border p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:p-5 ${tile.cardClass}`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl ${tile.iconClass}`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <ArrowUpRight
                        className={`h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                          isDark ? "text-gold-light" : "text-magenta/70"
                        }`}
                      />
                    </div>
                    <div className="mt-4">
                      <h3 className="font-display text-lg font-semibold leading-snug sm:text-2xl">
                        {tile.title}
                      </h3>
                      <p
                        className={`mt-1 text-xs leading-snug ${
                          isDark ? "text-white/75" : "text-muted"
                        }`}
                      >
                        {tile.subtitle}
                      </p>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <BrandDivider theme="light" />

      {/* Salon Services Bento */}
      <Reveal>
        <ServiceShowcase defaultCategory="hair" />
      </Reveal>

      {/* Student Deals Bento */}
      <Reveal delayMs={60}>
        <StudentPackagesSection />
      </Reveal>

      {/* Bridal Spotlight */}
      <Reveal>
        <BridalSpotlight />
      </Reveal>

      {/* Beauty & Fashion Academy */}
      <Reveal>
        <AcademySection showExploreLink />
      </Reveal>

      <BrandDivider theme="light" />

      {/* Meet K. Sussma Reddy */}
      <Reveal>
        <FounderStory />
      </Reveal>

      <BrandDivider theme="light" />

      {/* Lookbook & Instagram */}
      <Reveal>
        <LookbookGallery />
      </Reveal>

      {/* Google Reviews */}
      <Reveal>
        <ReviewsSection />
      </Reveal>

      <BrandDivider theme="light" />

      {/* Common Questions */}
      <Reveal>
        <FaqSection categoryFilter="All" />
      </Reveal>

      {/* Nearby Areas & Location Strip */}
      <ServiceAreaStrip />
    </>
  );
}
