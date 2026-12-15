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

const BRIDAL_TITLE = "Bridal Makeovers & Pre-Bridal Studio in Kadapa";
const BRIDAL_DESCRIPTION = `South Indian Muhurtham, Haldi, Engagement & Reception bridal makeovers with saree draping, temple jewellery setting & pre-bridal care at ${BUSINESS.name}, Kadapa.`;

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
    term: "Muhurtham",
    detail: "Traditional Telugu bridal makeup, hair & temple styling",
  },
  {
    term: "Pellikooturu / Haldi",
    detail: "Fresh skin-first glow & floral ceremony looks",
  },
  {
    term: "Nischitartham",
    detail: "Soft-glam engagement finish & tailored saree drape",
  },
  {
    term: "Reception",
    detail: "Long-wear evening glamour & structured hair styling",
  },
  {
    term: "Saree & Jadai coordination",
    detail: "Crisp Kanjivaram pleating, jewellery & flower setting",
  },
  {
    term: "Kadapa studio-based",
    detail: "Private ladies-only bridal suites in Vishwanathapuram",
  },
];

const PRE_BRIDAL_ROADMAP = [
  {
    window: "Days 30 – 22 · Week 1",
    title: "Skin & Hair Foundation",
    subtitle: "Assessment & Deep Repair",
    tasks: [
      "Personal skin-type & bridal undertone consultation",
      "Deep-nourishing hair spa to restore shine & softness",
      "Gentle split-end dusting trim for clean braid & bun volume",
      "Targeted clean-up or starter de-tan ritual",
    ],
  },
  {
    window: "Days 14 – 10 · Week 2–3",
    title: "Radiance & Body Polish",
    subtitle: "Calm, Even-Toned Glow",
    tasks: [
      "Signature glow facial matched to your Muhurtham timing",
      "Full-body aromatic exfoliation & relaxation spa",
      "Eyebrow shaping consultation so brows grow evenly",
      "Blouse fitting & saree draping review check",
    ],
  },
  {
    window: "Days 5 – 3 · Final Week",
    title: "Grooming, Nails & Hydration",
    subtitle: "Smooth & Camera-Ready",
    tasks: [
      "Hygienic Rica or classic waxing for irritation-free skin",
      "Spa manicure & restorative pedicure for ring & bridal shots",
      "Hydrating glow mask & soothing hair conditioning",
      "Final brow & upper-lip tidy-up ahead of Haldi",
    ],
  },
  {
    window: "Days 2 – 1 · Eve of Wedding",
    title: "Bridal Mehndi & Studio Check",
    subtitle: "Peaceful Countdown",
    tasks: [
      "100% natural bridal mehndi for rich, dark Muhurtham stain",
      "Confirm early-morning studio call time & ceremony order",
      "Verify pre-pleated saree, temple jewellery & flower timings",
      "Restful evening routine for fresh morning skin",
    ],
  },
];

const TRIAL_CHECKLIST = [
  {
    icon: Sparkles,
    title: "Your Muhurtham / Reception Saree",
    detail:
      "Bring your silk saree, matching petticoat, and safety pins so we can coordinate crisp Kanjivaram pleating and drape proportions.",
  },
  {
    icon: Shirt,
    title: "Fitted Bridal Blouse & Veil / Dupatta",
    detail:
      "Carry your stitched blouse (with hooks and lining checked) along with any dupatta or lehenga veil for accurate neckline & shoulder pinning.",
  },
  {
    icon: Gem,
    title: "Temple Jewellery & Hair Ornaments",
    detail:
      "Include your necklace layers, jhumkas, papidi billa, vaddanam, and jadai ornaments so placement and hair parting align seamlessly.",
  },
  {
    icon: Camera,
    title: "Hair Extensions & Reference Photos",
    detail:
      "Bring any jadai or volume extensions you plan to wear, plus 2–3 saved makeup or hairstyle photos showing the finish you love.",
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
      <section className="bg-obsidian py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 text-xs font-medium text-white/65"
          >
            <Link href="/" className="transition hover:text-gold-light">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-gold/70" />
            <span className="text-gold-light">Bridal Studio</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/5 px-4 py-1.5 text-xs font-semibold text-gold-light">
                <Sparkles className="h-4 w-4" />
                Bridal Studio · Viswanathapuram, Kadapa
              </span>
              <h1 className="font-display text-4xl font-semibold leading-tight sm:text-6xl">
                Effortless, Camera-Ready Bridal Artistry for Every Ceremony
              </h1>
              <p className="text-base leading-relaxed text-white/80 sm:text-lg">
                Known across Kadapa for friendly staff, smooth coordination, and
                flawless bridal transformations, we ensure you step into your{" "}
                <em>Muhurtham</em>, <em>Haldi</em>, and <em>Reception</em>{" "}
                feeling calm, radiant, and completely yourself.
              </p>
              <div className="pt-2">
                <InquiryButton
                  mode="bridal"
                  item="Signature Telugu Muhurtham Bridal"
                  className="inline-flex items-center gap-2 rounded-full bg-magenta px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-magenta/25 transition hover:bg-rose-glow"
                >
                  <Sparkles className="h-4 w-4" />
                  Request Bridal Consultation
                </InquiryButton>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[3/4] overflow-hidden rounded-[2rem] border border-gold/40 shadow-2xl">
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

          {/* AEO Bridal Studio Snapshot */}
          <div className="mt-10 border-t border-white/10 pt-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-light">
              Bridal Studio Snapshot
            </p>
            <dl className="mt-4 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {BRIDAL_SNAPSHOT.map((item) => (
                <div
                  key={item.term}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4"
                >
                  <dt className="text-xs font-semibold text-gold-light">
                    {item.term}
                  </dt>
                  <dd className="mt-1 text-xs leading-relaxed text-white/80">
                    {item.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Bridal Services Grid */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-magenta">
              Bridal &amp; Pre-Bridal Offerings
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold text-ink sm:text-5xl">
              Tailored for Your Wedding Events
            </h2>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {bridalServices.map((service, idx) => (
              <Reveal key={service.id} delayMs={idx * 80}>
                <article className="flex h-full flex-col justify-between rounded-3xl border border-blush-deep bg-white p-7 shadow-sm">
                  <div>
                    <h3 className="font-display text-3xl font-semibold text-ink">
                      {service.name}
                    </h3>
                    <p className="mt-1.5 text-xs font-semibold uppercase tracking-wider text-magenta">
                      Session: {service.duration}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {service.summary}
                    </p>
                    <ul className="mt-5 space-y-2 border-t border-blush pt-4">
                      {service.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-center gap-2 text-xs font-medium text-ink/85"
                        >
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-gold" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <InquiryButton
                    mode="bridal"
                    item={service.name}
                    className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-obsidian px-5 py-3 text-sm font-semibold text-gold-light transition hover:bg-magenta hover:text-white"
                  >
                    Enquire on WhatsApp
                  </InquiryButton>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <BrandDivider theme="light" />

      {/* 30-Day Pre-Bridal Glow Roadmap */}
      <section className="bg-ivory py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-magenta">
                Structured Countdown
              </p>
              <h2 className="mt-2 font-display text-4xl font-semibold text-ink sm:text-5xl">
                30-Day Pre-Bridal Glow Roadmap
              </h2>
            </div>
            <InquiryButton
              mode="bridal"
              item="30-Day Pre-Bridal Glow Plan"
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-magenta/35 bg-white px-5 py-2.5 text-sm font-semibold text-magenta shadow-sm transition hover:bg-magenta hover:text-white"
            >
              <CalendarHeart className="h-4 w-4" />
              Plan Your Pre-Bridal Dates
            </InquiryButton>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PRE_BRIDAL_ROADMAP.map((phase, idx) => (
              <Reveal key={phase.window} delayMs={idx * 75}>
                <article className="flex h-full flex-col rounded-3xl border border-gold/25 bg-white p-6 shadow-sm">
                  <span className="inline-flex w-fit items-center rounded-full bg-blush px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-magenta">
                    {phase.window}
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-ink">
                    {phase.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-gold">
                    {phase.subtitle}
                  </p>
                  <ul className="mt-4 space-y-2.5 border-t border-blush pt-4">
                    {phase.tasks.map((task) => (
                      <li
                        key={task}
                        className="flex items-start gap-2 text-xs leading-relaxed text-ink/85"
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

      {/* What to Bring to Your Bridal Trial / Session */}
      <section className="border-t border-blush-deep bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="space-y-4 lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-magenta">
                Studio Preparation Checklist
              </p>
              <h2 className="font-display text-4xl font-semibold text-ink sm:text-5xl">
                What to Bring to Your Bridal Trial / Session
              </h2>
              <p className="text-sm leading-relaxed text-muted">
                Bringing your wedding attire and jewellery together helps our
                team coordinate saree pleats, blouse pinning, temple jewellery
                balance, and hair ornament placement with zero last-minute
                hurry.
              </p>
              <div className="rounded-2xl border border-gold/35 bg-blush/60 p-4 text-xs leading-relaxed text-ink/85">
                <strong className="font-semibold text-magenta">
                  Helpful Studio Tip:
                </strong>{" "}
                Arrive in a button-down or wide-neck top with clean, freshly
                moisturized skin so your hair and makeup stay completely
                undisturbed when changing into your bridal saree.
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {TRIAL_CHECKLIST.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <Reveal key={item.title} delayMs={idx * 75}>
                    <div className="flex h-full flex-col rounded-3xl border border-blush-deep bg-ivory p-6 shadow-sm">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-blush text-magenta">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="mt-4 font-display text-2xl font-semibold text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-muted">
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

      {/* 3-Step Journey */}
      <section className="border-t border-blush-deep bg-blush py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
            How We Coordinate Your Big Day
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {BRIDAL_JOURNEY.map((step, idx) => (
              <Reveal key={step.phase} delayMs={idx * 75}>
                <div className="h-full rounded-3xl border border-gold/25 bg-white p-6">
                  <p className="text-xs font-semibold uppercase tracking-widest text-magenta">
                    {step.phase}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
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
