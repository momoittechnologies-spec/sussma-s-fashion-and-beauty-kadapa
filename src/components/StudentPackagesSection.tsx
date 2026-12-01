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
      className="relative overflow-hidden border-y border-gold/25 bg-gradient-to-b from-blush via-ivory to-blush py-16 sm:py-24"
    >
      <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-magenta/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-10 h-72 w-72 rounded-full bg-gold/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-magenta shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-gold" />
              Exclusive Student Packages
            </span>
            <h2 className="mt-3 font-display text-4xl font-semibold text-ink sm:text-5xl">
              Curated Student Beauty &amp; Hair Deals
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            Thoughtfully bundled salon combos crafted for college students and
            young women in Kadapa—combining advanced cuts, crystal mani-pedis,
            facials, and smoothing treatments.
          </p>
        </div>

        {/* 4 Everyday Student Combos */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {regularPackages.map((pkg) => {
            const label = `Student Package ${pkg.price} — ${pkg.title}`;
            const isQueued = selectedItems.includes(label);
            return (
              <article
                key={pkg.id}
                className={`group flex flex-col justify-between rounded-3xl border bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-xl ${
                  isQueued
                    ? "border-magenta/50 ring-2 ring-magenta/15"
                    : "border-gold/30 hover:border-magenta/40"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="inline-block rounded-full bg-blush px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-magenta">
                        {pkg.tag}
                      </span>
                      <h3 className="mt-3 font-display text-2xl font-semibold text-ink">
                        {pkg.title}
                      </h3>
                    </div>

                    {/* Gold Medallion Price Seal */}
                    <div className="gold-medallion flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-full border-2 border-gold-light text-obsidian shadow-md ring-4 ring-gold/20 transition-transform duration-300 group-hover:scale-105">
                      <span className="text-[9px] font-bold uppercase tracking-wider opacity-80">
                        Only
                      </span>
                      <span className="font-display text-lg font-bold leading-none">
                        {pkg.price}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2.5 border-t border-blush pt-4">
                    {pkg.includes.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-ink/85"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-magenta" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openBooking({ mode: "salon", item: label })}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-obsidian px-4 py-3 text-xs font-semibold uppercase tracking-wider text-gold-light transition hover:bg-magenta hover:text-white cursor-pointer"
                  >
                    <CalendarHeart className="h-3.5 w-3.5" />
                    Book {pkg.price} Package
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleQueuedItem(label)}
                    aria-label={
                      isQueued
                        ? `Remove ${pkg.title} from visit`
                        : `Add ${pkg.title} to visit`
                    }
                    className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition cursor-pointer ${
                      isQueued
                        ? "border-magenta bg-magenta text-white"
                        : "border-gold/40 bg-blush/50 text-ink hover:border-magenta hover:text-magenta"
                    }`}
                  >
                    {isQueued ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Featured ₹4,999 Hair Transformation Card */}
        {signaturePackage && (
          <article className="mt-8 overflow-hidden rounded-[2rem] border border-gold/45 bg-obsidian p-6 text-white shadow-2xl sm:p-8">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
                <div className="gold-medallion flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-full border-2 border-gold-light text-obsidian shadow-xl ring-4 ring-gold/25">
                  <Award className="mb-0.5 h-4 w-4" />
                  <span className="font-display text-2xl font-bold leading-none">
                    {signaturePackage.price}
                  </span>
                  <span className="mt-0.5 text-[9px] font-bold uppercase tracking-wider">
                    Special
                  </span>
                </div>

                <div className="space-y-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/35 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-gold-light">
                    {signaturePackage.tag}
                  </span>
                  <h3 className="font-display text-3xl font-semibold sm:text-4xl">
                    {signaturePackage.title}
                  </h3>
                  <p className="max-w-2xl text-sm leading-relaxed text-white/80">
                    Choose any one premium salon smoothing &amp; hair repair
                    ritual:{" "}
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
                    for silky, frizz-free shine.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  openBooking({
                    mode: "salon",
                    item: `Student Package ${signaturePackage.price} — ${signaturePackage.title}`,
                  })
                }
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-magenta px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-magenta/30 transition hover:bg-rose-glow cursor-pointer"
              >
                <CalendarHeart className="h-4 w-4" />
                Book {signaturePackage.price} Treatment
              </button>
            </div>
          </article>
        )}
      </div>
    </section>
  );
}
