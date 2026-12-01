import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2, Sparkles } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { BRIDAL_JOURNEY, SALON_SERVICES } from "@/data/services";
import { InquiryButton } from "@/components/InquiryButton";

export const metadata: Metadata = {
  title: "Bridal Makeovers & Pre-Bridal Studio in Kadapa",
  description: `South Indian Muhurtham, Haldi, Engagement & Reception bridal makeovers with saree draping, temple jewellery setting & pre-bridal care at ${BUSINESS.name}, Kadapa.`,
};

export default function BridalPage() {
  const bridalServices = SALON_SERVICES.filter((s) => s.category === "bridal");

  return (
    <>
      <section className="bg-obsidian py-14 text-white sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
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
              <em>Muhurtham</em>, <em>Haldi</em>, and <em>Reception</em> feeling
              calm, radiant, and completely yourself.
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
            {bridalServices.map((service) => (
              <article
                key={service.id}
                className="flex flex-col justify-between rounded-3xl border border-blush-deep bg-white p-7 shadow-sm"
              >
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
            ))}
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
            {BRIDAL_JOURNEY.map((step) => (
              <div
                key={step.phase}
                className="rounded-3xl border border-gold/25 bg-white p-6"
              >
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
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
