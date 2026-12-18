import Image from "next/image";
import Link from "next/link";
import {
  Award,
  CalendarHeart,
  GraduationCap,
  HeartHandshake,
  Leaf,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { BUSINESS } from "@/data/business";
import { InquiryButton } from "./InquiryButton";

const STUDIO_HIGHLIGHTS = [
  {
    icon: ShieldCheck,
    title: "100% Ladies Only",
    detail:
      "A private, comfortable parlour and training space just for women and brides.",
  },
  {
    icon: Leaf,
    title: "Gentle Care",
    detail:
      "Soft herbal and trusted salon products picked to suit your skin and hair.",
  },
  {
    icon: HeartHandshake,
    title: "Friendly Staff",
    detail:
      "Warm, patient care with zero rush—from quick trims to wedding mornings.",
  },
  {
    icon: GraduationCap,
    title: "Learn & Earn",
    detail:
      "Hands-on parlour and tailoring classes to help women build steady skills.",
  },
];

export function FounderStory() {
  return (
    <section
      id="founder-story"
      className="border-t border-blush-deep bg-blush/60 py-14 sm:py-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:gap-12 sm:px-6 lg:grid-cols-12">
        {/* Founder Photo & Studio Seal */}
        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-md">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-gold/45 bg-obsidian shadow-2xl sm:aspect-[3/4]">
              <Image
                src="/images/hair-studio.jpg"
                alt="Warm, ladies-only salon care at Sussma's Fashion & Beauty in Kadapa"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-light">
                  Owner &amp; Main Trainer
                </p>
                <p className="mt-1 font-display text-2xl font-semibold sm:text-3xl">
                  {BUSINESS.proprietor}
                </p>
                <p className="mt-1 text-xs text-white/80">
                  {BUSINESS.address.street} · {BUSINESS.address.city}
                </p>
              </div>
            </div>

            {/* Studio Trust Pill */}
            <div className="absolute -bottom-4 right-2 flex items-center gap-2.5 rounded-2xl border border-gold/50 bg-obsidian/95 p-2.5 pr-3.5 text-white shadow-xl backdrop-blur-md sm:-bottom-5 sm:-right-5 sm:gap-3 sm:p-3 sm:pr-4">
              <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-gold/50 sm:h-14 sm:w-14">
                <Image
                  src="/images/logo.jpg"
                  alt="Sussma's Fashion & Beauty logo"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-gold-light">
                  Trusted in Kadapa
                </p>
                <p className="font-display text-base font-semibold leading-tight text-white sm:text-lg">
                  {BUSINESS.rating.score} ★ Google Rated
                </p>
                <p className="text-[11px] text-white/75">
                  {BUSINESS.rating.count} Google Reviews
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Warm Story + 2x2 Mobile Bento Highlights Grid */}
        <div className="min-w-0 space-y-5 pt-2 lg:col-span-7 lg:pt-0">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-magenta">
              <Award className="h-3.5 w-3.5" />
              Our Parlour Story
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-ink sm:text-5xl">
              Meet <span className="text-magenta">{BUSINESS.proprietor}</span>
            </h2>
          </div>

          <div className="space-y-3 text-sm leading-relaxed text-muted sm:text-base">
            <p>
              At{" "}
              <strong className="font-semibold text-ink">
                {BUSINESS.name}
              </strong>
              , you are welcomed like family. Located near Yerramukka Palli
              Railway Gate in Vishwanathapuram, our parlour is a calm, 100%
              ladies-only space where our staff listens first before starting
              any service.
            </p>
            <p>
              Whether you drop in for a quick haircut, a relaxing facial,
              wedding day prep, or our beauty and tailoring classes,{" "}
              {BUSINESS.proprietor} and her friendly team make sure everything
              is clean, comfortable, and never rushed.
            </p>
          </div>

          {/* 2x2 Mobile Bento Highlights Grid */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {STUDIO_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="min-w-0 rounded-3xl border border-blush-deep bg-white p-3.5 shadow-sm sm:p-4"
                >
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-blush text-magenta">
                      <Icon className="h-4 w-4" />
                    </span>
                    <h3 className="font-display text-base font-semibold leading-tight text-ink sm:text-lg">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-[11px] leading-relaxed text-muted sm:text-xs">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <InquiryButton
              mode="salon"
              item="Visit with K. Sussma Reddy's Team"
              className="inline-flex items-center gap-2 rounded-full bg-magenta px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-magenta/20 transition hover:bg-rose-glow"
            >
              <CalendarHeart className="h-4 w-4" />
              Book a Visit
            </InquiryButton>

            <Link
              href="/academy"
              className="inline-flex items-center gap-2 rounded-full border border-gold/60 bg-white px-5 py-3 text-sm font-semibold text-ink transition hover:border-magenta hover:text-magenta"
            >
              <Sparkles className="h-4 w-4 text-magenta" />
              See Academy Courses
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
