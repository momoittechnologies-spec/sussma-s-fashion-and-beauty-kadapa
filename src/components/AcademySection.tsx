"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, CheckCircle2, GraduationCap } from "lucide-react";
import { ACADEMY_COURSES } from "@/data/academy";
import { useBooking } from "./BookingContext";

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
      className="border-y border-blush-deep bg-blush/70 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-magenta">
              <GraduationCap className="h-4 w-4" />
              Sussma&apos;s Fashion &amp; Beauty Academy
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold text-ink sm:text-5xl">
              Launch Your Career in Beauty, Hair &amp; Fashion Design
            </h2>
          </div>
          {showExploreLink && (
            <Link
              href="/academy"
              className="inline-flex items-center gap-2 text-sm font-semibold text-magenta hover:underline"
            >
              View Full Curriculum &amp; Details
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>

        <div className="mt-10 grid gap-7 lg:grid-cols-3">
          {ACADEMY_COURSES.map((course) => {
            const isExpanded = expandedId === course.id;
            const visibleModules = isExpanded
              ? course.modules
              : course.modules.slice(0, 3);
            return (
              <article
                key={course.id}
                className="flex flex-col overflow-hidden rounded-3xl border border-gold/25 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-obsidian">
                  <Image
                    src={course.image}
                    alt={course.title}
                    fill
                    className="object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full border border-gold/50 bg-obsidian/85 px-3 py-1 text-[11px] font-semibold text-gold-light">
                    {course.badge}
                  </span>
                  <p className="absolute bottom-3 left-4 right-4 text-xs font-medium text-white/90">
                    {course.subtitle}
                  </p>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-ink">
                      {course.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-magenta">
                      {course.duration} · {course.format}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {course.description}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-blush pt-4">
                      {visibleModules.map((mod) => (
                        <li
                          key={mod}
                          className="flex items-start gap-2 text-xs text-ink/85"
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
                        className="mt-2.5 text-xs font-semibold text-magenta hover:underline cursor-pointer"
                      >
                        {isExpanded
                          ? "Show fewer modules"
                          : `+ ${course.modules.length - 3} more syllabus topics`}
                      </button>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      openBooking({ mode: "academy", item: course.title })
                    }
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-obsidian px-5 py-3 text-sm font-semibold text-gold-light transition hover:bg-magenta hover:text-white cursor-pointer"
                  >
                    Request Batch &amp; Syllabus Info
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
