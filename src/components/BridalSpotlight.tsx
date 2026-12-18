"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { BRIDAL_JOURNEY } from "@/data/services";
import { InquiryButton } from "./InquiryButton";

const CEREMONIES = [
  {
    id: "muhurtham",
    label: "Wedding Day",
    title: "Wedding Day (Muhurtham) Makeup & Draping",
    summary:
      "Long-lasting, sweat-proof makeup that looks natural in person and great in photos—paired with neat Kanjivaram saree pleats, temple jewellery pinning, and fresh jasmine flowers.",
    details: [
      "Sweat-proof, photo-ready base",
      "Neat saree & jewellery pinning",
      "Fresh jasmine jadai & flowers",
    ],
    bookingItem: "Wedding Day Bridal Makeup",
  },
  {
    id: "haldi",
    label: "Haldi",
    title: "Fresh & Glowing Haldi & Pellikooturu Look",
    summary:
      "Light, breathable makeup with a soft natural glow, water-resistant finish, and fresh floral hair styling made for sunny morning rituals.",
    details: [
      "Light, fresh skin glow",
      "Fresh marigold & jasmine hair",
      "Easy, comfy saree draping",
    ],
    bookingItem: "Haldi & Pre-Wedding Care",
  },
  {
    id: "reception",
    label: "Engagement & Reception",
    title: "Evening Glam for Engagement & Reception",
    summary:
      "Soft shimmer eyes, glowing cheeks, and wavy hair or neat low buns styled to match evening lights, lehengas, gowns, or silk sarees.",
    details: [
      "Evening photo-friendly glam",
      "Custom lashes & soft eye makeup",
      "Lehenga, gown, or saree draping",
    ],
    bookingItem: "Engagement & Reception Makeup",
  },
] as const;

export function BridalSpotlight() {
  const [activeId, setActiveId] =
    useState<(typeof CEREMONIES)[number]["id"]>("muhurtham");
  const current = CEREMONIES.find((c) => c.id === activeId) ?? CEREMONIES[0];

  return (
    <section className="bg-obsidian py-14 text-white sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:gap-12 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-gold/35 shadow-2xl sm:aspect-[3/4]">
            <Image
              src="/images/bridal-muhurtham.jpg"
              alt="Telugu Wedding Day Bridal Makeup at Sussma's Fashion & Beauty in Kadapa"
              fill
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-obsidian via-obsidian/55 to-transparent p-5 sm:p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-light">
                Saree, Jewellery &amp; Hair Included
              </p>
              <p className="mt-1 font-display text-xl font-semibold text-white sm:text-2xl">
                Calm, On-Time Wedding Prep
              </p>
            </div>
          </div>
        </div>

        <div className="min-w-0 space-y-5 lg:col-span-7">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
              Bridal Studio · Kadapa
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold leading-tight sm:text-5xl">
              Bridal Makeup &amp; Saree Draping for Every Ceremony
            </h2>
          </div>

          {/* Simple Ceremony Tabs */}
          <div
            role="tablist"
            aria-label="Bridal Ceremonies"
            className="flex flex-wrap gap-2"
          >
            {CEREMONIES.map((ceremony) => {
              const active = ceremony.id === activeId;
              return (
                <button
                  key={ceremony.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveId(ceremony.id)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition ${
                    active
                      ? "bg-magenta text-white shadow-md shadow-magenta/25"
                      : "border border-white/15 bg-white/5 text-white/80 hover:border-gold/50 hover:text-gold-light"
                  }`}
                >
                  {ceremony.label}
                </button>
              );
            })}
          </div>

          {/* Selected Ceremony Bento Card */}
          <div className="rounded-3xl border border-gold/25 bg-white/[0.04] p-5 sm:p-6">
            <h3 className="font-display text-2xl font-semibold text-gold-light">
              {current.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-white/80">
              {current.summary}
            </p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-3">
              {current.details.map((detail) => (
                <li
                  key={detail}
                  className="flex items-start gap-2 rounded-2xl border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-medium text-white/90"
                >
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-light" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 2-Column Mobile Bento Grid for 3 Easy Steps */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
            {BRIDAL_JOURNEY.map((step, index) => (
              <div
                key={step.phase}
                className={`rounded-3xl border border-white/10 bg-white/5 p-4 ${
                  index === 2 ? "col-span-2 sm:col-span-1" : "col-span-1"
                }`}
              >
                <p className="text-[11px] font-semibold uppercase tracking-wider text-gold-light">
                  {step.phase}
                </p>
                <h4 className="mt-1.5 font-display text-lg font-semibold sm:text-xl">
                  {step.title}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-white/75">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <InquiryButton
              mode="bridal"
              item={current.bookingItem}
              className="inline-flex items-center gap-2 rounded-full bg-magenta px-6 py-3 text-sm font-semibold text-white transition hover:bg-rose-glow"
            >
              <Sparkles className="h-4 w-4" />
              Book {current.label} Visit
            </InquiryButton>
            <Link
              href="/bridal"
              className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-5 py-3 text-sm font-semibold text-gold-light transition hover:bg-white/5"
            >
              See Bridal Guide
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
