import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  CalendarHeart,
  Camera,
  CheckCircle2,
  ChevronRight,
  Gem,
  Shirt,
  Sparkles,
} from "lucide-react";
import { BUSINESS } from "@/data/business";
import { BRIDAL_JOURNEY, SALON_SERVICES } from "@/data/services";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { InquiryButton } from "@/components/InquiryButton";
import { FaqSection } from "@/components/FaqSection";
import { BrandDivider } from "@/components/BrandDivider";
import { Reveal } from "@/components/Reveal";

const BRIDAL_TITLE = "Bridal Makeup & Pre-Wedding Care in Kadapa";
const BRIDAL_DESCRIPTION = `Wedding Day, Haldi, Engagement & Reception bridal makeup with saree draping, temple jewellery setting & 30-day pre-wedding prep at ${BUSINESS.name}, Kadapa.`;

export const metadata: Metadata = {
  title: BRIDAL_TITLE,
  description: BRIDAL_DESCRIPTION,
  alternates: {
    canonical: "/bridal",
  },
  openGraph: {
    url: "/bridal",
    title: `${BRIDAL_TITLE} | ${BUSINESS.name}`,
    description: BRIDAL_DESCRIPTION,
    images: ["/images/bridal-muhurtham.jpg"],
  },
};

const BRIDAL_SNAPSHOT = [
  {
    term: "Wedding Day",
    detail: "Sweat-proof makeup, Kanjivaram saree & flower hair",
  },
  {
    term: "Haldi & Pellikooturu",
    detail: "Light morning glow & fresh floral hair styling",
  },
  {
    term: "Engagement",
    detail: "Soft party glam & neat saree or lehenga drape",
  },
  {
    term: "Reception",
    detail: "Evening camera-ready glow & styled hair",
  },
  {
    term: "Saree & Flowers",
    detail: "Crisp pleats, jewellery pinning & fresh jadai",
  },
  {
    term: "In-Studio Only",
    detail: "Private ladies-only bridal rooms in Vishwanathapuram",
  },
];

const PRE_WEDDING_PREP = [
  {
    window: "3–4 Weeks Before",
    title: "Hair & Skin Check",
    subtitle: "Gentle Start",
    tasks: [
      "Friendly skin & makeup look chat",
      "Deep-repair hair spa for soft shine",
      "Light split-end trim for neat braids",
      "Gentle de-tan or clean-up facial",
    ],
  },
  {
    window: "2 Weeks Before",
    title: "Glow & Body Spa",
    subtitle: "Fresh Radiance",
    tasks: [
      "Brightening facial suited to your skin",
      "Relaxing body scrub & spa polish",
      "Eyebrow shaping so brows settle neatly",
      "Blouse fit & saree drape check",
    ],
  },
  {
    window: "3–5 Days Before",
    title: "Waxing & Nails",
    subtitle: "Smooth Finish",
    tasks: [
      "Gentle waxing for smooth skin",
      "Manicure & pedicure for hands and feet",
      "Hydrating glow mask & soft hair care",
      "Quick eyebrow & upper-lip tidy-up",
    ],
  },
  {
    window: "1–2 Days Before",
    title: "Bridal Mehndi",
    subtitle: "Calm Countdown",
    tasks: [
      "100% natural mehndi for a dark stain",
      "Confirm wedding morning studio timing",
      "Check saree, jewellery & flower timings",
      "Rest well for fresh wedding morning skin",
    ],
  },
];

const WHAT_TO_BRING = [
  {
    icon: Sparkles,
    title: "Your Silk Saree",
    detail:
      "Bring your wedding or reception saree, petticoat, and safety pins so we can set crisp pleats.",
  },
  {
    icon: Shirt,
    title: "Blouse & Dupatta",
    detail:
      "Pack your stitched blouse (check hooks first) and any veil or dupatta for clean shoulder pinning.",
  },
  {
    icon: Gem,
    title: "Jewellery & Pins",
    detail:
      "Bring necklaces, jhumkas, papidi billa, vaddanam, and hair ornaments so everything sits in place.",
  },
  {
    icon: Camera,
    title: "Saved Look Photos",
    detail:
      "Carry any hair extensions you want to use, plus 2–3 saved makeup or hairstyle photos you like.",
  },
];

export default function BridalPage() {
  const bridalServices = SALON_SERVICES.filter((s) => s.category === "bridal");

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Bridal Studio", path: "/bridal" },
        ]}
      />
      <section className="bg-obsidian py-12 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex items-center gap-2 text-xs font-medium text-white/65"
          >
            <Link href="/" className="transition hover:text-gold-light">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-gold/70" />
            <span className="text-gold-light">Bridal</span>
          </nav>

          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="space-y-4 sm:space-y-5 lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-gold-light">
                <Sparkles className="h-4 w-4" />
                Bridal Studio · Vishwanathapuram, Kadapa
              </span>
              <h1 className="font-display text-4xl font-semibold leading-tight sm:text-6xl">
                Wedding &amp; Bridal Makeup That Feels Calm &amp; Effortless
              </h1>
              <p className="text-sm leading-relaxed text-white/80 sm:text-lg">
                Trusted across Kadapa for friendly staff, smooth timing, and
                natural-looking bridal glam. We help you feel relaxed and look
                radiant for your Wedding Day, Haldi, Engagement, and Reception.
              </p>
              <div className="pt-1">
                <InquiryButton
                  mode="bridal"
                  item="Wedding Day Bridal Makeup"
                  className="inline-flex items-center gap-2 rounded-full bg-magenta px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-magenta/25 transition hover:bg-rose-glow"
                >
                  <Sparkles className="h-4 w-4" />
                  Book Bridal Consultation
                </InquiryButton>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-gold/40 shadow-2xl sm:aspect-[3/4]">
                <Image
                  src="/images/bridal-muhurtham.jpg"
                  alt="South Indian Bridal Look at Sussma's Fashion & Beauty"
                  fill
                  priority
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* 2-Column Mobile Bento Bridal Snapshot */}
          <div className="mt-8 border-t border-white/10 pt-6 sm:mt-10 sm:pt-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-light">
              What We Offer for Brides
            </p>
            <dl className="mt-4 grid grid-cols-2 gap-3 sm:gap-3.5 lg:grid-cols-3">
              {BRIDAL_SNAPSHOT.map((item) => (
                <div
                  key={item.term}
                  className="min-w-0 rounded-2xl border border-white/10 bg-white/5 p-3.5 sm:p-4"
                >
                  <dt className="text-xs font-semibold text-gold-light">
                    {item.term}
                  </dt>
                  <dd className="mt-1 text-[11px] leading-relaxed text-white/80 sm:text-xs">
                    {item.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Bridal Services Bento Cards */}
      <section className="py-14 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-magenta">
              Bridal Services
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-5xl">
              Made for Every Wedding Event
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-6 lg:grid-cols-3">
            {bridalServices.map((service, idx) => (
              <Reveal
                key={service.id}
                delayMs={idx * 80}
                className={idx === 0 ? "col-span-2 lg:col-span-1" : "col-span-1"}
              >
                <article className="flex h-full min-w-0 flex-col justify-between rounded-3xl border border-blush-deep bg-white p-4 shadow-sm sm:p-7">
                  <div>
                    <h3 className="font-display text-xl font-semibold leading-snug text-ink sm:text-3xl">
                      {service.name}
                    </h3>
                    <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-magenta sm:mt-1.5 sm:text-xs">
                      Time: {service.duration}
                    </p>
                    <p className="mt-2.5 text-xs leading-relaxed text-muted sm:mt-3 sm:text-sm">
                      {service.summary}
                    </p>
                    <ul className="mt-4 space-y-1.5 border-t border-blush pt-3 sm:mt-5 sm:space-y-2 sm:pt-4">
                      {service.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-1.5 text-[11px] font-medium text-ink/85 sm:items-center sm:gap-2 sm:text-xs"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold sm:mt-0 sm:h-4 sm:w-4" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <InquiryButton
                    mode="bridal"
                    item={service.name}
                    className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-obsidian px-4 py-2.5 text-xs font-semibold text-gold-light transition hover:bg-magenta hover:text-white sm:mt-6 sm:px-5 sm:py-3 sm:text-sm"
                  >
                    Ask on WhatsApp
                  </InquiryButton>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <BrandDivider theme="light" />

      {/* 2x2 Mobile Bento: 30-Day Pre-Wedding Prep */}
      <section className="bg-ivory py-14 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-magenta">
                Easy Wedding Countdown
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-5xl">
                30-Day Pre-Wedding Prep
              </h2>
            </div>
            <InquiryButton
              mode="bridal"
              item="30-Day Pre-Wedding Prep Plan"
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-magenta/35 bg-white px-5 py-2.5 text-xs font-semibold text-magenta shadow-sm transition hover:bg-magenta hover:text-white sm:text-sm"
            >
              <CalendarHeart className="h-4 w-4" />
              Plan Your Bridal Dates
            </InquiryButton>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-5 lg:grid-cols-4">
            {PRE_WEDDING_PREP.map((phase, idx) => (
              <Reveal key={phase.window} delayMs={idx * 75}>
                <article className="flex h-full min-w-0 flex-col rounded-3xl border border-gold/25 bg-white p-4 shadow-sm sm:p-6">
                  <span className="inline-flex w-fit items-center rounded-full bg-blush px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-magenta sm:px-3 sm:text-[11px]">
                    {phase.window}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-ink sm:mt-4 sm:text-2xl">
                    {phase.title}
                  </h3>
                  <p className="mt-0.5 text-[11px] font-medium text-gold sm:mt-1 sm:text-xs">
                    {phase.subtitle}
                  </p>
                  <ul className="mt-3 space-y-1.5 border-t border-blush pt-3 sm:mt-4 sm:space-y-2.5 sm:pt-4">
                    {phase.tasks.map((task) => (
                      <li
                        key={task}
                        className="flex items-start gap-1.5 text-[11px] leading-relaxed text-ink/85 sm:gap-2 sm:text-xs"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-magenta" />
                        <span>{task}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 2x2 Mobile Bento: Bridal Checklist (What to Bring) */}
      <section className="border-t border-blush-deep bg-white py-14 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
            <div className="space-y-4 lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-magenta">
                Bridal Checklist
              </p>
              <h2 className="font-display text-3xl font-semibold text-ink sm:text-5xl">
                What to Bring
              </h2>
              <p className="text-sm leading-relaxed text-muted">
                Bringing your saree, blouse, and jewellery together helps our
                team pin pleats, set temple jewellery, and place flowers cleanly
                with zero last-minute hurry.
              </p>
              <div className="rounded-2xl border border-gold/35 bg-blush/60 p-4 text-xs leading-relaxed text-ink/85">
                <strong className="font-semibold text-magenta">
                  Quick Tip:
                </strong>{" "}
                Wear a front-button or wide-neck top when you come in so your
                hair and makeup stay neat when changing into your bridal saree.
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:col-span-7">
              {WHAT_TO_BRING.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <Reveal key={item.title} delayMs={idx * 75}>
                    <div className="flex h-full min-w-0 flex-col rounded-3xl border border-blush-deep bg-ivory p-4 shadow-sm sm:p-6">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-blush text-magenta">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-ink sm:mt-4 sm:text-2xl">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-[11px] leading-relaxed text-muted sm:mt-2 sm:text-xs">
                        {item.detail}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3 Easy Steps Bento */}
      <section className="border-t border-blush-deep bg-blush py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
            How Your Wedding Day Goes
          </h2>
          <div className="mt-7 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-6 md:grid-cols-3">
            {BRIDAL_JOURNEY.map((step, idx) => (
              <Reveal
                key={step.phase}
                delayMs={idx * 75}
                className={idx === 2 ? "col-span-2 md:col-span-1" : "col-span-1"}
              >
                <div className="h-full min-w-0 rounded-3xl border border-gold/25 bg-white p-4 sm:p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-magenta sm:text-xs">
                    {step.phase}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-semibold text-ink sm:mt-2 sm:text-2xl">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted sm:mt-2 sm:text-sm">
                    {step.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <BrandDivider theme="light" />

      <Reveal>
        <FaqSection categoryFilter="Bridal" />
      </Reveal>
    </>
  );
}
