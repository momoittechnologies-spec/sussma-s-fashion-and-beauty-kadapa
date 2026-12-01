import Link from "next/link";

const MARQUEE_ITEMS = [
  {
    text: "100% Ladies-Only Studio",
    href: "/services",
    serif: false,
  },
  {
    text: "Telugu Muhurtham Bridal Artistry",
    href: "/bridal",
    serif: true,
  },
  {
    text: "Student Packages from ₹599",
    href: "/#student-packages",
    serif: false,
  },
  {
    text: "Hair Spa · Cysteine · Nanoplastia",
    href: "/services",
    serif: true,
  },
  {
    text: "Rated 4.9 ★ in Kadapa",
    href: "/#reviews",
    serif: false,
  },
  {
    text: "Beauty & Fashion Designing Academy",
    href: "/academy",
    serif: true,
  },
  {
    text: "Crystal Manicure & Bridal Mehndi",
    href: "/services",
    serif: false,
  },
  {
    text: "Vishwanathapuram · Open Daily 10 AM – 8 PM",
    href: "/#visit",
    serif: true,
  },
] as const;

function MarqueeTrack({ hidden = false }: { hidden?: boolean }) {
  return (
    <div
      aria-hidden={hidden}
      className="flex shrink-0 items-center gap-7 pr-7 sm:gap-10 sm:pr-10"
    >
      {MARQUEE_ITEMS.map((item) => (
        <div
          key={`${hidden ? "dup" : "main"}-${item.text}`}
          className="flex items-center gap-7 sm:gap-10"
        >
          <Link
            href={item.href}
            tabIndex={hidden ? -1 : undefined}
            className={
              item.serif
                ? "whitespace-nowrap font-display text-lg italic tracking-wide text-gold-light transition hover:text-white sm:text-xl"
                : "whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.24em] text-white/90 transition hover:text-gold-light sm:text-xs"
            }
          >
            {item.text}
          </Link>
          <span
            aria-hidden="true"
            className="text-xs text-magenta drop-shadow-[0_0_6px_rgba(224,17,95,0.65)]"
          >
            ✦
          </span>
        </div>
      ))}
    </div>
  );
}

export function LuxuryMarquee() {
  return (
    <section
      aria-label="Sussma's Fashion & Beauty Highlights"
      className="group relative overflow-hidden border-y border-gold/30 bg-gradient-to-r from-obsidian via-plum to-obsidian py-3.5 shadow-inner"
    >
      <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)]">
        <div className="flex animate-luxury-marquee group-hover:[animation-play-state:paused]">
          <MarqueeTrack />
          <MarqueeTrack hidden />
        </div>
      </div>
    </section>
  );
}
