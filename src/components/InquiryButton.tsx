"use client";

import React from "react";
import { InquiryMode, useBooking } from "./BookingContext";

interface InquiryButtonProps {
  mode: InquiryMode;
  item?: string;
  className?: string;
  children: React.ReactNode;
}

export function InquiryButton({
  mode,
  item,
  className = "",
  children,
}: InquiryButtonProps) {
  const { openBooking } = useBooking();

  return (
    <button
      type="button"
      onClick={() => openBooking({ mode, item })}
      className={`cursor-pointer ${className}`}
    >
      {children}
    </button>
  );
}
