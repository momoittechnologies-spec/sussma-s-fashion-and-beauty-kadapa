"use client";

import { CalendarHeart, MessageCircle, Phone } from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/data/business";
import { useBooking } from "./BookingContext";

export function MobileActionBar() {
  const { openBooking } = useBooking();

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-gold/30 bg-obsidian/95 px-3 py-2.5 backdrop-blur-md sm:hidden">
      <div className="grid grid-cols-3 gap-2">
        <a
          href={`tel:${BUSINESS.contact.phoneRaw}`}
          className="flex items-center justify-center gap-1.5 rounded-full border border-white/20 py-2.5 text-xs font-semibold text-white"
        >
          <Phone className="h-3.5 w-3.5 text-gold-light" />
          Call
        </a>
        <a
          href={buildWhatsAppUrl(
            "Hello Sussma's Fashion & Beauty! I'd like to enquire about an appointment."
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-600/20 py-2.5 text-xs font-semibold text-emerald-200"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          WhatsApp
        </a>
        <button
          type="button"
          onClick={() => openBooking({ mode: "salon" })}
          className="flex items-center justify-center gap-1.5 rounded-full bg-magenta py-2.5 text-xs font-semibold text-white cursor-pointer"
        >
          <CalendarHeart className="h-3.5 w-3.5" />
          Book Slot
        </button>
      </div>
    </div>
  );
}
