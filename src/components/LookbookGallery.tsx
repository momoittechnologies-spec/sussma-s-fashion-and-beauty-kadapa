"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { CalendarHeart, Expand, ExternalLink, X } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { LOOKBOOK_ITEMS, LookbookItem } from "@/data/reviews";
import { InstagramIcon } from "./InstagramIcon";
import { useBooking } from "./BookingContext";

const FILTERS = ["All", "Bridal", "Hair", "Academy"] as const;

export function LookbookGallery() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [activeLook, setActiveLook] = useState<LookbookItem | null>(null);
  const { openBooking } = useBooking();

  const items =
    filter === "All"
      ? LOOKBOOK_ITEMS
      : LOOKBOOK_ITEMS.filter((item) => item.category === filter);

  useEffect(() => {
    if (!activeLook) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveLook(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeLook]);

  return (
    <section id="gallery" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-magenta">
              Lookbook &amp; Instagram
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold text-ink sm:text-5xl">
              Signature Looks &amp; Studio Craft
            </h2>
          </div>

          <a
            href={BUSINESS.links.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-full border border-magenta/30 bg-blush px-5 py-2.5 text-sm font-semibold text-magenta transition hover:bg-magenta hover:text-white"
          >
            <InstagramIcon className="h-4 w-4" />
            Follow {BUSINESS.links.instagramHandle}
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="mt-7 flex flex-wrap gap-2">
          {FILTERS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                filter === tab
                  ? "bg-obsidian text-gold-light shadow-sm"
                  : "border border-blush-deep bg-white text-muted hover:text-ink"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <figure
              key={item.id}
              className="group overflow-hidden rounded-3xl border border-blush-deep bg-white shadow-sm transition hover:border-gold/50 hover:shadow-xl"
            >
              <button
                type="button"
                onClick={() => setActiveLook(item)}
                className="relative block aspect-[3/4] w-full overflow-hidden bg-obsidian text-left cursor-pointer"
                aria-label={`Preview ${item.title}`}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3.5 top-3.5 rounded-full bg-black/70 px-3 py-1 text-[11px] font-semibold text-gold-light backdrop-blur-sm">
                  {item.category}
                </span>
                <span className="absolute bottom-3.5 right-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-obsidian/80 text-gold-light opacity-0 backdrop-blur-sm transition group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </span>
              </button>
              <figcaption className="p-4">
                <h3 className="font-display text-xl font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  {item.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Featured Reels Strip */}
        <div className="mt-10 grid gap-4 rounded-3xl border border-gold/25 bg-obsidian p-6 text-white sm:grid-cols-2 sm:p-8">
          {BUSINESS.links.reels.map((reel) => (
            <a
              key={reel.id}
              href={reel.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-gold/50 hover:bg-white/10"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-magenta text-white">
                  <InstagramIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-wider text-gold-light">
                    Watch on Instagram
                  </p>
                  <p className="font-semibold text-white">{reel.title}</p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 shrink-0 text-gold-light" />
            </a>
          ))}
        </div>
      </div>

      {/* Lookbook Lightbox Modal */}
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
          <div className="relative grid max-w-3xl w-full overflow-hidden rounded-3xl border border-gold/40 bg-obsidian text-white shadow-2xl md:grid-cols-12 animate-fade-up">
            <button
              type="button"
              onClick={() => setActiveLook(null)}
              aria-label="Close look preview"
              className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/60 text-white hover:border-gold cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative aspect-[3/4] w-full bg-black md:col-span-6">
              <Image
                src={activeLook.image}
                alt={activeLook.title}
                fill
                className="object-cover"
              />
            </div>

            <div className="flex flex-col justify-between space-y-6 p-6 sm:p-8 md:col-span-6">
              <div className="space-y-3">
                <span className="inline-block rounded-full border border-gold/40 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-gold-light">
                  {activeLook.category}
                </span>
                <h3 className="font-display text-3xl font-semibold">
                  {activeLook.title}
                </h3>
                <p className="text-sm leading-relaxed text-white/75">
                  {activeLook.caption}
                </p>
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
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-magenta px-5 py-3 text-sm font-semibold text-white transition hover:bg-rose-glow cursor-pointer"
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
