"use client";

import { CalendarHeart, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/business";
import { useBooking } from "./BookingContext";

export function FloatingConcierge() {
  const { selectedItems, openBooking, isOpen } = useBooking();

  if (isOpen) return null;

  return (
    <div className="fixed bottom-20 right-4 z-30 flex flex-col items-end gap-2.5 sm:bottom-6 sm:right-6">
      {selectedItems.length > 0 && (
        <button
          type="button"
          aria-label={`Open booking list (${selectedItems.length} selected)`}
          onClick={() => openBooking({ mode: "salon" })}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-gold/60 bg-obsidian px-4 py-2.5 text-xs font-semibold text-gold-light shadow-2xl transition hover:scale-105 hover:bg-magenta hover:text-white animate-fade-up"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-magenta text-[11px] font-bold text-white">
            {selectedItems.length}
          </span>
          <span>Selected · Book</span>
          <CalendarHeart className="h-4 w-4" />
        </button>
      )}

      <a
        href={buildWhatsAppUrl(
          "Hi Sussma's Fashion & Beauty! I would like to book a salon visit or ask about your academy courses."
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Us"
        className="hidden items-center gap-2 rounded-full border border-emerald-400/40 bg-obsidian/95 px-4 py-3 text-xs font-semibold text-emerald-300 shadow-2xl backdrop-blur-md transition hover:scale-105 hover:border-emerald-300 sm:inline-flex"
      >
        <MessageCircle className="h-4 w-4 text-emerald-400" />
        WhatsApp Us
      </a>
    </div>
  );
}
