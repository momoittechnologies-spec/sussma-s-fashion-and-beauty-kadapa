"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CalendarHeart, Menu, Phone, X } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { useBooking } from "./BookingContext";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Salon Services" },
  { href: "/#student-packages", label: "Student Packages" },
  { href: "/bridal", label: "Bridal Studio" },
  { href: "/academy", label: "Academy" },
  { href: "/#visit", label: "Visit Us" },
];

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

export function Navbar() {
  const pathname = usePathname();
  const { openBooking } = useBooking();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [status, setStatus] = useState<{ open: boolean; label: string }>({
    open: true,
    label: "Daily · 10 AM – 8 PM",
  });

  useEffect(() => {
    setStatus(getIstOpenStatus());
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-gold/25 bg-obsidian/95 text-white backdrop-blur-md">
      {/* Top micro-bar */}
      <div className="border-b border-white/10 bg-black/40 px-4 py-1.5 text-xs text-white/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
          <p className="truncate">
            <span className="text-gold-light font-medium">Ladies-Only</span>{" "}
            Salon &amp; Academy · Vishwanathapuram, Kadapa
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
          className="flex shrink-0 items-center gap-3.5 group"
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
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href) && !link.href.includes("#");
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`whitespace-nowrap text-[13px] font-medium transition-colors xl:text-sm ${
                  isActive
                    ? "text-gold-light"
                    : "text-white/85 hover:text-gold-light"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={() => openBooking({ mode: "salon" })}
            className="hidden whitespace-nowrap items-center gap-2 rounded-full bg-magenta px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-magenta/25 transition hover:bg-rose-glow sm:inline-flex xl:px-5 xl:text-sm cursor-pointer"
          >
            <CalendarHeart className="h-4 w-4 shrink-0" />
            Book Appointment
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white hover:border-gold/60 lg:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-obsidian px-4 pb-6 pt-3 lg:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-base font-medium text-white/90 hover:bg-white/10 hover:text-gold-light"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-white/10 pt-4">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openBooking({ mode: "salon" });
              }}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-magenta px-5 py-3 text-sm font-semibold text-white cursor-pointer"
            >
              <CalendarHeart className="h-4 w-4" />
              Book Salon / Bridal Slot
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openBooking({ mode: "academy" });
              }}
              className="flex w-full items-center justify-center gap-2 rounded-full border border-gold/50 px-5 py-2.5 text-sm font-semibold text-gold-light cursor-pointer"
            >
              Inquire About Academy
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
