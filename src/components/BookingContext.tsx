"use client";

import React, { createContext, useContext, useState } from "react";

export type InquiryMode = "salon" | "bridal" | "academy";

interface BookingContextValue {
  isOpen: boolean;
  mode: InquiryMode;
  setMode: (mode: InquiryMode) => void;
  selectedItems: string[];
  openBooking: (options?: { mode?: InquiryMode; item?: string }) => void;
  toggleQueuedItem: (item: string) => void;
  removeQueuedItem: (item: string) => void;
  clearQueuedItems: () => void;
  closeBooking: () => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<InquiryMode>("salon");
  const [selectedItems, setSelectedItems] = useState<string[]>([]);

  const openBooking = (options?: { mode?: InquiryMode; item?: string }) => {
    const nextMode = options?.mode ?? "salon";
    setMode(nextMode);
    if (options?.item) {
      setSelectedItems((prev) =>
        prev.includes(options.item!) ? prev : [...prev, options.item!]
      );
    }
    setIsOpen(true);
  };

  const toggleQueuedItem = (item: string) => {
    setSelectedItems((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const removeQueuedItem = (item: string) => {
    setSelectedItems((prev) => prev.filter((x) => x !== item));
  };

  const clearQueuedItems = () => setSelectedItems([]);

  const closeBooking = () => setIsOpen(false);

  return (
    <BookingContext.Provider
      value={{
        isOpen,
        mode,
        setMode,
        selectedItems,
        openBooking,
        toggleQueuedItem,
        removeQueuedItem,
        clearQueuedItems,
        closeBooking,
      }}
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
