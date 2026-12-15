import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Award,
  BookOpen,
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

const ACADEMY_TITLE = "Beauty & Fashion Designing Academy in Kadapa";
const ACADEMY_DESCRIPTION = `Ladies-only training academy at ${BUSINESS.name} in Viswanathapuram, Kadapa. Courses in beauty salon services, advanced haircuts, and fashion designing.`;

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
    label: "Curriculum",
    value: "3 Career Tracks",
  },
  {
    icon: ShieldCheck,
    label: "Training Format",
    value: "100% Ladies-Only Practical Training",
  },
  {
    icon: Users,
    label: "Admissions",
    value: "Beginner-Friendly Batches",
  },
  {
    icon: Award,
    label: "Completion",
    value: "Certificate Included",
  },
];

const ADMISSION_STEPS = [
  {
    step: "Step 01",
    icon: Compass,
    title: "Studio Tour & Counseling",
    description:
      "Visit our Viswanathapuram studio or message us on WhatsApp for one-on-one counseling, track selection, and batch timing options suited to your schedule.",
  },
  {
    step: "Step 02",
    icon: Scissors,
    title: "Hands-On Kit & Live Practice",
    description:
      "Learn step by step in a 100% ladies-only classroom using salon-grade tools, guided demonstrations, mannequin drills, and practical studio exercises.",
  },
  {
    step: "Step 03",
    icon: Award,
    title: "Certification & Career Guidance",
    description:
      "Graduate with your Sussma's Academy completion certificate alongside practical portfolio guidance, client consultation skills, and salon or boutique readiness.",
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
      <section className="bg-obsidian py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 text-xs font-medium text-white/65"
          >
            <Link href="/" className="transition hover:text-gold-light">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-gold/70" />
            <span className="text-gold-light">Academy</span>
          </nav>

          <div className="max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/5 px-4 py-1.5 text-xs font-semibold text-gold-light">
              <GraduationCap className="h-4 w-4" />
              Ladies-Only Academy · Viswanathapuram, Kadapa
            </span>
            <h1 className="font-display text-4xl font-semibold sm:text-6xl">
              Learn Professional Beauty, Hair &amp; Fashion Designing
            </h1>
            <p className="text-base leading-relaxed text-white/80 sm:text-lg">
              Build practical, income-ready artistry in a supportive ladies-only
              environment. Whether you want to work in an upscale salon or launch
              your own beauty studio or boutique in Kadapa, our structured
              programs guide you step by step.
            </p>
            <div className="pt-2">
              <InquiryButton
                mode="academy"
                className="inline-flex items-center gap-2 rounded-full bg-magenta px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-magenta/25 transition hover:bg-rose-glow"
              >
                <GraduationCap className="h-4 w-4" />
                Request Batch &amp; Enrollment Details
              </InquiryButton>
            </div>
          </div>

          {/* AEO Academy At-a-Glance */}
          <dl
            aria-label="Academy at a glance"
            className="mt-10 grid gap-4 border-t border-white/10 pt-7 sm:grid-cols-2 lg:grid-cols-4"
          >
            {ACADEMY_AT_A_GLANCE.map((fact) => {
              const Icon = fact.icon;
              return (
                <div
                  key={fact.label}
                  className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4"
                >
                  <Icon className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" />
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-light">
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

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {ACADEMY_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-5"
              >
                <ShieldCheck className="h-5 w-5 text-gold-light" />
                <h2 className="mt-3 font-display text-2xl font-semibold">
                  {pillar.title}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-white/75">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3-Step Admission & Mentorship Journey */}
      <section className="border-b border-blush-deep bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-magenta">
                How Enrollment Works
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-5xl">
                3-Step Admission &amp; Mentorship Journey
              </h2>
            </div>
            <InquiryButton
              mode="academy"
              item="Studio Tour & Career Counseling"
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-magenta/35 bg-blush/60 px-5 py-2.5 text-sm font-semibold text-magenta transition hover:bg-magenta hover:text-white"
            >
              <GraduationCap className="h-4 w-4" />
              Book Free Counseling Visit
            </InquiryButton>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {ADMISSION_STEPS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.step} delayMs={idx * 80}>
                  <article className="relative flex h-full flex-col rounded-3xl border border-blush-deep bg-ivory p-7 shadow-sm">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-blush text-magenta">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="rounded-full border border-gold/40 bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-magenta">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-2xl font-semibold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">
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

      {/* Detailed Course Syllabi */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-magenta">
              Certified Programs
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold text-ink sm:text-5xl">
              Course Syllabi &amp; Practical Outcomes
            </h2>
          </div>

          {ACADEMY_COURSES.map((course, index) => (
            <Reveal key={course.id} delayMs={index * 60}>
              <article className="grid overflow-hidden rounded-[2rem] border border-blush-deep bg-white shadow-sm lg:grid-cols-12">
                <div
                  className={`relative min-h-[260px] bg-obsidian lg:col-span-5 ${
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
                  <span className="absolute left-5 top-5 rounded-full border border-gold/50 bg-obsidian/90 px-3.5 py-1 text-xs font-semibold text-gold-light">
                    {course.badge}
                  </span>
                </div>

                <div className="space-y-5 p-6 sm:p-10 lg:col-span-7">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-magenta">
                      {course.duration} · {course.format}
                    </p>
                    <h3 className="mt-1.5 font-display text-3xl font-semibold text-ink sm:text-4xl">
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
                        Career Outcomes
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
                        Enquire for {course.title}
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
