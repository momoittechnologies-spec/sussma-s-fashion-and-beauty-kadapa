"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import {
  CalendarHeart,
  ChevronLeft,
  ChevronRight,
  Expand,
  ExternalLink,
  X,
} from "lucide-react";
import { BUSINESS } from "@/data/business";
import { LOOKBOOK_ITEMS, LookbookItem } from "@/data/reviews";
import { InstagramIcon } from "./InstagramIcon";
import { useBooking } from "./BookingContext";

const FILTERS = ["All", "Bridal", "Hair", "Skin & Spa", "Academy"] as const;

export function LookbookGallery() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [activeLook, setActiveLook] = useState<LookbookItem | null>(null);
  const { openBooking } = useBooking();

  const items = useMemo(
    () =>
      filter === "All"
        ? LOOKBOOK_ITEMS
        : LOOKBOOK_ITEMS.filter((item) => item.category === filter),
    [filter]
  );

  const activeIndex = activeLook
    ? items.findIndex((item) => item.id === activeLook.id)
    : -1;

  const showPrev = () => {
    if (items.length === 0 || activeIndex < 0) return;
    const prevIndex = (activeIndex - 1 + items.length) % items.length;
    setActiveLook(items[prevIndex]);
  };

  const showNext = () => {
    if (items.length === 0 || activeIndex < 0) return;
    const nextIndex = (activeIndex + 1) % items.length;
    setActiveLook(items[nextIndex]);
  };

  useEffect(() => {
    if (!activeLook) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveLook(null);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        if (items.length > 0 && activeIndex >= 0) {
          setActiveLook(items[(activeIndex - 1 + items.length) % items.length]);
        }
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        if (items.length > 0 && activeIndex >= 0) {
          setActiveLook(items[(activeIndex + 1) % items.length]);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeLook, activeIndex, items]);

  return (
    <section id="gallery" className="py-14 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-magenta">
              Our Photo Gallery &amp; Instagram
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-5xl">
              Real Looks from Our Kadapa Studio
            </h2>
          </div>

          <a
            href={BUSINESS.links.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-full border border-magenta/30 bg-blush px-4 py-2 text-xs font-semibold text-magenta transition hover:bg-magenta hover:text-white sm:px-5 sm:py-2.5 sm:text-sm"
          >
            <InstagramIcon className="h-4 w-4" />
            Follow {BUSINESS.links.instagramHandle}
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Simple Filter Tabs */}
        <div
          role="tablist"
          aria-label="Gallery categories"
          className="mt-6 flex flex-wrap gap-2"
        >
          {FILTERS.map((tab) => {
            const isActive = filter === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setFilter(tab);
                  setActiveLook(null);
                }}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition ${
                  isActive
                    ? "bg-obsidian text-gold-light shadow-sm"
                    : "border border-blush-deep bg-white text-muted hover:border-magenta/40 hover:text-ink"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Asymmetrical Mobile Bento Photo Grid */}
        <div className="mt-7 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {items.map((item, idx) => {
            const isLead = idx === 0;
            return (
              <figure
                key={item.id}
                className={`group min-w-0 overflow-hidden rounded-3xl border border-blush-deep bg-white shadow-sm transition hover:border-gold/50 hover:shadow-xl ${
                  isLead ? "col-span-2 sm:col-span-1" : "col-span-1"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveLook(item)}
                  className={`relative block w-full cursor-pointer overflow-hidden bg-obsidian text-left ${
                    isLead
                      ? "aspect-[4/3] sm:aspect-[3/4]"
                      : "aspect-[3/4]"
                  }`}
                  aria-label={`View ${item.title}`}
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-2.5 top-2.5 rounded-full bg-black/70 px-2.5 py-1 text-[10px] font-semibold text-gold-light backdrop-blur-sm sm:left-3.5 sm:top-3.5 sm:px-3 sm:text-[11px]">
                    {item.category}
                  </span>
                  <span className="absolute bottom-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-obsidian/80 text-gold-light opacity-0 backdrop-blur-sm transition group-hover:opacity-100 sm:h-9 sm:w-9">
                    <Expand className="h-4 w-4" />
                  </span>
                </button>
                <figcaption className="p-3 sm:p-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-magenta">
                    {item.tag}
                  </p>
                  <h3 className="mt-1 font-display text-base font-semibold leading-snug text-ink sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-muted sm:line-clamp-none sm:text-xs">
                    {item.caption}
                  </p>
                </figcaption>
              </figure>
            );
          })}
        </div>

        {/* Instagram Reels Bento Strip */}
        <div className="mt-8 grid gap-3 rounded-3xl border border-gold/25 bg-obsidian p-4 text-white sm:grid-cols-2 sm:gap-4 sm:p-7">
          {BUSINESS.links.reels.map((reel) => (
            <a
              key={reel.id}
              href={reel.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 p-3.5 transition hover:border-gold/50 hover:bg-white/10 sm:p-4"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-magenta text-white sm:h-11 sm:w-11">
                  <InstagramIcon className="h-4 w-4 sm:h-5 sm:w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-wider text-gold-light">
                    Watch Reel on Instagram
                  </p>
                  <p className="truncate text-sm font-semibold text-white sm:text-base">
                    {reel.title}
                  </p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 shrink-0 text-gold-light" />
            </a>
          ))}
        </div>
      </div>

      {/* Photo Lightbox Modal */}
      {activeLook && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={activeLook.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveLook(null);
          }}
        >
          <div className="relative grid w-full max-w-3xl overflow-hidden rounded-3xl border border-gold/40 bg-obsidian text-white shadow-2xl md:grid-cols-12 animate-fade-up">
            <button
              type="button"
              onClick={() => setActiveLook(null)}
              aria-label="Close photo preview"
              className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/60 text-white transition hover:border-gold"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative aspect-[4/3] w-full bg-black md:col-span-6 md:aspect-[3/4]">
              <Image
                src={activeLook.image}
                alt={activeLook.title}
                fill
                className="object-cover"
              />
              {items.length > 1 && (
                <div className="absolute inset-x-3 bottom-3 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous photo"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/70 text-white backdrop-blur-sm transition hover:border-gold hover:text-gold-light"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <span className="rounded-full border border-white/15 bg-black/70 px-3 py-1 text-[11px] font-medium text-white/85 backdrop-blur-sm">
                    {activeIndex + 1} / {items.length}
                  </span>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next photo"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/70 text-white backdrop-blur-sm transition hover:border-gold hover:text-gold-light"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>

            <div className="flex flex-col justify-between space-y-5 p-6 sm:p-8 md:col-span-6">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-block rounded-full border border-gold/40 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-gold-light">
                    {activeLook.category}
                  </span>
                  <span className="text-[11px] font-medium text-white/65">
                    {activeLook.tag}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-semibold sm:text-3xl">
                  {activeLook.title}
                </h3>
                <p className="text-sm leading-relaxed text-white/75">
                  {activeLook.caption}
                </p>
                {items.length > 1 && (
                  <p className="text-[11px] text-white/55">
                    Tip: Use Left / Right arrow keys to browse photos, Esc to
                    close.
                  </p>
                )}
              </div>

              <div className="space-y-2.5 border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={() => {
                    const look = activeLook;
                    setActiveLook(null);
                    openBooking({
                      mode:
                        look.category === "Academy"
                          ? "academy"
                          : look.category === "Bridal"
                            ? "bridal"
                            : "salon",
                      item: look.title,
                    });
                  }}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-magenta px-5 py-3 text-sm font-semibold text-white transition hover:bg-rose-glow"
                >
                  <CalendarHeart className="h-4 w-4" />
                  Book This Look
                </button>
                <a
                  href={BUSINESS.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-gold/40 px-5 py-2.5 text-xs font-semibold text-gold-light hover:bg-white/5"
                >
                  <InstagramIcon className="h-3.5 w-3.5" />
                  See More on Instagram
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
