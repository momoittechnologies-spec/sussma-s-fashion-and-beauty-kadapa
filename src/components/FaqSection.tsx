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
      className="border-t border-blush-deep bg-ivory py-16 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-magenta">
              <HelpCircle className="h-3.5 w-3.5" />
              Quick Answers · Kadapa Local Guide
            </p>
            <h2
              id="faq-heading"
              className="mt-2 font-display text-4xl font-semibold text-ink sm:text-5xl"
            >
              Frequently Asked Questions
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              Clear answers about appointments, our ladies-only Vishwanathapuram
              &amp; Utukuru studio policy, bridal prep timelines, and academy
              batches.
            </p>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter FAQs by category"
          className="mt-8 flex flex-wrap gap-2"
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

        {/* Semantic Q&A Accordion List */}
        <dl className="mt-8 space-y-3">
          {visibleItems.map((item) => {
            const isOpen = openId === item.id;
            const triggerId = `faq-trigger-${item.id}`;
            const panelId = `faq-panel-${item.id}`;

            return (
              <div
                key={item.id}
                itemScope
                itemType="https://schema.org/Question"
                className={`overflow-hidden rounded-2xl border transition ${
                  isOpen
                    ? "border-gold/60 bg-white shadow-md shadow-magenta/5"
                    : "border-blush-deep bg-white/80 hover:border-magenta/30 hover:bg-white"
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
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                    >
                      <span className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
                        <span className="inline-flex w-fit shrink-0 rounded-full border border-blush-deep bg-blush px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-magenta">
                          {item.category}
                        </span>
                        <span
                          itemProp="name"
                          className="font-display text-xl font-semibold text-ink sm:text-2xl"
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
                      ? "border-t border-blush px-5 pb-5 pt-4 text-sm leading-relaxed text-muted sm:px-6 sm:pb-6 sm:text-[15px] animate-fade-up"
                      : "hidden"
                  }
                >
                  <p itemProp="text">{item.answer}</p>
                </dd>
              </div>
            );
          })}
        </dl>

        {/* Helpful Internal Navigation Note */}
        <p className="mt-6 rounded-2xl border border-blush-deep bg-blush/50 px-5 py-3.5 text-xs leading-relaxed text-muted sm:text-sm">
          Looking for full treatment menus, wedding prep checklists, or career
          syllabi? Explore our{" "}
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
            Bridal Studio
          </Link>
          , or{" "}
          <Link
            href="/academy"
            className="font-semibold text-magenta underline decoration-magenta/35 underline-offset-4 transition hover:text-magenta-dark"
          >
            Beauty &amp; Fashion Academy
          </Link>
          .
        </p>

        {/* Bottom WhatsApp CTA */}
        <div className="mt-8 flex flex-col items-start justify-between gap-5 rounded-3xl border border-gold/30 bg-obsidian p-6 text-white shadow-xl sm:flex-row sm:items-center sm:p-8">
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
              Personal Studio Guidance
            </p>
            <h3 className="font-display text-2xl font-semibold sm:text-3xl">
              Still have a question? Chat on WhatsApp
            </h3>
            <p className="text-sm text-white/75">
              Message our ladies-only desk for slot availability, bridal date
              checks, or academy batch timings.
            </p>
          </div>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-magenta px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-magenta/25 transition hover:bg-rose-glow"
          >
            <MessageCircle className="h-4 w-4" />
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
