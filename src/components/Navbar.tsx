"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import {
  CalendarHeart,
  Crown,
  GraduationCap,
  Home,
  MapPin,
  Menu,
  Phone,
  Sparkles,
  Tag,
  X,
} from "lucide-react";
import { BUSINESS } from "@/data/business";
import { useBooking } from "./BookingContext";

const NAV_LINKS = [
  { href: "/", label: "Home", hint: "Main page", icon: Home },
  { href: "/services", label: "Services", hint: "Hair, skin & spa", icon: Sparkles },
  { href: "/#student-packages", label: "Student Deals", hint: "From ₹599", icon: Tag },
  { href: "/bridal", label: "Bridal", hint: "Wedding looks", icon: Crown },
  { href: "/academy", label: "Academy", hint: "Learn & earn", icon: GraduationCap },
  { href: "/#visit", label: "Contact", hint: "Map & timings", icon: MapPin },
] as const;

function getIstOpenStatus(): { open: boolean; label: string } {
  try {
    const now = new Date();
    const istHour = Number(
      new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Kolkata",
        hour: "numeric",
        hour12: false,
      }).format(now)
    );
    const isOpen =
      istHour >= BUSINESS.hours.openHour && istHour < BUSINESS.hours.closeHour;
    return {
      open: isOpen,
      label: isOpen ? "Open Now · Till 8 PM" : "Opens 10 AM Daily",
    };
  } catch {
    return { open: true, label: "Open Daily · 10 AM – 8 PM" };
  }
}

function isLinkActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return !href.includes("#") && pathname.startsWith(href);
}

const emptySubscribe = () => () => {};

function getIstStatusKey(): string {
  const s = getIstOpenStatus();
  return `${s.open ? "1" : "0"}|${s.label}`;
}

export function Navbar() {
  const pathname = usePathname();
  const { openBooking } = useBooking();
  const [mobileOpen, setMobileOpen] = useState(false);
  const statusKey = useSyncExternalStore(
    emptySubscribe,
    getIstStatusKey,
    () => "1|Open Daily · 10 AM – 8 PM"
  );
  const [openFlag, statusLabel] = statusKey.split("|");
  const status = { open: openFlag === "1", label: statusLabel };

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-gold/25 bg-obsidian/95 text-white backdrop-blur-md">
      {/* Top strip */}
      <div className="border-b border-white/10 bg-black/40 px-4 py-1.5 text-xs text-white/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
          <p className="truncate">
            <span className="font-medium text-gold-light">Ladies Only</span> ·
            Kadapa
          </p>
          <div className="flex shrink-0 items-center gap-3">
            <span className="inline-flex items-center gap-1.5">
              <span
                className={`h-2 w-2 rounded-full ${
                  status.open ? "bg-emerald-400" : "bg-amber-400"
                }`}
              />
              <span>{status.label}</span>
            </span>
            <a
              href={`tel:${BUSINESS.contact.phoneRaw}`}
              className="hidden items-center gap-1 text-gold-light hover:underline sm:inline-flex"
            >
              <Phone className="h-3 w-3" />
              {BUSINESS.contact.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-3.5"
          onClick={() => setMobileOpen(false)}
        >
          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-gold/60 bg-black shadow-md transition-transform group-hover:scale-105 sm:h-13 sm:w-13">
            <Image
              src="/images/logo.jpg"
              alt="Sussma's Fashion & Beauty Logo"
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="whitespace-nowrap">
            <span className="block font-display text-2xl font-semibold leading-none tracking-wide text-white sm:text-3xl">
              Sussma&apos;s
            </span>
            <span className="mt-1 block text-[11px] uppercase tracking-[0.22em] text-gold-light sm:text-xs">
              Fashion &amp; Beauty
            </span>
          </div>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-4 lg:flex xl:gap-7"
        >
          {NAV_LINKS.map((link) => {
            const isActive = isLinkActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative whitespace-nowrap py-1 text-[13px] font-medium transition-colors xl:text-sm ${
                  isActive
                    ? "text-gold-light"
                    : "text-white/85 hover:text-gold-light"
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0.5 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-gold via-gold-light to-gold shadow-[0_0_8px_rgba(212,175,55,0.55)]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={() => openBooking({ mode: "salon" })}
            className="hidden cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-magenta px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-magenta/25 transition hover:bg-rose-glow sm:inline-flex xl:px-5 xl:text-sm"
          >
            <CalendarHeart className="h-4 w-4 shrink-0" />
            Book Now
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-gold/60 lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Bento Dropdown */}
      <div
        id="mobile-nav-drawer"
        aria-hidden={!mobileOpen}
        className={`grid transition-all duration-300 ease-out lg:hidden ${
          mobileOpen
            ? "visible grid-rows-[1fr] border-t border-white/10 bg-obsidian opacity-100"
            : "pointer-events-none invisible grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="px-4 pb-5 pt-3.5">
            <nav aria-label="Mobile" className="grid grid-cols-2 gap-2.5">
              {NAV_LINKS.map((link) => {
                const isActive = isLinkActive(pathname, link.href);
                const Icon = link.icon;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-start gap-2.5 rounded-2xl border p-3 transition ${
                      isActive
                        ? "border-gold/60 bg-white/12 text-gold-light"
                        : "border-white/10 bg-white/5 text-white/90 hover:border-gold/40 hover:bg-white/10"
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                        isActive
                          ? "bg-gold/20 text-gold-light"
                          : "bg-white/10 text-gold-light"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <span className="block truncate text-sm font-semibold">
                        {link.label}
                      </span>
                      <span className="block truncate text-[11px] text-white/60">
                        {link.hint}
                      </span>
                    </div>
                  </Link>
                );
              })}
            </nav>

            <div className="mt-3 grid grid-cols-2 gap-2.5 border-t border-white/10 pt-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openBooking({ mode: "salon" });
                }}
                className="flex cursor-pointer items-center justify-center gap-2 rounded-2xl bg-magenta px-4 py-3 text-xs font-semibold text-white shadow-md shadow-magenta/25 transition hover:bg-rose-glow"
              >
                <CalendarHeart className="h-4 w-4 shrink-0" />
                Book Now
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openBooking({ mode: "academy" });
                }}
                className="flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-gold/50 bg-white/5 px-4 py-3 text-xs font-semibold text-gold-light transition hover:bg-white/10"
              >
                <GraduationCap className="h-4 w-4 shrink-0" />
                Join Academy
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
