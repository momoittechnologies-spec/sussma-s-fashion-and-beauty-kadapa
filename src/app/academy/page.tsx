import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Award,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  ChevronRight,
  Compass,
  GraduationCap,
  Scissors,
  ShieldCheck,
  Users,
} from "lucide-react";
import { BUSINESS } from "@/data/business";
import { ACADEMY_COURSES, ACADEMY_PILLARS } from "@/data/academy";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { InquiryButton } from "@/components/InquiryButton";
import { FaqSection } from "@/components/FaqSection";
import { BrandDivider } from "@/components/BrandDivider";
import { Reveal } from "@/components/Reveal";

const ACADEMY_TITLE = "Beauty Parlour & Fashion Tailoring Academy in Kadapa";
const ACADEMY_DESCRIPTION = `Ladies-only training academy at ${BUSINESS.name} in Vishwanathapuram, Kadapa. Practical courses in beauty parlour services, haircuts & styling, and fashion & tailoring.`;

export const metadata: Metadata = {
  title: ACADEMY_TITLE,
  description: ACADEMY_DESCRIPTION,
  alternates: {
    canonical: "/academy",
  },
  openGraph: {
    url: "/academy",
    title: `${ACADEMY_TITLE} | ${BUSINESS.name}`,
    description: ACADEMY_DESCRIPTION,
    images: ["/images/hair-studio.jpg"],
  },
};

const ACADEMY_AT_A_GLANCE = [
  {
    icon: BookOpen,
    label: "Courses",
    value: "3 Practical Courses",
  },
  {
    icon: ShieldCheck,
    label: "Space",
    value: "100% Ladies Only",
  },
  {
    icon: Users,
    label: "Who Can Join",
    value: "Beginners Welcome",
  },
  {
    icon: Award,
    label: "On Finish",
    value: "Certificate Included",
  },
];

const HOW_TO_JOIN_STEPS = [
  {
    step: "Step 01",
    icon: Compass,
    title: "Visit or Message",
    description:
      "Visit our Vishwanathapuram parlour or send a WhatsApp message to see the space and pick your course.",
  },
  {
    step: "Step 02",
    icon: CalendarClock,
    title: "Pick Your Batch",
    description:
      "Choose easy weekday or weekend batch timings between 10 AM and 8 PM that fit your home or college routine.",
  },
  {
    step: "Step 03",
    icon: Scissors,
    title: "Practice Live",
    description:
      "Learn step by step in a friendly ladies-only room with real salon tools and hands-on practice.",
  },
  {
    step: "Step 04",
    icon: Award,
    title: "Get Certified",
    description:
      "Earn your course certificate plus guidance to find a salon job or start your own parlour or boutique.",
  },
];

export default function AcademyPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Academy", path: "/academy" },
        ]}
      />
      <section className="bg-obsidian py-12 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex items-center gap-2 text-xs font-medium text-white/65"
          >
            <Link href="/" className="transition hover:text-gold-light">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-gold/70" />
            <span className="text-gold-light">Academy</span>
          </nav>

          <div className="max-w-3xl space-y-4 sm:space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-gold-light">
              <GraduationCap className="h-4 w-4" />
              Ladies-Only Academy · Vishwanathapuram, Kadapa
            </span>
            <h1 className="font-display text-4xl font-semibold leading-tight sm:text-6xl">
              Learn Beauty Parlour, Hair &amp; Tailoring Skills
            </h1>
            <p className="text-sm leading-relaxed text-white/80 sm:text-lg">
              Build real, job-ready skills in a warm ladies-only space. Whether
              you want to work in a salon or start your own beauty parlour or
              boutique in Kadapa, we teach everything step by step.
            </p>
            <div className="pt-1">
              <InquiryButton
                mode="academy"
                className="inline-flex items-center gap-2 rounded-full bg-magenta px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-magenta/25 transition hover:bg-rose-glow"
              >
                <GraduationCap className="h-4 w-4" />
                Ask About Next Batch
              </InquiryButton>
            </div>
          </div>

          {/* 2-Column Mobile Bento At-a-Glance */}
          <dl
            aria-label="Academy at a glance"
            className="mt-8 grid grid-cols-2 gap-3 border-t border-white/10 pt-6 sm:mt-10 sm:gap-4 sm:pt-7 lg:grid-cols-4"
          >
            {ACADEMY_AT_A_GLANCE.map((fact) => {
              const Icon = fact.icon;
              return (
                <div
                  key={fact.label}
                  className="flex min-w-0 items-start gap-2.5 rounded-2xl border border-white/10 bg-white/5 p-3.5 sm:gap-3 sm:p-4"
                >
                  <Icon className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" />
                  <div className="min-w-0">
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.15em] text-gold-light sm:text-[11px]">
                      {fact.label}
                    </dt>
                    <dd className="mt-1 text-xs font-medium leading-relaxed text-white/85">
                      {fact.value}
                    </dd>
                  </div>
                </div>
              );
            })}
          </dl>

          {/* Course Pillars Bento */}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-5 md:grid-cols-3">
            {ACADEMY_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.title}
                className={`min-w-0 rounded-3xl border border-white/10 bg-white/5 p-4 sm:p-5 ${
                  idx === 2 ? "col-span-2 md:col-span-1" : "col-span-1"
                }`}
              >
                <ShieldCheck className="h-5 w-5 text-gold-light" />
                <h2 className="mt-2.5 font-display text-lg font-semibold leading-snug sm:mt-3 sm:text-2xl">
                  {pillar.title}
                </h2>
                <p className="mt-1.5 text-[11px] leading-relaxed text-white/75 sm:text-xs">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2x2 Mobile Bento "How to Join" */}
      <section className="border-b border-blush-deep bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-magenta">
                How to Join
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-5xl">
                4 Simple Steps to Start Learning
              </h2>
            </div>
            <InquiryButton
              mode="academy"
              item="Free Studio Tour & Batch Counseling"
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-magenta/35 bg-blush/60 px-5 py-2.5 text-xs font-semibold text-magenta transition hover:bg-magenta hover:text-white sm:text-sm"
            >
              <GraduationCap className="h-4 w-4" />
              Book a Free Visit
            </InquiryButton>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-5 lg:grid-cols-4">
            {HOW_TO_JOIN_STEPS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.step} delayMs={idx * 75}>
                  <article className="relative flex h-full min-w-0 flex-col rounded-3xl border border-blush-deep bg-ivory p-4 shadow-sm sm:p-6">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-blush text-magenta sm:h-11 sm:w-11">
                        <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                      </span>
                      <span className="rounded-full border border-gold/40 bg-white px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest text-magenta sm:px-3 sm:text-[11px]">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-ink sm:mt-5 sm:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-muted sm:mt-2 sm:text-sm">
                      {item.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <BrandDivider theme="light" />

      {/* Detailed Course Cards */}
      <section className="py-14 sm:py-24">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:space-y-10 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-magenta">
              Our Courses
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-5xl">
              What You Will Learn in Each Course
            </h2>
          </div>

          {ACADEMY_COURSES.map((course, index) => (
            <Reveal key={course.id} delayMs={index * 60}>
              <article className="grid overflow-hidden rounded-3xl border border-blush-deep bg-white shadow-sm lg:grid-cols-12">
                <div
                  className={`relative min-h-[220px] bg-obsidian sm:min-h-[260px] lg:col-span-5 ${
                    index % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <Image
                    src={course.image}
                    alt={course.title}
                    fill
                    className="object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full border border-gold/50 bg-obsidian/90 px-3 py-1 text-[11px] font-semibold text-gold-light sm:left-5 sm:top-5 sm:px-3.5 sm:text-xs">
                    {course.badge}
                  </span>
                </div>

                <div className="space-y-5 p-5 sm:p-10 lg:col-span-7">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-magenta">
                      {course.duration} · {course.format}
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl font-semibold text-ink sm:text-4xl">
                      {course.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {course.description}
                    </p>
                  </div>

                  <div className="grid gap-6 border-t border-blush pt-5 sm:grid-cols-2">
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-ink">
                        What You Will Learn
                      </h4>
                      <ul className="mt-3 space-y-2">
                        {course.modules.map((mod) => (
                          <li
                            key={mod}
                            className="flex items-start gap-2 text-xs leading-relaxed text-ink/85"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-magenta" />
                            <span>{mod}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-ink">
                        What You Can Do Next
                      </h4>
                      <ul className="mt-3 space-y-2">
                        {course.outcomes.map((out) => (
                          <li
                            key={out}
                            className="flex items-start gap-2 text-xs leading-relaxed text-ink/85"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                            <span>{out}</span>
                          </li>
                        ))}
                      </ul>

                      <InquiryButton
                        mode="academy"
                        item={course.title}
                        className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-obsidian px-5 py-3 text-sm font-semibold text-gold-light transition hover:bg-magenta hover:text-white"
                      >
                        Ask About Next Batch
                      </InquiryButton>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <BrandDivider theme="light" />

      <Reveal>
        <FaqSection categoryFilter="Academy" />
      </Reveal>
    </>
  );
}
