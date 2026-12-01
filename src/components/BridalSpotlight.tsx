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
    label: "Muhurtham",
    title: "Traditional Telugu Muhurtham Bridal",
    summary:
      "Luminous, sweat-resistant HD base paired with classic kohl-defined eyes, rich lip tones, neatly pleated Kanjivaram saree, temple jewellery pinning, and fresh jasmine floral jadai.",
    details: [
      "Long-wear HD / camera-ready base",
      "Kanjivaram saree & temple jewellery setting",
      "Traditional floral jadai & gajra styling",
    ],
    bookingItem: "Signature Telugu Muhurtham Bridal",
  },
  {
    id: "haldi",
    label: "Pellikooturu & Haldi",
    title: "Dewy Pellikooturu & Haldi Morning Look",
    summary:
      "Fresh, breathable skin-first glow with soft shimmer, waterproof accents, and effortless open waves or floral braid styling suited for sunlit morning rituals.",
    details: [
      "Water-resistant dewy finish",
      "Fresh marigold & jasmine hair accents",
      "Light saree or half-saree draping",
    ],
    bookingItem: "Pellikooturu, Haldi & Pre-Bridal Care",
  },
  {
    id: "reception",
    label: "Reception & Engagement",
    title: "Contemporary Reception & Nischitartham Glam",
    summary:
      "Sculpted highlighter, soft smokey or shimmer cut-crease eyes, and glossy waves or sleek low buns crafted for evening lighting, lehengas, and gowns.",
    details: [
      "Flash-friendly sculpted glam",
      "Custom lash & soft smokey eye work",
      "Lehenga, gown, or silk draping",
    ],
    bookingItem: "Reception & Engagement Glam",
  },
] as const;

export function BridalSpotlight() {
  const [activeId, setActiveId] = useState<(typeof CEREMONIES)[number]["id"]>(
    "muhurtham"
  );
  const current = CEREMONIES.find((c) => c.id === activeId) ?? CEREMONIES[0];

  return (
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
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-obsidian via-obsidian/40 to-transparent p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-light">
                Custom Trial &amp; Saree Coordination
              </p>
              <p className="mt-1 font-display text-2xl font-semibold text-white">
                Calm, Punctual Wedding-Morning Prep
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-6 lg:col-span-7">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-light">
              Bridal Studio · Kadapa
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold leading-tight sm:text-5xl">
              Timeless Telugu Muhurtham &amp; Reception Bridal Makeovers
            </h2>
          </div>

          {/* Interactive Ceremony Switcher */}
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
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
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

          {/* Selected Ceremony Panel */}
          <div className="rounded-3xl border border-gold/25 bg-white/[0.04] p-6">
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
                  className="flex items-start gap-2 text-xs font-medium text-white/90"
                >
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-light" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 3-Step Bridal Journey */}
          <div className="grid gap-4 sm:grid-cols-3">
            {BRIDAL_JOURNEY.map((step) => (
              <div
                key={step.phase}
                className="rounded-2xl border border-white/10 bg-white/5 p-4"
              >
                <p className="text-[11px] font-semibold uppercase tracking-wider text-gold-light">
                  {step.phase}
                </p>
                <h4 className="mt-1.5 font-display text-xl font-semibold">
                  {step.title}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-white/70">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3.5 pt-1">
            <InquiryButton
              mode="bridal"
              item={current.bookingItem}
              className="inline-flex items-center gap-2 rounded-full bg-magenta px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-rose-glow"
            >
              <Sparkles className="h-4 w-4" />
              Book {current.label} Consultation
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
  );
}
