import type { Metadata } from "next";
import { CalendarHeart, ShieldCheck, Sparkles } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { ServiceShowcase } from "@/components/ServiceShowcase";
import { StudentPackagesSection } from "@/components/StudentPackagesSection";
import { InquiryButton } from "@/components/InquiryButton";

export const metadata: Metadata = {
  title: "Salon Services — Hair, Facials, Body Spa, Mehndi & Nails",
  description: `Explore ladies-only salon services at ${BUSINESS.name} in Viswanathapuram, Kadapa: haircuts, hair coloring, hair spa, facials, body spa, waxing, manicure, pedicure, mehndi & bridal makeovers.`,
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-obsidian py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/5 px-4 py-1.5 text-xs font-semibold text-gold-light">
              <ShieldCheck className="h-4 w-4" />
              {BUSINESS.ladiesOnlyBadge}
            </span>
            <h1 className="font-display text-4xl font-semibold sm:text-6xl">
              Complete Ladies Salon &amp; Wellness Menu
            </h1>
            <p className="text-base leading-relaxed text-white/80 sm:text-lg">
              From routine grooming and restorative hair &amp; skin therapies to
              festive mehndi and wedding makeovers—every service in our
              Viswanathapuram studio is delivered with friendly care and strict
              hygiene.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <InquiryButton
                mode="salon"
                className="inline-flex items-center gap-2 rounded-full bg-magenta px-6 py-3 text-sm font-semibold text-white transition hover:bg-rose-glow"
              >
                <CalendarHeart className="h-4 w-4" />
                Book Your Appointment
              </InquiryButton>
              <InquiryButton
                mode="bridal"
                className="inline-flex items-center gap-2 rounded-full border border-gold/45 px-6 py-3 text-sm font-semibold text-gold-light transition hover:bg-white/5"
              >
                <Sparkles className="h-4 w-4" />
                Bridal Inquiry
              </InquiryButton>
            </div>
          </div>
        </div>
      </section>

      <ServiceShowcase defaultCategory="hair" />
      <StudentPackagesSection />
    </>
  );
}
