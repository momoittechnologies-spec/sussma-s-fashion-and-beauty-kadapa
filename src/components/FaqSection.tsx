"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown, HelpCircle, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/business";
import { FaqCategory, FAQ_ITEMS } from "@/data/faq";

type FilterOption = "All" | FaqCategory;

const FILTER_OPTIONS: FilterOption[] = [
  "All",
  "Salon",
  "Bridal",
  "Academy",
  "Booking",
];

export function FaqSection({
  categoryFilter = "All",
}: {
  categoryFilter?: FilterOption;
}) {
  const [activeCategory, setActiveCategory] =
    useState<FilterOption>(categoryFilter);

  const visibleItems =
    activeCategory === "All"
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === activeCategory);

  const [openId, setOpenId] = useState<string | null>(
    visibleItems[0]?.id ?? null
  );

  const handleCategoryChange = (category: FilterOption) => {
    setActiveCategory(category);
    const nextList =
      category === "All"
        ? FAQ_ITEMS
        : FAQ_ITEMS.filter((item) => item.category === category);
    setOpenId(nextList[0]?.id ?? null);
  };

  const whatsappHref = buildWhatsAppUrl(
    `Hi Sussma's Fashion & Beauty, I have a question${
      activeCategory !== "All" ? ` about ${activeCategory}` : ""
    }.`
  );

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-t border-blush-deep bg-ivory py-14 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-magenta">
              <HelpCircle className="h-3.5 w-3.5" />
              Helpful Answers · Kadapa
            </p>
            <h2
              id="faq-heading"
              className="mt-2 font-display text-3xl font-semibold text-ink sm:text-5xl"
            >
              Common Questions
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              Quick answers about walk-ins, our ladies-only parlour in
              Vishwanathapuram &amp; Utukuru, bridal prep, and beauty classes.
            </p>
          </div>
        </div>

        {/* Simple Category Tabs */}
        <div
          role="tablist"
          aria-label="Filter questions by topic"
          className="mt-6 flex flex-wrap gap-2 sm:mt-8"
        >
          {FILTER_OPTIONS.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleCategoryChange(category)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition ${
                  isActive
                    ? "bg-obsidian text-gold-light shadow-sm"
                    : "border border-blush-deep bg-white text-muted hover:border-magenta/40 hover:text-ink"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Semantic Q&A Accordion List with Schema.org Microdata */}
        <dl className="mt-6 space-y-3 sm:mt-8">
          {visibleItems.map((item) => {
            const isOpen = openId === item.id;
            const triggerId = `faq-trigger-${item.id}`;
            const panelId = `faq-panel-${item.id}`;

            return (
              <div
                key={item.id}
                itemScope
                itemType="https://schema.org/Question"
                className={`overflow-hidden rounded-3xl border transition ${
                  isOpen
                    ? "border-gold/60 bg-white shadow-md shadow-magenta/5"
                    : "border-blush-deep bg-white/85 hover:border-magenta/30 hover:bg-white"
                }`}
              >
                <dt>
                  <h3>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-4 text-left sm:gap-4 sm:px-6 sm:py-5"
                    >
                      <span className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
                        <span className="inline-flex w-fit shrink-0 rounded-full border border-blush-deep bg-blush px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-magenta">
                          {item.category}
                        </span>
                        <span
                          itemProp="name"
                          className="font-display text-lg font-semibold leading-snug text-ink sm:text-2xl"
                        >
                          {item.question}
                        </span>
                      </span>
                      <span
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition ${
                          isOpen
                            ? "border-magenta/30 bg-blush text-magenta"
                            : "border-blush-deep bg-ivory text-muted"
                        }`}
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-300 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </span>
                    </button>
                  </h3>
                </dt>

                <dd
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  hidden={!isOpen}
                  itemProp="acceptedAnswer"
                  itemScope
                  itemType="https://schema.org/Answer"
                  className={
                    isOpen
                      ? "border-t border-blush px-4 pb-4 pt-3.5 text-sm leading-relaxed text-muted sm:px-6 sm:pb-6 sm:pt-4 sm:text-[15px] animate-fade-up"
                      : "hidden"
                  }
                >
                  <p itemProp="text">{item.answer}</p>
                </dd>
              </div>
            );
          })}
        </dl>

        {/* Quick Page Links */}
        <p className="mt-6 rounded-2xl border border-blush-deep bg-blush/50 px-4 py-3.5 text-xs leading-relaxed text-muted sm:px-5 sm:text-sm">
          Want to see more? Check out our{" "}
          <Link
            href="/services"
            className="font-semibold text-magenta underline decoration-magenta/35 underline-offset-4 transition hover:text-magenta-dark"
          >
            Salon Services
          </Link>
          ,{" "}
          <Link
            href="/bridal"
            className="font-semibold text-magenta underline decoration-magenta/35 underline-offset-4 transition hover:text-magenta-dark"
          >
            Bridal Makeup
          </Link>
          , or{" "}
          <Link
            href="/academy"
            className="font-semibold text-magenta underline decoration-magenta/35 underline-offset-4 transition hover:text-magenta-dark"
          >
            Beauty Academy
          </Link>
          .
        </p>

        {/* Bottom WhatsApp Bento Banner */}
        <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-3xl border border-gold/30 bg-obsidian p-5 text-white shadow-xl sm:mt-8 sm:flex-row sm:items-center sm:p-8">
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-light">
              Quick Help
            </p>
            <h3 className="font-display text-2xl font-semibold sm:text-3xl">
              Still Have a Question? Message Us
            </h3>
            <p className="text-sm text-white/75">
              Ask our friendly team on WhatsApp about free slots, bridal dates,
              or next academy batch timings.
            </p>
          </div>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-magenta px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-magenta/25 transition hover:bg-rose-glow"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp Us
          </a>
        </div>
      </div>
    </section>
  );
}
