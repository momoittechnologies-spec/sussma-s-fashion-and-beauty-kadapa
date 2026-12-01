import Link from "next/link";
import Image from "next/image";
import {
  CalendarHeart,
  Clock,
  ExternalLink,
  GraduationCap,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  UserCheck,
} from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/data/business";
import { InstagramIcon } from "./InstagramIcon";
import { InquiryButton } from "./InquiryButton";
import { CopyAddressButton } from "./CopyAddressButton";

export function Footer() {
  return (
    <footer
      id="visit"
      className="relative overflow-hidden border-t border-gold/30 bg-obsidian pb-28 pt-16 text-white sm:pb-24 sm:pt-20"
    >
      {/* Subtle Ambient Glows */}
      <div className="pointer-events-none absolute -left-32 top-16 h-80 w-80 rounded-full bg-magenta/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-20 h-80 w-80 rounded-full bg-gold/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        {/* Pre-Footer Concierge Callout */}
        <div className="mb-12 flex flex-col items-start justify-between gap-6 rounded-3xl border border-gold/35 bg-gradient-to-r from-plum via-obsidian to-plum p-6 shadow-2xl sm:p-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-2">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-gold-light">
              <Sparkles className="h-3.5 w-3.5" />
              Book Your Visit or Academy Tour
            </p>
            <h2 className="font-display text-3xl font-semibold leading-tight text-white sm:text-4xl">
              Step Into Kadapa&apos;s Dedicated Ladies-Only Studio
            </h2>
            <p className="text-sm leading-relaxed text-white/75">
              Reserve your salon ritual, schedule a Telugu bridal consultation,
              or visit our academy in Vishwanathapuram to meet{" "}
              <span className="font-semibold text-gold-light">
                {BUSINESS.proprietor}
              </span>{" "}
              and our friendly team.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <InquiryButton
              mode="salon"
              className="inline-flex items-center gap-2 rounded-full bg-magenta px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-magenta/25 transition hover:bg-rose-glow"
            >
              <CalendarHeart className="h-4 w-4" />
              Book Appointment
            </InquiryButton>
            <a
              href={buildWhatsAppUrl(
                "Hello Sussma's Fashion & Beauty! I would like to connect regarding a salon booking or academy inquiry."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-5 py-3 text-sm font-semibold text-emerald-200 transition hover:bg-emerald-500/25"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
          </div>
        </div>

        {/* Location, Landmark & Map Card */}
        <div className="mb-14 grid gap-8 rounded-3xl border border-gold/25 bg-white/[0.03] p-6 backdrop-blur-sm sm:p-8 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between space-y-6 lg:col-span-5">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-black/50 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-gold-light">
                  <MapPin className="h-3 w-3" />
                  Studio Address
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium text-white/85">
                  <UserCheck className="h-3 w-3 text-gold-light" />
                  Proprietor: {BUSINESS.proprietor}
                </span>
              </div>

              <h3 className="font-display text-3xl font-semibold leading-snug text-white">
                {BUSINESS.address.street}
              </h3>

              {/* Structured Address Box */}
              <div className="rounded-2xl border border-white/10 bg-black/40 p-4 space-y-2.5 text-sm">
                <p className="font-medium text-white/95">
                  {BUSINESS.address.full}
                </p>
                <p className="inline-flex items-center gap-1.5 rounded-lg bg-magenta/15 px-2.5 py-1 text-xs font-medium text-gold-light">
                  <Navigation className="h-3.5 w-3.5 text-magenta" />
                  Landmark: {BUSINESS.address.landmark}
                </p>
              </div>

              <div className="grid gap-3 pt-1 text-sm text-white/80 sm:grid-cols-2 lg:grid-cols-1">
                <p className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 shrink-0 text-gold-light" />
                  <span>{BUSINESS.hours.display}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-gold-light" />
                  <a
                    href={`tel:${BUSINESS.contact.phoneRaw}`}
                    className="font-semibold text-white hover:text-gold-light"
                  >
                    {BUSINESS.contact.phoneDisplay}
                  </a>
                </p>
                <p className="flex items-center gap-2.5">
                  <Star className="h-4 w-4 shrink-0 fill-gold text-gold" />
                  <a
                    href={BUSINESS.links.googleProfile}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-gold-light"
                  >
                    {BUSINESS.rating.label}
                  </a>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <a
                href={BUSINESS.links.googleMapsDirections}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-magenta px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-rose-glow"
              >
                Get Directions
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <CopyAddressButton address={BUSINESS.address.full} />
            </div>
          </div>

          {/* Interactive Map Frame */}
          <div className="flex flex-col overflow-hidden rounded-2xl border border-gold/30 bg-plum/40 shadow-xl lg:col-span-7">
            <div className="relative flex-1 min-h-[280px] sm:min-h-[340px] bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.14),rgba(18,9,14,0.95))]">
              <iframe
                title="Sussma's Fashion & Beauty Location Map — 101/147 Vishwanathapuram, Kadapa"
                src={BUSINESS.links.googleMapsEmbed}
                className="relative z-10 h-full w-full min-h-[280px] border-0 sm:min-h-[340px]"
                loading="eager"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <a
                href={BUSINESS.links.googleMapsDirections}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute right-3 top-3 z-20 inline-flex items-center gap-1.5 rounded-full border border-gold/50 bg-obsidian/90 px-3.5 py-1.5 text-[11px] font-semibold text-gold-light shadow-lg backdrop-blur-sm transition hover:bg-magenta hover:text-white"
              >
                <MapPin className="h-3 w-3" />
                Open Google Maps
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-black/70 px-4 py-2.5 text-xs text-white/75">
              <span>
                Door No. {BUSINESS.address.doorNo} ·{" "}
                {BUSINESS.address.landmark}
              </span>
              <span className="font-medium text-gold-light">
                {BUSINESS.address.locality}, {BUSINESS.address.city} –{" "}
                {BUSINESS.address.postalCode}
              </span>
            </div>
          </div>
        </div>

        {/* Rich Multi-Column Directory */}
        <div className="grid gap-10 border-t border-white/10 pt-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Proprietor Column */}
          <div className="space-y-4 lg:col-span-4">
            <div className="flex items-center gap-3.5">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-gold/70 bg-black shadow-lg">
                <Image
                  src="/images/logo.jpg"
                  alt="Sussma's Fashion & Beauty Crest"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-white">
                  {BUSINESS.name}
                </p>
                <p className="text-xs font-medium text-gold-light">
                  Proprietor: {BUSINESS.proprietor}
                </p>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-white/70">
              {BUSINESS.description}
            </p>

            <div className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white/85">
              <ShieldCheck className="h-3.5 w-3.5 text-gold-light" />
              {BUSINESS.ladiesOnlyBadge}
            </div>
          </div>

          {/* Salon & Bridal Column */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
              Salon &amp; Bridal
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li>
                <Link href="/services" className="hover:text-gold-light">
                  Haircuts &amp; Hair Spa
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-gold-light">
                  Facials &amp; Body Spa
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-gold-light">
                  Manicure, Pedicure &amp; Mehndi
                </Link>
              </li>
              <li>
                <Link href="/#student-packages" className="hover:text-gold-light">
                  Student Packages
                </Link>
              </li>
              <li>
                <Link href="/bridal" className="hover:text-gold-light">
                  Telugu Muhurtham Bridal
                </Link>
              </li>
              <li>
                <Link href="/bridal" className="hover:text-gold-light">
                  Pre-Bridal Packages
                </Link>
              </li>
            </ul>
          </div>

          {/* Academy Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
              Beauty &amp; Fashion Academy
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li>
                <Link
                  href="/academy"
                  className="inline-flex items-center gap-1.5 hover:text-gold-light"
                >
                  <GraduationCap className="h-3.5 w-3.5 text-gold-light" />
                  Beauty Salon Services
                </Link>
              </li>
              <li>
                <Link href="/academy" className="hover:text-gold-light">
                  Advanced Haircuts &amp; Styling
                </Link>
              </li>
              <li>
                <Link href="/academy" className="hover:text-gold-light">
                  Fashion Designing Program
                </Link>
              </li>
              <li>
                <InquiryButton
                  mode="academy"
                  className="text-left font-medium text-gold-light hover:underline"
                >
                  Request Batch &amp; Syllabus →
                </InquiryButton>
              </li>
            </ul>
          </div>

          {/* Social & Reels Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
              Follow &amp; Connect
            </h3>
            <div className="mt-4 space-y-3 text-sm text-white/75">
              <a
                href={BUSINESS.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 transition hover:border-gold/40 hover:text-gold-light"
              >
                <InstagramIcon className="h-4 w-4 shrink-0 text-magenta" />
                <span className="truncate font-medium">
                  {BUSINESS.links.instagramHandle}
                </span>
              </a>

              <a
                href={BUSINESS.links.reviewSmartUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-2 rounded-xl border border-gold/30 bg-gold/10 px-3.5 py-2.5 text-xs font-semibold text-gold-light transition hover:bg-gold hover:text-obsidian"
              >
                <span className="inline-flex items-center gap-2">
                  <Star className="h-3.5 w-3.5 fill-current" />
                  Rate Us via ReviewSmart AI
                </span>
                <ExternalLink className="h-3 w-3 shrink-0" />
              </a>

              <div className="space-y-2 pt-1">
                {BUSINESS.links.reels.map((reel) => (
                  <a
                    key={reel.id}
                    href={reel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 text-xs text-white/70 hover:text-gold-light"
                  >
                    <span className="truncate">▶ {reel.title}</span>
                    <ExternalLink className="h-3 w-3 shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Location Strip */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-gold/20 pt-6 text-center text-xs text-white/55 lg:flex-row lg:text-left">
          <p>
            © {new Date().getFullYear()} {BUSINESS.name} · Proprietor:{" "}
            <span className="text-white/80">{BUSINESS.proprietor}</span>
          </p>
          <p>{BUSINESS.address.full}</p>
          <p>
            Powered by{" "}
            <a
              href="https://www.momoittechnologies.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-gold-light transition hover:text-white hover:underline"
            >
              MOMO IT TECHNOLOGIES
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
