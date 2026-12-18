"use client";

import { Award, CalendarHeart, Check, Plus, Sparkles } from "lucide-react";
import { STUDENT_PACKAGES } from "@/data/studentPackages";
import { useBooking } from "./BookingContext";

export function StudentPackagesSection() {
  const { openBooking, selectedItems, toggleQueuedItem } = useBooking();
  const regularPackages = STUDENT_PACKAGES.filter((pkg) => !pkg.featured);
  const signaturePackage = STUDENT_PACKAGES.find((pkg) => pkg.featured);

  return (
    <section
      id="student-packages"
      className="relative overflow-hidden border-y border-gold/25 bg-gradient-to-b from-blush via-ivory to-blush py-14 sm:py-20"
    >
      <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-magenta/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-10 h-72 w-72 rounded-full bg-gold/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-magenta shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-gold" />
              Student Special Offers
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-5xl">
              Student Beauty &amp; Hair Deals
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            Budget-friendly salon combos for college students and young women in
            Kadapa — from quick haircuts and facials to silky hair smoothing.
          </p>
        </div>

        {/* 2-Column Mobile / 4-Column Desktop Bento Grid */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {regularPackages.map((pkg) => {
            const label = `Student Deal ${pkg.price} — ${pkg.title}`;
            const isQueued = selectedItems.includes(label);
            return (
              <article
                key={pkg.id}
                className={`group flex flex-col justify-between rounded-3xl border bg-white p-3.5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-xl sm:p-5 ${
                  isQueued
                    ? "border-magenta/50 ring-2 ring-magenta/15"
                    : "border-gold/30 hover:border-magenta/40"
                }`}
              >
                <div>
                  {/* Tag + Compact Gold Medallion Row */}
                  <div className="flex items-start justify-between gap-1.5">
                    <span className="inline-block rounded-full bg-blush px-2 py-0.5 text-[10px] font-semibold text-magenta sm:px-2.5 sm:py-1 sm:text-[11px]">
                      {pkg.tag}
                    </span>

                    <div className="gold-medallion flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-full border-2 border-gold-light text-obsidian shadow-md ring-2 ring-gold/20 transition-transform duration-300 group-hover:scale-105 sm:h-14 sm:w-14 sm:ring-4">
                      <span className="text-[7px] font-bold uppercase tracking-wider opacity-80 sm:text-[8px]">
                        Only
                      </span>
                      <span className="font-display text-sm font-bold leading-none sm:text-base">
                        {pkg.price}
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-2.5 font-display text-lg font-semibold leading-tight text-ink sm:text-2xl">
                    {pkg.title}
                  </h3>

                  <ul className="mt-3 space-y-1.5 border-t border-blush pt-2.5 sm:mt-4 sm:pt-3.5">
                    {pkg.includes.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-1.5 text-[11px] leading-snug text-ink/85 sm:text-xs"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-magenta" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 flex items-center gap-1.5 sm:mt-5 sm:gap-2">
                  <button
                    type="button"
                    onClick={() => openBooking({ mode: "salon", item: label })}
                    className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-obsidian px-3 py-2 text-[11px] font-semibold text-gold-light transition hover:bg-magenta hover:text-white sm:px-4 sm:py-2.5 sm:text-xs"
                  >
                    <CalendarHeart className="h-3.5 w-3.5 shrink-0" />
                    <span>Book {pkg.price}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleQueuedItem(label)}
                    aria-label={
                      isQueued
                        ? `Remove ${pkg.title} from visit`
                        : `Add ${pkg.title} to visit`
                    }
                    className={`inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border transition sm:h-10 sm:w-10 ${
                      isQueued
                        ? "border-magenta bg-magenta text-white"
                        : "border-gold/40 bg-blush/50 text-ink hover:border-magenta hover:text-magenta"
                    }`}
                  >
                    {isQueued ? (
                      <Check className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    ) : (
                      <Plus className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    )}
                  </button>
                </div>
              </article>
            );
          })}

          {/* Featured ₹4,999 Full-Width Dark-Gold Bento Banner Card */}
          {signaturePackage && (
            <article className="col-span-2 overflow-hidden rounded-3xl border border-gold/45 bg-obsidian p-5 text-white shadow-2xl sm:p-7 lg:col-span-4">
              <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
                <div className="flex items-start gap-4 sm:items-center sm:gap-5">
                  <div className="gold-medallion flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-full border-2 border-gold-light text-obsidian shadow-xl ring-4 ring-gold/25 sm:h-22 sm:w-22">
                    <Award className="mb-0.5 h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    <span className="font-display text-lg font-bold leading-none sm:text-2xl">
                      {signaturePackage.price}
                    </span>
                    <span className="mt-0.5 text-[8px] font-bold uppercase tracking-wider sm:text-[9px]">
                      Special
                    </span>
                  </div>

                  <div className="min-w-0 space-y-1.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/35 bg-white/5 px-3 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-gold-light sm:text-[11px]">
                      {signaturePackage.tag}
                    </span>
                    <h3 className="font-display text-2xl font-semibold leading-tight sm:text-3xl">
                      {signaturePackage.title}
                    </h3>
                    <p className="max-w-2xl text-xs leading-relaxed text-white/80 sm:text-sm">
                      Pick any 1 hair smoothing treatment:{" "}
                      <span className="font-semibold text-gold-light">
                        Cysteine Treatment
                      </span>
                      ,{" "}
                      <span className="font-semibold text-gold-light">
                        Nanoplastia Treatment
                      </span>
                      , or{" "}
                      <span className="font-semibold text-gold-light">
                        Hair Botox Treatment
                      </span>{" "}
                      for smooth, shiny, frizz-free hair.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    openBooking({
                      mode: "salon",
                      item: `Student Deal ${signaturePackage.price} — ${signaturePackage.title}`,
                    })
                  }
                  className="inline-flex w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-magenta px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-magenta/30 transition hover:bg-rose-glow lg:w-auto lg:px-7 lg:py-3.5"
                >
                  <CalendarHeart className="h-4 w-4" />
                  Book {signaturePackage.price} Deal
                </button>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
