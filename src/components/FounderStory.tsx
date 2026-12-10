import Image from "next/image";
import Link from "next/link";
import {
  Award,
  CalendarHeart,
  GraduationCap,
  Leaf,
  ShieldCheck,
  Users,
} from "lucide-react";
import { BUSINESS } from "@/data/business";
import { InquiryButton } from "./InquiryButton";

const STUDIO_PROMISES = [
  {
    icon: ShieldCheck,
    title: "100% Ladies-Only Privacy",
    detail:
      "A serene, women-only sanctuary in Vishwanathapuram where every guest feels completely relaxed and respected.",
  },
  {
    icon: Leaf,
    title: "Gentle Herbal & Salon-Grade Care",
    detail:
      "Skin-first assessments pairing soothing herbal rituals with trusted salon-grade products suited to Indian skin and hair.",
  },
  {
    icon: Users,
    title: "Smooth Staff Coordination",
    detail:
      "Attentive listening, clear guidance, and punctual preparation—from quick weekday haircuts to full Muhurtham mornings.",
  },
  {
    icon: GraduationCap,
    title: "Empowering Kadapa Women",
    detail:
      "Hands-on salon and fashion training that equips aspiring artists and boutique creators with real, confidence-building skills.",
  },
];

export function FounderStory() {
  return (
    <section
      id="founder-story"
      className="border-t border-blush-deep bg-blush/60 py-16 sm:py-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
        {/* Editorial Visual Column */}
        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-md">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[2rem] border border-gold/45 bg-obsidian shadow-2xl">
              <Image
                src="/images/hair-studio.jpg"
                alt="Precision hair and studio care at Sussma's Fashion & Beauty in Kadapa"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/25 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-light">
                  Proprietor &amp; Lead Mentor
                </p>
                <p className="mt-1 font-display text-3xl font-semibold">
                  {BUSINESS.proprietor}
                </p>
                <p className="mt-1 text-xs text-white/75">
                  {BUSINESS.address.street} · {BUSINESS.address.city}
                </p>
              </div>
            </div>

            {/* Ornate Studio Logo Seal */}
            <div className="absolute -bottom-5 -right-3 flex items-center gap-3 rounded-2xl border border-gold/50 bg-obsidian/95 p-3 pr-4 text-white shadow-xl backdrop-blur-md sm:-right-6">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-gold/50">
                <Image
                  src="/images/logo.jpg"
                  alt="Sussma's Fashion & Beauty official studio seal"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-light">
                  Trusted in Kadapa
                </p>
                <p className="font-display text-lg font-semibold leading-tight text-white">
                  {BUSINESS.rating.score}★ Google Rated
                </p>
                <p className="text-[11px] text-white/70">
                  {BUSINESS.rating.count} Verified Reviews
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Editorial Story Column */}
        <div className="space-y-6 lg:col-span-7">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-magenta">
              <Award className="h-3.5 w-3.5" />
              Founder&apos;s Vision · Ladies-Only Sanctuary
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">
              Crafted with Care by{" "}
              <span className="text-magenta">{BUSINESS.proprietor}</span>
            </h2>
          </div>

          <div className="space-y-4 text-sm leading-relaxed text-muted sm:text-base">
            <p>
              At{" "}
              <strong className="font-semibold text-ink">
                {BUSINESS.name}
              </strong>
              , beauty care is built around trust, unhurried hospitality, and
              complete privacy. Located near Yerramukka Palli Railway Gate in
              Vishwanathapuram, our studio welcomes women across Kadapa into a
              calm, 100% ladies-only environment where every service starts with
              listening first.
            </p>
            <p>
              Whether you are visiting for a gentle herbal facial, a tailored
              haircut, a peaceful bridal prep morning, or stepping into our
              academy to build an independent career in beauty and fashion
              designing, {BUSINESS.proprietor} and her coordinated team ensure
              thoughtful hygiene, honest guidance, and warm personal attention.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {STUDIO_PROMISES.map((promise) => {
              const Icon = promise.icon;
              return (
                <div
                  key={promise.title}
                  className="rounded-2xl border border-blush-deep bg-white p-4 shadow-sm"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-blush text-magenta">
                      <Icon className="h-4 w-4" />
                    </span>
                    <h3 className="font-display text-lg font-semibold text-ink">
                      {promise.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    {promise.detail}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <InquiryButton
              mode="salon"
              item="Studio Consultation with K. Sussma Reddy's Team"
              className="inline-flex items-center gap-2 rounded-full bg-magenta px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-magenta/20 transition hover:bg-rose-glow"
            >
              <CalendarHeart className="h-4 w-4" />
              Book a Studio Visit
            </InquiryButton>

            <Link
              href="/academy"
              className="inline-flex items-center gap-2 rounded-full border border-gold/60 bg-white px-6 py-3.5 text-sm font-semibold text-ink transition hover:border-magenta hover:text-magenta"
            >
              <GraduationCap className="h-4 w-4 text-magenta" />
              Explore Women&apos;s Academy
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
