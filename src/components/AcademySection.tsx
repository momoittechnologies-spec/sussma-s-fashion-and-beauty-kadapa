"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, CheckCircle2, GraduationCap } from "lucide-react";
import { ACADEMY_COURSES } from "@/data/academy";
import { useBooking } from "./BookingContext";

const FRIENDLY_COURSE_TITLES: Record<string, string> = {
  "beauty-salon-services": "Beauty Parlour",
  "advanced-haircuts": "Haircut & Styling",
  "fashion-designing": "Fashion & Tailoring",
};

export function AcademySection({
  showExploreLink = true,
}: {
  showExploreLink?: boolean;
}) {
  const { openBooking } = useBooking();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section
      id="academy"
      className="border-y border-blush-deep bg-blush/70 py-14 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-magenta">
              <GraduationCap className="h-4 w-4" />
              Sussma&apos;s Ladies Academy
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-5xl">
              Learn Beauty Parlour, Hair &amp; Tailoring Skills
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
              Beginner-friendly, hands-on classes in a safe ladies-only space
              in Kadapa—great for starting a job or opening your own studio.
            </p>
          </div>
          {showExploreLink && (
            <Link
              href="/academy"
              className="inline-flex items-center gap-2 self-start text-sm font-semibold text-magenta hover:underline md:self-auto"
            >
              See Full Course Details
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          {ACADEMY_COURSES.map((course, idx) => {
            const isExpanded = expandedId === course.id;
            const visibleModules = isExpanded
              ? course.modules
              : course.modules.slice(0, 3);
            const displayTitle =
              FRIENDLY_COURSE_TITLES[course.id] ?? course.title;

            return (
              <article
                key={course.id}
                className={`flex min-w-0 flex-col overflow-hidden rounded-3xl border border-gold/25 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg ${
                  idx === 0 ? "col-span-2 lg:col-span-1" : "col-span-1"
                }`}
              >
                <div
                  className={`relative w-full overflow-hidden bg-obsidian ${
                    idx === 0
                      ? "aspect-[16/9] lg:aspect-[16/10]"
                      : "aspect-[4/3] sm:aspect-[16/10]"
                  }`}
                >
                  <Image
                    src={course.image}
                    alt={displayTitle}
                    fill
                    className="object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                  <span className="absolute left-3 top-3 rounded-full border border-gold/50 bg-obsidian/85 px-2.5 py-1 text-[10px] font-semibold text-gold-light sm:left-4 sm:top-4 sm:px-3 sm:text-[11px]">
                    {course.badge}
                  </span>
                  <p className="absolute bottom-2.5 left-3 right-3 text-[11px] font-medium text-white/90 sm:bottom-3 sm:left-4 sm:right-4 sm:text-xs">
                    {course.subtitle}
                  </p>
                </div>

                <div className="flex flex-1 flex-col justify-between p-3.5 sm:p-6">
                  <div>
                    <h3 className="font-display text-xl font-semibold leading-snug text-ink sm:text-2xl">
                      {displayTitle}
                    </h3>
                    <p className="mt-1 text-[11px] font-semibold text-magenta sm:text-xs">
                      {course.duration} · {course.format}
                    </p>
                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-muted sm:line-clamp-none sm:text-sm">
                      {course.description}
                    </p>

                    <ul className="mt-3 space-y-1.5 border-t border-blush pt-3 sm:mt-4 sm:space-y-2 sm:pt-4">
                      {visibleModules.map((mod) => (
                        <li
                          key={mod}
                          className="flex items-start gap-1.5 text-[11px] leading-snug text-ink/85 sm:gap-2 sm:text-xs"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                          <span>{mod}</span>
                        </li>
                      ))}
                    </ul>

                    {course.modules.length > 3 && (
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedId(isExpanded ? null : course.id)
                        }
                        className="mt-2.5 cursor-pointer text-[11px] font-semibold text-magenta hover:underline sm:text-xs"
                      >
                        {isExpanded
                          ? "Show less"
                          : `+ ${course.modules.length - 3} more topics`}
                      </button>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      openBooking({ mode: "academy", item: displayTitle })
                    }
                    className="mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full bg-obsidian px-3 py-2.5 text-center text-xs font-semibold text-gold-light transition hover:bg-magenta hover:text-white sm:mt-6 sm:px-5 sm:py-3 sm:text-sm"
                  >
                    Ask About Next Batch
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
