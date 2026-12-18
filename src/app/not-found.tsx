import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarHeart,
  Crown,
  GraduationCap,
  Home,
  Sparkles,
} from "lucide-react";
import { BUSINESS } from "@/data/business";
import { BrandDivider } from "@/components/BrandDivider";
import { InquiryButton } from "@/components/InquiryButton";

export default function NotFound() {
  const quickLinks = [
    {
      href: "/",
      label: "Home",
      description: "Main page & student deals",
      icon: Home,
    },
    {
      href: "/services",
      label: "Services",
      description: "Hair, skin, spa & nails",
      icon: Sparkles,
    },
    {
      href: "/bridal",
      label: "Bridal",
      description: "Wedding & Haldi makeup",
      icon: Crown,
    },
    {
      href: "/academy",
      label: "Academy",
      description: "Beauty & tailoring classes",
      icon: GraduationCap,
    },
  ];

  return (
    <section className="relative overflow-hidden bg-obsidian px-4 py-16 text-white sm:px-6 sm:py-24">
      <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-magenta/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-gold/15 blur-3xl" />

      <div className="relative mx-auto max-w-3xl rounded-3xl border border-gold/30 bg-gradient-to-b from-plum/60 via-obsidian/90 to-obsidian p-6 text-center shadow-2xl sm:p-12">
        <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border-2 border-gold/70 bg-black shadow-xl shadow-gold/10 sm:mb-6 sm:h-24 sm:w-24">
          <Image
            src="/images/logo.jpg"
            alt={`${BUSINESS.name} Logo`}
            width={96}
            height={96}
            className="h-full w-full object-cover"
            priority
          />
        </div>

        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-light">
          404 · Page Not Found
        </p>

        <h1 className="mt-2 font-display text-3xl font-semibold leading-tight text-white sm:mt-3 sm:text-5xl">
          Oops! <span className="gold-gradient-text">Page Not Found</span>
        </h1>

        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/75 sm:mt-4 sm:text-base">
          Looks like this link moved or has a typo. No worries—tap any card
          below to explore{" "}
          <span className="font-medium text-ivory">{BUSINESS.name}</span>.
        </p>

        <div className="mt-7">
          <BrandDivider theme="dark" />
        </div>

        {/* 2-Column Bento Quick Links */}
        <div className="mt-7 grid grid-cols-2 gap-3 text-left sm:gap-4">
          {quickLinks.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="group flex min-w-0 flex-col items-start gap-2.5 rounded-3xl border border-gold/25 bg-white/[0.04] p-4 transition hover:border-gold/60 hover:bg-white/[0.08] sm:flex-row sm:items-center sm:gap-3.5"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-gold/35 bg-plum text-gold-light transition group-hover:scale-105">
                  <Icon className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <span className="block text-sm font-semibold text-ivory group-hover:text-gold-light">
                    {item.label}
                  </span>
                  <span className="mt-0.5 block text-[11px] leading-snug text-white/65 sm:text-xs">
                    {item.description}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:mt-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-white/5 px-6 py-3 text-sm font-semibold text-gold-light transition hover:bg-white/10"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>

          <InquiryButton
            mode="salon"
            className="inline-flex items-center gap-2 rounded-full bg-magenta px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-magenta/25 transition hover:bg-rose-glow"
          >
            <CalendarHeart className="h-4 w-4" />
            Book Your Visit
          </InquiryButton>
        </div>
      </div>
    </section>
  );
}
