import { ExternalLink, MapPin, Navigation, Phone, Star } from "lucide-react";
import { BUSINESS } from "@/data/business";

const SERVICE_NEIGHBORHOODS = [
  "101/147 Vishwanathapuram",
  "Yerramukka Palli Railway Gate",
  "Bhakarapeta",
  "Utukuru",
  "Professors Colony",
  "Kadapa · 516004",
] as const;

export function ServiceAreaStrip() {
  return (
    <section
      id="service-area"
      aria-labelledby="service-area-heading"
      className="border-t border-blush-deep bg-blush/60 py-10 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="rounded-3xl border border-gold/35 bg-white p-5 shadow-sm sm:p-8">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-magenta">
                  <MapPin className="h-3.5 w-3.5" />
                  Where We Are · Kadapa
                </span>
                <a
                  href={BUSINESS.links.googleProfile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-gold/45 bg-blush px-3 py-0.5 text-xs font-semibold text-ink transition hover:border-magenta hover:text-magenta"
                >
                  <Star className="h-3.5 w-3.5 fill-gold text-gold" />
                  <span>4.9 ★ · 35 Google Reviews</span>
                </a>
              </div>

              <h2
                id="service-area-heading"
                className="font-display text-2xl font-semibold leading-snug text-ink sm:text-3xl"
              >
                Serving Utukuru, Vishwanathapuram, Bhakarapeta &amp; Kadapa
              </h2>

              <p className="max-w-3xl text-xs leading-relaxed text-muted sm:text-sm">
                Ladies-only beauty parlour, bridal studio, and academy led by{" "}
                {BUSINESS.proprietor}. Open daily {BUSINESS.hours.display} at{" "}
                {BUSINESS.address.full}.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href={BUSINESS.links.googleMapsDirections}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-obsidian px-5 py-2.5 text-xs font-semibold text-gold-light shadow-sm transition hover:bg-plum sm:text-sm"
              >
                <Navigation className="h-4 w-4" />
                Get Directions
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

              <a
                href={`tel:${BUSINESS.contact.phoneRaw}`}
                className="inline-flex items-center gap-2 rounded-full border border-magenta/35 bg-blush px-5 py-2.5 text-xs font-semibold text-magenta transition hover:bg-magenta hover:text-white sm:text-sm"
              >
                <Phone className="h-4 w-4" />
                Call 070366 66512
              </a>
            </div>
          </div>

          {/* 2-Column Mobile Bento Neighborhood Tiles */}
          <ul
            aria-label="Kadapa neighborhoods served"
            className="mt-5 grid grid-cols-2 gap-2.5 border-t border-blush-deep pt-5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-6"
          >
            {SERVICE_NEIGHBORHOODS.map((area) => (
              <li
                key={area}
                className="flex min-w-0 items-center gap-2 rounded-2xl border border-blush-deep bg-ivory px-3 py-2.5 text-xs font-medium text-ink"
              >
                <span
                  aria-hidden="true"
                  className="h-2 w-2 shrink-0 rounded-full bg-gold"
                />
                <span className="leading-snug">{area}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
