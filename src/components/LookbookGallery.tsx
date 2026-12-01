"use client";

import Image from "next/image";
import { useState } from "react";
import { ExternalLink } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { LOOKBOOK_ITEMS } from "@/data/reviews";
import { InstagramIcon } from "./InstagramIcon";

const FILTERS = ["All", "Bridal", "Hair", "Academy"] as const;

export function LookbookGallery() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");

  const items =
    filter === "All"
      ? LOOKBOOK_ITEMS
      : LOOKBOOK_ITEMS.filter((item) => item.category === filter);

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
                  ? "bg-obsidian text-gold-light"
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
              className="group overflow-hidden rounded-3xl border border-blush-deep bg-white shadow-sm"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-obsidian">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3.5 top-3.5 rounded-full bg-black/70 px-3 py-1 text-[11px] font-semibold text-gold-light backdrop-blur-sm">
                  {item.category}
                </span>
              </div>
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
    </section>
  );
}
