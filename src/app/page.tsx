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
import { BRIDAL_JOURNEY } from "@/data/services";
import { InquiryButton } from "@/components/InquiryButton";
import { ServiceShowcase } from "@/components/ServiceShowcase";
import { StudentPackagesSection } from "@/components/StudentPackagesSection";
import { AcademySection } from "@/components/AcademySection";
import { LookbookGallery } from "@/components/LookbookGallery";
import { ReviewsSection } from "@/components/ReviewsSection";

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
              <span>Kadapa</span>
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
              in Viswanathapuram, Kadapa—a serene, ladies-only salon for hair,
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
                  <p className="text-white/65">30 Verified Google Reviews</p>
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
              <div className="relative aspect-[3/4] overflow-hidden rounded-[2rem] border border-gold/40 bg-plum shadow-2xl">
                <Image
                  src="/images/hero-bridal.jpg"
                  alt="Glamorous South Indian beauty makeover at Sussma's Fashion & Beauty Kadapa"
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
      </section>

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
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-start gap-3.5">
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
            );
          })}
        </div>
      </section>

      {/* Interactive Salon Menu */}
      <ServiceShowcase defaultCategory="hair" />

      {/* Student Packages */}
      <StudentPackagesSection />

      {/* Bridal Spotlight Band */}
      <section className="bg-obsidian py-16 text-white sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[2rem] border border-gold/35 shadow-2xl">
              <Image
                src="/images/bridal-muhurtham.jpg"
                alt="Traditional Telugu Muhurtham Bridal Makeup in Kadapa"
                fill
                className="object-cover"
              />
            </div>
          </div>

          <div className="space-y-6 lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-light">
              Bridal Studio · Kadapa
            </p>
            <h2 className="font-display text-4xl font-semibold leading-tight sm:text-5xl">
              Timeless Telugu Muhurtham &amp; Reception Bridal Makeovers
            </h2>
            <p className="text-base leading-relaxed text-white/75">
              From early-morning <em>Muhurtham</em> rituals to vibrant{" "}
              <em>Pellikooturu</em> mornings and evening receptions, our bridal
              team delivers sweat-resistant, skin-true artistry paired with
              neatly pleated Kanjivaram sarees, temple jewellery placement, and
              fresh floral <em>jadai</em> styling.
            </p>

            <div className="grid gap-4 pt-2 sm:grid-cols-3">
              {BRIDAL_JOURNEY.map((step) => (
                <div
                  key={step.phase}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-gold-light">
                    {step.phase}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-semibold">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/70">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3.5 pt-2">
              <InquiryButton
                mode="bridal"
                item="Signature Telugu Muhurtham Bridal"
                className="inline-flex items-center gap-2 rounded-full bg-magenta px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-rose-glow"
              >
                <Sparkles className="h-4 w-4" />
                Book Bridal Consultation
              </InquiryButton>
              <Link
                href="/bridal"
                className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-6 py-3.5 text-sm font-semibold text-gold-light transition hover:bg-white/5"
              >
                Explore Bridal Experience
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Academy Hub */}
      <AcademySection showExploreLink />

      {/* Lookbook & Instagram */}
      <LookbookGallery />

      {/* Reviews */}
      <ReviewsSection />
    </>
  );
}
