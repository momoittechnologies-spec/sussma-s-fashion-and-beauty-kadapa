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

const ALL_TREATMENTS_META = {
  id: "all" as const,
  label: "All Treatments",
  eyebrow: "Complete Ladies-Only Menu",
  title: "Every Hair, Skin, Spa, Nail, Mehndi & Bridal Ritual",
  description:
    "Explore our full Viswanathapuram studio menu in one place—compare rituals, queue multiple treatments for a single visit, or book directly via WhatsApp.",
  image: "/images/hero-beauty.jpg",
};

const CATEGORY_LABEL_MAP: Record<ServiceCategoryId, string> = {
  hair: "Hair Studio",
  "skin-spa": "Skin & Body Spa",
  "nails-mehndi": "Nails & Mehndi",
  bridal: "Bridal Makeovers",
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
      ? ALL_TREATMENTS_META
      : (SERVICE_CATEGORIES.find((c) => c.id === activeCategory) ??
        SERVICE_CATEGORIES[0]);

  const matchesQuery = useCallback(
    (service: (typeof SALON_SERVICES)[number]) => {
      if (!normalizedQuery) return true;
      const categoryLabel = CATEGORY_LABEL_MAP[service.category].toLowerCase();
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
            Browse by category or search any treatment below, add multiple
            services to your visit list, or enquire directly via WhatsApp.
          </p>
        </div>

        {/* Category Pills + Live Search Bar */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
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
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition cursor-pointer ${
                activeCategory === "all"
                  ? "bg-magenta text-white shadow-md shadow-magenta/20"
                  : "border border-blush-deep bg-white text-ink/80 hover:border-magenta/40 hover:text-magenta"
              }`}
            >
              <span>{ALL_TREATMENTS_META.label}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] ${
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
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition cursor-pointer ${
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

          {/* Search Input */}
          <div className="relative w-full lg:w-80 shrink-0">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-magenta/70"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search haircuts, facial, mehndi, spa..."
              aria-label="Search salon treatments"
              className="w-full rounded-full border border-blush-deep bg-white py-2.5 pl-11 pr-10 text-sm text-ink placeholder:text-muted/70 shadow-sm transition focus:border-magenta focus:outline-none focus:ring-2 focus:ring-magenta/15"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear treatment search"
                className="absolute right-3 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-blush text-magenta transition hover:bg-magenta hover:text-white cursor-pointer"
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
              {services.length === 1 ? "treatment" : "treatments"}
              {activeCategory !== "all"
                ? ` in ${CATEGORY_LABEL_MAP[activeCategory]}`
                : " across all studio categories"}
              {normalizedQuery ? ` matching "${searchQuery.trim()}"` : ""}.
            </p>
            {(normalizedQuery || activeCategory !== defaultCategory) && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 font-semibold text-magenta hover:underline cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
                Reset filters
              </button>
            )}
          </div>
        )}

        {/* Category Feature Banner + Service Grid */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="sticky top-28 overflow-hidden rounded-3xl border border-gold/25 bg-obsidian text-white shadow-xl">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={currentBanner.image}
                  alt={currentBanner.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent" />
              </div>
              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
                  {currentBanner.eyebrow}
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold">
                  {currentBanner.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                  {currentBanner.description}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    openBooking({
                      mode: activeCategory === "bridal" ? "bridal" : "salon",
                      item:
                        activeCategory === "all"
                          ? "Salon Consultation & Multi-Service Visit"
                          : currentBanner.label,
                    })
                  }
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-magenta px-5 py-3 text-sm font-semibold text-white transition hover:bg-rose-glow cursor-pointer"
                >
                  <CalendarHeart className="h-4 w-4" />
                  {activeCategory === "all"
                    ? "Book Salon Consultation"
                    : `Book ${currentBanner.label}`}
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            {services.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-gold/40 bg-white px-6 py-16 text-center shadow-sm">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-blush text-magenta">
                  <Search className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-3xl font-semibold text-ink">
                  No Matching Treatments Found
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
                  We couldn&apos;t find any treatments matching{" "}
                  <span className="font-semibold text-ink">
                    &ldquo;{searchQuery.trim()}&rdquo;
                  </span>
                  {activeCategory !== "all"
                    ? ` inside ${CATEGORY_LABEL_MAP[activeCategory]}`
                    : ""}
                  . Try another keyword or reset your filters to explore the
                  full studio menu.
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex items-center gap-2 rounded-full bg-magenta px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-magenta/20 transition hover:bg-rose-glow cursor-pointer"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Reset filters
                  </button>
                  {activeCategory !== "all" && allCategorySearchCount > 0 && (
                    <button
                      type="button"
                      onClick={() => setActiveCategory("all")}
                      className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-blush/50 px-5 py-2.5 text-sm font-semibold text-ink transition hover:border-magenta hover:text-magenta cursor-pointer"
                    >
                      Search in All Treatments ({allCategorySearchCount})
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2">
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
                          <div>
                            {activeCategory === "all" && (
                              <span className="mb-1.5 inline-block text-[10px] font-semibold uppercase tracking-[0.18em] text-magenta/80">
                                {CATEGORY_LABEL_MAP[service.category]}
                              </span>
                            )}
                            <h3 className="font-display text-2xl font-semibold text-ink">
                              {service.name}
                            </h3>
                          </div>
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
                                service.category === "bridal"
                                  ? "bridal"
                                  : "salon",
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
                            isQueued
                              ? "Added to visit list"
                              : "Add to visit list"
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
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
