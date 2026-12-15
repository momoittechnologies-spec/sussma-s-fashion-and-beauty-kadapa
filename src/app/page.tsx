import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CalendarHeart,
  Clock,
  GraduationCap,
  MapPin,
  ShieldCheck,
  Sparkles,
  Star,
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

export default function HomePage() {
  return (
    <>
      {/* Editorial Hero */}
      <section className="relative overflow-hidden bg-obsidian text-white">
        <div className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-magenta/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 right-0 h-96 w-96 rounded-full bg-gold/15 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:py-20">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-gold/40 bg-white/5 px-4 py-1.5 text-xs font-semibold text-gold-light">
              <ShieldCheck className="h-4 w-4" />
              <span>{BUSINESS.ladiesOnlyBadge}</span>
              <span className="text-white/40">•</span>
              <span>Proprietor: {BUSINESS.proprietor}</span>
            </div>

            <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
              Radiant Beauty, Bridal Artistry &amp;{" "}
              <span className="gold-gradient-text">Career Training</span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              Welcome to{" "}
              <strong className="font-semibold text-white">
                Sussma&apos;s Fashion &amp; Beauty
              </strong>{" "}
              in Vishwanathapuram, Kadapa—a serene, ladies-only salon for hair,
              skin, spa, mehndi, and bespoke bridal makeovers, alongside a
              hands-on beauty &amp; fashion academy.
            </p>

            {/* Dual Gateway CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <InquiryButton
                mode="salon"
                className="inline-flex items-center gap-2 rounded-full bg-magenta px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-magenta/30 transition hover:bg-rose-glow"
              >
                <CalendarHeart className="h-4 w-4" />
                Book Salon / Bridal Slot
              </InquiryButton>

              <Link
                href="/academy"
                className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-white/5 px-6 py-3.5 text-sm font-semibold text-gold-light transition hover:bg-white/10"
              >
                <GraduationCap className="h-4 w-4" />
                Explore Academy Courses
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Trust Strip */}
            <div className="grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-3">
              <div className="flex items-start gap-2.5">
                <Star className="mt-0.5 h-4 w-4 shrink-0 fill-gold text-gold" />
                <div className="text-xs">
                  <p className="font-semibold text-white">4.9 / 5 Rating</p>
                  <p className="text-white/65">
                    {BUSINESS.rating.count} Verified Google Reviews
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" />
                <div className="text-xs">
                  <p className="font-semibold text-white">Open All 7 Days</p>
                  <p className="text-white/65">10:00 AM – 8:00 PM</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" />
                <div className="text-xs">
                  <p className="font-semibold text-white">
                    {BUSINESS.address.street}
                  </p>
                  <p className="text-white/65">
                    {BUSINESS.address.landmark}, {BUSINESS.address.locality}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Hero Visual Card */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md">
              {/* Floating Rating Badge */}
              <div className="absolute -left-3 top-6 z-10 hidden items-center gap-2 rounded-full border border-gold/50 bg-obsidian/90 px-4 py-2 text-xs font-semibold text-white shadow-xl backdrop-blur-md sm:inline-flex">
                <Star className="h-3.5 w-3.5 fill-gold text-gold" />
                <span>4.9★ Rated in Kadapa</span>
              </div>

              <div className="relative aspect-[3/4] overflow-hidden rounded-[2rem] border border-gold/40 bg-plum shadow-2xl">
                <Image
                  src="/images/hero-beauty.jpg"
                  alt="Radiant ivory and gold beauty makeover at Sussma's Fashion & Beauty Kadapa"
                  fill
                  priority
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-gold/30 bg-obsidian/85 p-4 backdrop-blur-md">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-light">
                        Signature Experience
                      </p>
                      <p className="font-display text-xl font-semibold text-white">
                        Bridal · Hair · Skin · Academy
                      </p>
                    </div>
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-gold/70 bg-black">
                      <Image
                        src="/images/logo.jpg"
                        alt="Sussma's Seal"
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

        {/* Quick-Intent Jump Strip */}
        <div className="border-t border-white/10 bg-black/35">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 text-xs sm:px-6">
            <span className="font-semibold uppercase tracking-widest text-gold-light">
              Quick Jump:
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href="#services"
                className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-medium text-white/90 transition hover:border-gold/50 hover:text-gold-light"
              >
                Salon Rituals
              </a>
              <a
                href="#student-packages"
                className="rounded-full border border-gold/40 bg-gold/10 px-3.5 py-1.5 font-semibold text-gold-light transition hover:bg-gold hover:text-obsidian"
              >
                Student Deals (from ₹599)
              </a>
              <Link
                href="/bridal"
                className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-medium text-white/90 transition hover:border-gold/50 hover:text-gold-light"
              >
                Bridal Studio
              </Link>
              <a
                href="#academy"
                className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-medium text-white/90 transition hover:border-gold/50 hover:text-gold-light"
              >
                Beauty &amp; Fashion Academy
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Luxury Editorial Marquee */}
      <LuxuryMarquee />

      {/* Why Ladies in Kadapa Choose Sussma's */}
      <section className="border-b border-blush-deep bg-white py-10">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          {[
            {
              icon: ShieldCheck,
              title: "100% Ladies-Only Privacy",
              text: "Relaxed, respectful atmosphere exclusively for women & brides.",
            },
            {
              icon: Sparkles,
              title: "Unhurried Bridal Care",
              text: "Smooth coordination across makeup, saree draping & jewellery.",
            },
            {
              icon: Award,
              title: "Competitive Local Value",
              text: "Transparent consultation with competitive options in Kadapa.",
            },
            {
              icon: GraduationCap,
              title: "Skill-Focused Academy",
              text: "Practical training in salon services, haircuts & fashion design.",
            },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delayMs={idx * 75}>
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-blush text-magenta">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="text-sm font-semibold text-ink">
                      {item.title}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      {item.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <BrandDivider theme="light" />

      {/* Interactive Salon Menu */}
      <Reveal>
        <ServiceShowcase defaultCategory="hair" />
      </Reveal>

      {/* Student Packages */}
      <Reveal delayMs={60}>
        <StudentPackagesSection />
      </Reveal>

      {/* Interactive Bridal Spotlight */}
      <Reveal>
        <BridalSpotlight />
      </Reveal>

      {/* Academy Hub */}
      <Reveal>
        <AcademySection showExploreLink />
      </Reveal>

      <BrandDivider theme="light" />

      {/* Founder & Studio Story */}
      <Reveal>
        <FounderStory />
      </Reveal>

      <BrandDivider theme="light" />

      {/* Lookbook & Instagram */}
      <Reveal>
        <LookbookGallery />
      </Reveal>

      {/* Reviews */}
      <Reveal>
        <ReviewsSection />
      </Reveal>

      <BrandDivider theme="light" />

      {/* Frequently Asked Questions */}
      <Reveal>
        <FaqSection categoryFilter="All" />
      </Reveal>

      {/* Local GEO Service Area Strip */}
      <ServiceAreaStrip />
    </>
  );
}
