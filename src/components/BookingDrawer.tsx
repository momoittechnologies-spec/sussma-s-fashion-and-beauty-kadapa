"use client";

import { useState, useEffect } from "react";
import {
  CalendarHeart,
  CheckCircle2,
  GraduationCap,
  MessageCircle,
  Phone,
  Plus,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/data/business";
import { SALON_SERVICES } from "@/data/services";
import { ACADEMY_COURSES } from "@/data/academy";
import { STUDENT_PACKAGES } from "@/data/studentPackages";
import { InquiryMode, useBooking } from "./BookingContext";

const TIME_SLOTS = [
  "10:00 AM – 12:00 PM",
  "12:00 PM – 2:30 PM",
  "2:30 PM – 5:00 PM",
  "5:00 PM – 8:00 PM",
];

export function BookingDrawer() {
  const {
    isOpen,
    mode,
    selectedItems,
    toggleQueuedItem,
    removeQueuedItem,
    clearQueuedItems,
    closeBooking,
  } = useBooking();

  const [activeTab, setActiveTab] = useState<InquiryMode>("salon");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0]);
  const [pickerValue, setPickerValue] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    setActiveTab(mode);
  }, [mode, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeBooking();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeBooking]);

  const topicOptions =
    activeTab === "academy"
      ? ACADEMY_COURSES.map((c) => c.title)
      : activeTab === "bridal"
      ? SALON_SERVICES.filter((s) => s.category === "bridal").map((s) => s.name)
      : [
          ...STUDENT_PACKAGES.map(
            (p) => `Student Package ${p.price} — ${p.title}`
          ),
          ...SALON_SERVICES.filter((s) => s.category !== "bridal").map(
            (s) => s.name
          ),
        ];

  useEffect(() => {
    if (!topicOptions.includes(pickerValue)) {
      setPickerValue(topicOptions[0] ?? "");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab]);

  if (!isOpen) return null;

  const effectiveSelection =
    selectedItems.length > 0
      ? selectedItems
      : pickerValue
      ? [pickerValue]
      : [];

  const buildMessage = () => {
    const clientLine = name.trim() ? `Name: ${name.trim()}` : "Name: (Guest)";
    const phoneLine = phone.trim() ? `\nPhone: ${phone.trim()}` : "";
    const dateLine = date ? `\nPreferred Date: ${date}` : "";
    const slotLine =
      activeTab === "academy" ? "" : `\nPreferred Slot: ${timeSlot}`;
    const noteLine = notes.trim() ? `\nNotes: ${notes.trim()}` : "";
    const listText =
      effectiveSelection.length > 1
        ? `\n${effectiveSelection.map((i) => `• ${i}`).join("\n")}`
        : effectiveSelection[0] ?? "General Consultation";

    if (activeTab === "academy") {
      return `Hello Sussma's Fashion & Beauty! I would like to inquire about your Academy course:\n\nCourse: ${listText}\n${clientLine}${phoneLine}${noteLine}\n\nPlease share batch timings and admission details.`;
    }
    if (activeTab === "bridal") {
      return `Hello Sussma's Fashion & Beauty! I would like to request a Bridal Consultation:\n\nSelection: ${listText}\n${clientLine}${phoneLine}${dateLine}${slotLine}${noteLine}\n\nPlease share availability and consultation details.`;
    }
    return `Hello Sussma's Fashion & Beauty! I would like to book a Salon Appointment:\n\nSelected Services: ${listText}\n${clientLine}${phoneLine}${dateLine}${slotLine}${noteLine}`;
  };

  const whatsappHref = buildWhatsAppUrl(buildMessage());

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Book Appointment or Course Inquiry"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeBooking();
      }}
    >
      <div className="relative flex h-full w-full max-w-lg flex-col overflow-y-auto bg-ivory text-ink shadow-2xl animate-fade-up">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-gold/25 bg-obsidian px-6 py-5 text-white">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-gold-light">
              Ladies-Only · {BUSINESS.proprietor}
            </p>
            <h2 className="font-display text-2xl font-semibold">
              Reserve Your Visit
            </h2>
          </div>
          <button
            type="button"
            onClick={closeBooking}
            aria-label="Close booking drawer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-gold cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Mode Switcher */}
        <div className="grid grid-cols-3 gap-2 border-b border-blush-deep bg-blush p-3">
          {(
            [
              { id: "salon", label: "Salon Slot", icon: CalendarHeart },
              { id: "bridal", label: "Bridal", icon: Sparkles },
              { id: "academy", label: "Academy", icon: GraduationCap },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-semibold transition cursor-pointer ${
                  active
                    ? "bg-magenta text-white shadow-sm"
                    : "bg-white text-ink/80 hover:bg-blush-deep/60"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Form Body */}
        <div className="flex-1 space-y-5 p-6">
          {/* Queued Multi-Service Selection Chips */}
          {selectedItems.length > 0 && (
            <div className="rounded-2xl border border-gold/40 bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-wider text-magenta">
                  Your Visit Selection ({selectedItems.length})
                </p>
                <button
                  type="button"
                  onClick={clearQueuedItems}
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-muted hover:text-magenta cursor-pointer"
                >
                  <Trash2 className="h-3 w-3" />
                  Clear all
                </button>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {selectedItems.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-full border border-magenta/25 bg-blush px-3 py-1 text-xs font-medium text-ink"
                  >
                    {item}
                    <button
                      type="button"
                      onClick={() => removeQueuedItem(item)}
                      aria-label={`Remove ${item}`}
                      className="text-muted hover:text-magenta cursor-pointer"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Add Service / Course Picker */}
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted">
              {activeTab === "academy"
                ? "Select Academy Course"
                : activeTab === "bridal"
                ? "Select Bridal Experience"
                : "Add Salon Service or Student Package"}
            </label>
            <div className="flex gap-2">
              <select
                value={pickerValue}
                onChange={(e) => setPickerValue(e.target.value)}
                className="w-full rounded-xl border border-blush-deep bg-white px-3.5 py-3 text-sm font-medium text-ink focus:border-magenta focus:outline-none"
              >
                {topicOptions.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => {
                  if (pickerValue && !selectedItems.includes(pickerValue)) {
                    toggleQueuedItem(pickerValue);
                  }
                }}
                title="Add to selection"
                className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-magenta/30 bg-blush px-3.5 text-xs font-semibold text-magenta transition hover:bg-magenta hover:text-white cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                Add
              </button>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted">
                Your Name
              </label>
              <input
                type="text"
                placeholder="e.g., Sravani"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-blush-deep bg-white px-3.5 py-2.5 text-sm focus:border-magenta focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted">
                Mobile Number
              </label>
              <input
                type="tel"
                placeholder="+91 98..."
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-xl border border-blush-deep bg-white px-3.5 py-2.5 text-sm focus:border-magenta focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted">
                {activeTab === "bridal"
                  ? "Event / Trial Date"
                  : activeTab === "academy"
                  ? "Preferred Visit Date"
                  : "Preferred Date"}
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-xl border border-blush-deep bg-white px-3.5 py-2.5 text-sm focus:border-magenta focus:outline-none"
              />
            </div>

            {activeTab !== "academy" && (
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted">
                  Preferred Time (10 AM – 8 PM)
                </label>
                <select
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className="w-full rounded-xl border border-blush-deep bg-white px-3.5 py-2.5 text-sm focus:border-magenta focus:outline-none"
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted">
              Additional Notes (Optional)
            </label>
            <textarea
              rows={3}
              placeholder={
                activeTab === "academy"
                  ? "Ask about batch schedules, certification, or hands-on practice..."
                  : "Share occasion details, hair length, or multiple guests..."
              }
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full rounded-xl border border-blush-deep bg-white px-3.5 py-2.5 text-sm focus:border-magenta focus:outline-none"
            />
          </div>

          <div className="rounded-2xl border border-gold/30 bg-blush/70 p-4 text-xs text-muted space-y-1.5">
            <p className="flex items-center gap-1.5 font-semibold text-ink">
              <CheckCircle2 className="h-4 w-4 text-magenta" />
              Instant WhatsApp Confirmation · No Advance Payment Needed
            </p>
            <p>
              Sends a clean summary directly to{" "}
              <span className="font-semibold text-ink">
                {BUSINESS.contact.phoneDisplay}
              </span>{" "}
              for quick slot confirmation.
            </p>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="sticky bottom-0 border-t border-blush-deep bg-white p-5 space-y-2.5">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-full bg-magenta px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-magenta/25 transition hover:bg-magenta-dark"
          >
            <MessageCircle className="h-4 w-4" />
            Send Request on WhatsApp
          </a>
          <a
            href={`tel:${BUSINESS.contact.phoneRaw}`}
            className="flex w-full items-center justify-center gap-2 rounded-full border border-ink/15 px-6 py-2.5 text-sm font-semibold text-ink hover:bg-blush"
          >
            <Phone className="h-4 w-4 text-magenta" />
            Call {BUSINESS.contact.phoneDisplay}
          </a>
        </div>
      </div>
    </div>
  );
}
