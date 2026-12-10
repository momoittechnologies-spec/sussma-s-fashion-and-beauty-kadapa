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
      description: "Return to our main studio showcase",
      icon: Home,
    },
    {
      href: "/services",
      label: "Salon Services",
      description: "Hair, skin, spa, nails & mehndi rituals",
      icon: Sparkles,
    },
    {
      href: "/bridal",
      label: "Bridal Studio",
      description: "Muhurtham & reception bridal makeovers",
      icon: Crown,
    },
    {
      href: "/academy",
      label: "Academy",
      description: "Certified beautician & fashion courses",
      icon: GraduationCap,
    },
  ];

  return (
    <section className="relative overflow-hidden bg-obsidian px-4 py-20 text-white sm:px-6 sm:py-28">
      {/* Ambient glows matching the editorial hero */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-magenta/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-gold/15 blur-3xl" />

      <div className="relative mx-auto max-w-3xl rounded-[2rem] border border-gold/30 bg-gradient-to-b from-plum/60 via-obsidian/90 to-obsidian p-8 text-center shadow-2xl sm:p-12">
        <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border-2 border-gold/70 bg-black shadow-xl shadow-gold/10">
          <Image
            src="/images/logo.jpg"
            alt={`${BUSINESS.name} Seal`}
            width={96}
            height={96}
            className="h-full w-full object-cover"
            priority
          />
        </div>

        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-light">
          404 · Page Not Found
        </p>

        <h1 className="mt-3 font-display text-4xl font-semibold leading-tight text-white sm:text-5xl">
          This Vanity Page Has{" "}
          <span className="gold-gradient-text">Moved or Mistyped</span>
        </h1>

        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
          We couldn&apos;t find the page you were looking for at{" "}
          <span className="text-ivory font-medium">{BUSINESS.name}</span>.
          Explore our ladies-only salon rituals, bridal studio, or certified
          academy below.
        </p>

        <div className="mt-8">
          <BrandDivider theme="dark" />
        </div>

        <div className="mt-8 grid gap-3 text-left sm:grid-cols-2">
          {quickLinks.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="group flex items-start gap-3.5 rounded-2xl border border-gold/25 bg-white/[0.04] p-4 transition hover:border-gold/60 hover:bg-white/[0.08]"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold/35 bg-plum text-gold-light transition group-hover:scale-105">
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <span className="block text-sm font-semibold text-ivory group-hover:text-gold-light">
                    {item.label}
                  </span>
                  <span className="mt-0.5 block text-xs text-white/65">
                    {item.description}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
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
            Book Appointment
          </InquiryButton>
        </div>
      </div>
    </section>
  );
}
