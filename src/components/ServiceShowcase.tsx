"use client";

import Image from "next/image";
import { useCallback, useMemo, useState } from "react";
import {
  CalendarHeart,
  Check,
  Clock,
  Plus,
  RotateCcw,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import {
  SALON_SERVICES,
  SERVICE_CATEGORIES,
  ServiceCategoryId,
} from "@/data/services";
import { useBooking } from "./BookingContext";

export type ShowcaseCategoryFilter = ServiceCategoryId | "all";

const ALL_SERVICES_META = {
  id: "all" as const,
  label: "All",
  eyebrow: "Full Parlour Menu",
  title: "All Hair, Skin, Nails & Bridal Services",
  description:
    "Browse every ladies-only service we offer in Vishwanathapuram, Kadapa. Tap + to add multiple services and book together.",
  image: "/images/hero-beauty.jpg",
};

const CATEGORY_SHORT_LABEL: Record<ServiceCategoryId, string> = {
  hair: "Hair",
  "skin-spa": "Skin & Spa",
  "nails-mehndi": "Nails & Mehndi",
  bridal: "Bridal",
};

export function ServiceShowcase({
  defaultCategory = "hair",
}: {
  defaultCategory?: ShowcaseCategoryFilter;
}) {
  const [activeCategory, setActiveCategory] =
    useState<ShowcaseCategoryFilter>(defaultCategory);
  const [searchQuery, setSearchQuery] = useState("");
  const { openBooking, selectedItems, toggleQueuedItem } = useBooking();

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const currentBanner =
    activeCategory === "all"
      ? ALL_SERVICES_META
      : (SERVICE_CATEGORIES.find((c) => c.id === activeCategory) ??
        SERVICE_CATEGORIES[0]);

  const matchesQuery = useCallback(
    (service: (typeof SALON_SERVICES)[number]) => {
      if (!normalizedQuery) return true;
      const categoryLabel = CATEGORY_SHORT_LABEL[service.category].toLowerCase();
      const haystack = [
        service.name,
        service.summary,
        service.duration,
        categoryLabel,
        ...service.highlights,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    },
    [normalizedQuery]
  );

  const services = useMemo(() => {
    return SALON_SERVICES.filter((service) => {
      const categoryOk =
        activeCategory === "all" || service.category === activeCategory;
      return categoryOk && matchesQuery(service);
    });
  }, [activeCategory, matchesQuery]);

  const allCategorySearchCount = useMemo(() => {
    if (!normalizedQuery) return SALON_SERVICES.length;
    return SALON_SERVICES.filter(matchesQuery).length;
  }, [matchesQuery, normalizedQuery]);

  const resetFilters = () => {
    setSearchQuery("");
    setActiveCategory("all");
  };

  return (
    <section id="services" className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-magenta">
              Salon Services
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-5xl">
              Hair, Skin, Nails &amp; Bridal Care
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            Pick a category or search below. Tap <strong>+</strong> to pick
            multiple services, then book in one tap on WhatsApp.
          </p>
        </div>

        {/* Category Pills + Search Bar */}
        <div className="mt-7 flex flex-col gap-3.5 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Salon Service Categories"
            className="flex flex-wrap gap-2"
          >
            <button
              role="tab"
              aria-selected={activeCategory === "all"}
              type="button"
              onClick={() => setActiveCategory("all")}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition sm:px-4 sm:py-2.5 sm:text-sm ${
                activeCategory === "all"
                  ? "bg-magenta text-white shadow-md shadow-magenta/20"
                  : "border border-blush-deep bg-white text-ink/80 hover:border-magenta/40 hover:text-magenta"
              }`}
            >
              <span>{ALL_SERVICES_META.label}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                  activeCategory === "all"
                    ? "bg-white/20 text-white"
                    : "bg-blush text-magenta"
                }`}
              >
                {SALON_SERVICES.length}
              </span>
            </button>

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
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition sm:px-4 sm:py-2.5 sm:text-sm ${
                    active
                      ? "bg-magenta text-white shadow-md shadow-magenta/20"
                      : "border border-blush-deep bg-white text-ink/80 hover:border-magenta/40 hover:text-magenta"
                  }`}
                >
                  <span>{CATEGORY_SHORT_LABEL[cat.id]}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] ${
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

          {/* Search Input */}
          <div className="relative w-full shrink-0 lg:w-80">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-magenta/70"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search haircut, facial, mehndi..."
              aria-label="Search salon services"
              className="w-full rounded-full border border-blush-deep bg-white py-2.5 pl-11 pr-10 text-sm text-ink shadow-sm transition placeholder:text-muted/70 focus:border-magenta focus:outline-none focus:ring-2 focus:ring-magenta/15"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear service search"
                className="absolute right-3 top-1/2 flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-blush text-magenta transition hover:bg-magenta hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Result Status Line */}
        {(normalizedQuery || activeCategory === "all") && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
            <p>
              Showing{" "}
              <strong className="font-semibold text-ink">
                {services.length}
              </strong>{" "}
              {services.length === 1 ? "service" : "services"}
              {activeCategory !== "all"
                ? ` in ${CATEGORY_SHORT_LABEL[activeCategory]}`
                : " across all categories"}
              {normalizedQuery ? ` matching "${searchQuery.trim()}"` : ""}.
            </p>
            {(normalizedQuery || activeCategory !== defaultCategory) && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex cursor-pointer items-center gap-1.5 font-semibold text-magenta hover:underline"
              >
                <RotateCcw className="h-3 w-3" />
                Reset filters
              </button>
            )}
          </div>
        )}

        {/* Featured Category Bento Banner */}
        <div className="mt-6 overflow-hidden rounded-3xl border border-gold/25 bg-obsidian text-white shadow-lg">
          <div className="grid items-center sm:grid-cols-12">
            <div className="relative aspect-[16/9] w-full overflow-hidden sm:col-span-4 sm:aspect-auto sm:h-full sm:min-h-[170px]">
              <Image
                src={currentBanner.image}
                alt={currentBanner.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/20 to-transparent sm:bg-gradient-to-r sm:from-transparent sm:to-obsidian/70" />
            </div>
            <div className="flex flex-col justify-between gap-4 p-5 sm:col-span-8 sm:flex-row sm:items-center sm:p-6">
              <div className="max-w-xl">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-light">
                  {currentBanner.eyebrow}
                </p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-white sm:text-3xl">
                  {currentBanner.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-white/75 sm:text-sm">
                  {currentBanner.description}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  openBooking({
                    mode: activeCategory === "bridal" ? "bridal" : "salon",
                    item:
                      activeCategory === "all"
                        ? "Salon Visit & Consultation"
                        : currentBanner.label,
                  })
                }
                className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-magenta px-5 py-2.5 text-xs font-semibold text-white shadow-md shadow-magenta/25 transition hover:bg-rose-glow sm:px-6 sm:py-3 sm:text-sm"
              >
                <CalendarHeart className="h-4 w-4" />
                {activeCategory === "all"
                  ? "Book Visit"
                  : `Book ${CATEGORY_SHORT_LABEL[activeCategory]}`}
              </button>
            </div>
          </div>
        </div>

        {/* 2-Column Mobile / 3-Column Desktop Bento Service Grid */}
        <div className="mt-5 sm:mt-7">
          {services.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-gold/40 bg-white px-6 py-14 text-center shadow-sm">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-blush text-magenta">
                <Search className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-display text-2xl font-semibold text-ink sm:text-3xl">
                No Matching Services Found
              </h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
                We couldn&apos;t find any services matching{" "}
                <span className="font-semibold text-ink">
                  &ldquo;{searchQuery.trim()}&rdquo;
                </span>
                {activeCategory !== "all"
                  ? ` in ${CATEGORY_SHORT_LABEL[activeCategory]}`
                  : ""}
                . Try another word or reset filters to see all services.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-magenta px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-magenta/20 transition hover:bg-rose-glow"
                >
                  <RotateCcw className="h-4 w-4" />
                  Reset filters
                </button>
                {activeCategory !== "all" && allCategorySearchCount > 0 && (
                  <button
                    type="button"
                    onClick={() => setActiveCategory("all")}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-gold/50 bg-blush/50 px-5 py-2.5 text-sm font-semibold text-ink transition hover:border-magenta hover:text-magenta"
                  >
                    Show All Matches ({allCategorySearchCount})
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
              {services.map((service) => {
                const isQueued = selectedItems.includes(service.name);
                return (
                  <article
                    key={service.id}
                    className={`flex flex-col justify-between rounded-3xl border bg-white p-3.5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:p-5 ${
                      isQueued
                        ? "border-magenta/55 ring-2 ring-magenta/10"
                        : "border-blush-deep hover:border-gold/50"
                    }`}
                  >
                    <div>
                      {/* Top Badge Row */}
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        {activeCategory === "all" ? (
                          <span className="inline-block rounded-full bg-blush px-2 py-0.5 text-[10px] font-semibold text-magenta">
                            {CATEGORY_SHORT_LABEL[service.category]}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[10px] font-medium text-muted sm:text-xs">
                            <Clock className="h-3 w-3 shrink-0 text-gold" />
                            {service.duration}
                          </span>
                        )}

                        {service.popular && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-blush px-2 py-0.5 text-[10px] font-semibold text-magenta">
                            <Sparkles className="h-2.5 w-2.5" />
                            Popular
                          </span>
                        )}
                      </div>

                      <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-ink sm:text-2xl">
                        {service.name}
                      </h3>

                      {activeCategory === "all" && (
                        <p className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-muted">
                          <Clock className="h-3 w-3 shrink-0 text-gold" />
                          {service.duration}
                        </p>
                      )}

                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted sm:text-sm">
                        {service.summary}
                      </p>

                      <ul className="mt-3 space-y-1 border-t border-blush pt-2.5">
                        {service.highlights.slice(0, 2).map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-1.5 text-[11px] font-medium leading-snug text-ink/85 sm:text-xs"
                          >
                            <Check className="mt-0.5 h-3 w-3 shrink-0 text-magenta" />
                            <span className="line-clamp-1">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-4 flex items-center gap-1.5 sm:gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          openBooking({
                            mode:
                              service.category === "bridal"
                                ? "bridal"
                                : "salon",
                            item: service.name,
                          })
                        }
                        className="inline-flex flex-1 cursor-pointer items-center justify-center rounded-full border border-magenta/30 bg-blush/60 px-3 py-2 text-xs font-semibold text-magenta transition hover:bg-magenta hover:text-white sm:px-4 sm:py-2.5 sm:text-sm"
                      >
                        Book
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
                          isQueued
                            ? "Added to visit list"
                            : "Add to visit list"
                        }
                        className={`inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border transition sm:h-10 sm:w-10 ${
                          isQueued
                            ? "border-magenta bg-magenta text-white"
                            : "border-blush-deep bg-white text-ink/70 hover:border-magenta hover:text-magenta"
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
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
