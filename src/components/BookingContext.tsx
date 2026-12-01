"use client";

import React, { createContext, useContext, useState } from "react";

export type InquiryMode = "salon" | "bridal" | "academy";

interface BookingContextValue {
  isOpen: boolean;
  mode: InquiryMode;
  selectedItem: string;
  openBooking: (options?: { mode?: InquiryMode; item?: string }) => void;
  closeBooking: () => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<InquiryMode>("salon");
  const [selectedItem, setSelectedItem] = useState("");

  const openBooking = (options?: { mode?: InquiryMode; item?: string }) => {
    setMode(options?.mode ?? "salon");
    setSelectedItem(options?.item ?? "");
    setIsOpen(true);
  };

  const closeBooking = () => setIsOpen(false);

  return (
    <BookingContext.Provider
      value={{ isOpen, mode, selectedItem, openBooking, closeBooking }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error("useBooking must be used within BookingProvider");
  }
  return ctx;
}
