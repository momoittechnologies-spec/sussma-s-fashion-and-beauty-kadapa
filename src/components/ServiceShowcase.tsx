"use client";

import Image from "next/image";
import { useState } from "react";
import { CalendarHeart, Check, Clock, Plus, Sparkles } from "lucide-react";
import {
  SALON_SERVICES,
  SERVICE_CATEGORIES,
  ServiceCategoryId,
} from "@/data/services";
import { useBooking } from "./BookingContext";

export function ServiceShowcase({
  defaultCategory = "hair",
}: {
  defaultCategory?: ServiceCategoryId;
}) {
  const [activeCategory, setActiveCategory] =
    useState<ServiceCategoryId>(defaultCategory);
  const { openBooking, selectedItems, toggleQueuedItem } = useBooking();

  const currentCategory =
    SERVICE_CATEGORIES.find((c) => c.id === activeCategory) ??
    SERVICE_CATEGORIES[0];
  const services = SALON_SERVICES.filter(
    (s) => s.category === activeCategory
  );

  return (
    <section id="services" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-magenta">
              Ladies-Only Salon Menu
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold text-ink sm:text-5xl">
              Crafted Beauty Rituals, Hair &amp; Bridal Care
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            Select a category to explore treatments, add multiple services to
            your visit list, or book directly via WhatsApp.
          </p>
        </div>

        {/* Category Pills */}
        <div
          role="tablist"
          aria-label="Salon Service Categories"
          className="mt-8 flex flex-wrap gap-2.5"
        >
          {SERVICE_CATEGORIES.map((cat) => {
            const active = cat.id === activeCategory;
            const count = SALON_SERVICES.filter(
              (s) => s.category === cat.id
            ).length;
            return (
              <button
                key={cat.id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition cursor-pointer ${
                  active
                    ? "bg-magenta text-white shadow-md shadow-magenta/20"
                    : "border border-blush-deep bg-white text-ink/80 hover:border-magenta/40 hover:text-magenta"
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] ${
                    active
                      ? "bg-white/20 text-white"
                      : "bg-blush text-magenta"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Category Feature Banner + Service Grid */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="sticky top-28 overflow-hidden rounded-3xl border border-gold/25 bg-obsidian text-white shadow-xl">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={currentCategory.image}
                  alt={currentCategory.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent" />
              </div>
              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
                  {currentCategory.eyebrow}
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold">
                  {currentCategory.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                  {currentCategory.description}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    openBooking({
                      mode: activeCategory === "bridal" ? "bridal" : "salon",
                      item: currentCategory.label,
                    })
                  }
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-magenta px-5 py-3 text-sm font-semibold text-white transition hover:bg-rose-glow cursor-pointer"
                >
                  <CalendarHeart className="h-4 w-4" />
                  Book {currentCategory.label}
                </button>
              </div>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
            {services.map((service) => {
              const isQueued = selectedItems.includes(service.name);
              return (
                <article
                  key={service.id}
                  className={`flex flex-col justify-between rounded-3xl border bg-white p-6 shadow-sm transition hover:shadow-md ${
                    isQueued
                      ? "border-magenta/50 ring-2 ring-magenta/10"
                      : "border-blush-deep hover:border-gold/50"
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-2xl font-semibold text-ink">
                        {service.name}
                      </h3>
                      {service.popular && (
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-blush px-2.5 py-1 text-[11px] font-semibold text-magenta">
                          <Sparkles className="h-3 w-3" />
                          Favorite
                        </span>
                      )}
                    </div>

                    <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-muted">
                      <Clock className="h-3.5 w-3.5 text-gold" />
                      Typical session: {service.duration}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {service.summary}
                    </p>

                    <ul className="mt-4 space-y-1.5 border-t border-blush pt-4">
                      {service.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-xs font-medium text-ink/85"
                        >
                          <Check className="h-3.5 w-3.5 shrink-0 text-magenta" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        openBooking({
                          mode:
                            service.category === "bridal" ? "bridal" : "salon",
                          item: service.name,
                        })
                      }
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-magenta/30 bg-blush/60 px-4 py-2.5 text-sm font-semibold text-magenta transition hover:bg-magenta hover:text-white cursor-pointer"
                    >
                      Enquire &amp; Book Slot
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleQueuedItem(service.name)}
                      aria-label={
                        isQueued
                          ? `Remove ${service.name} from visit`
                          : `Add ${service.name} to visit`
                      }
                      title={
                        isQueued ? "Added to visit list" : "Add to visit list"
                      }
                      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition cursor-pointer ${
                        isQueued
                          ? "border-magenta bg-magenta text-white"
                          : "border-blush-deep bg-white text-ink/70 hover:border-magenta hover:text-magenta"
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
        </div>
      </div>
    </section>
  );
}
