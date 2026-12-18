import {
  ExternalLink,
  MessageSquarePlus,
  Quote,
  Sparkles,
  Star,
} from "lucide-react";
import { BUSINESS } from "@/data/business";
import { CLIENT_REVIEWS } from "@/data/reviews";

export function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="border-t border-blush-deep bg-blush/50 py-14 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-magenta">
              Happy Clients in Kadapa
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-5xl">
              4.9 ★ (35 Google Reviews)
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 self-start md:self-auto">
            <a
              href={BUSINESS.links.reviewSmartUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-magenta px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-magenta/20 transition hover:bg-rose-glow sm:px-5 sm:text-sm"
            >
              <MessageSquarePlus className="h-4 w-4" />
              Leave a Review
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={BUSINESS.links.googleProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-white px-4 py-2.5 text-xs font-semibold text-ink shadow-sm transition hover:border-magenta hover:text-magenta sm:px-5 sm:text-sm"
            >
              <Star className="h-4 w-4 fill-gold text-gold" />
              See Google Reviews
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* 2-Column Mobile Bento Review Grid */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {CLIENT_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="flex min-w-0 flex-col justify-between rounded-3xl border border-blush-deep bg-white p-4 shadow-sm sm:p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5 text-gold">
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-3.5 w-3.5 fill-gold sm:h-4 sm:w-4"
                      />
                    ))}
                  </div>
                  <Quote className="h-4 w-4 shrink-0 text-blush-deep sm:h-5 sm:w-5" />
                </div>

                <p className="mt-3 text-[11px] font-semibold uppercase tracking-wider text-magenta sm:mt-4 sm:text-xs">
                  {review.highlight}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-ink/85 sm:mt-2 sm:text-sm">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="mt-4 border-t border-blush pt-3 sm:mt-5 sm:pt-4">
                <p className="text-xs font-semibold text-ink sm:text-sm">
                  {review.author}
                </p>
                <p className="text-[11px] text-muted sm:text-xs">
                  {review.serviceTag}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Friendly ReviewSmart AI Banner */}
        <div className="mt-8 flex flex-col items-start justify-between gap-5 rounded-3xl border border-gold/35 bg-obsidian p-5 text-white shadow-xl sm:mt-10 sm:p-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-gold-light">
              <Sparkles className="h-3.5 w-3.5 text-gold" />
              Powered by ReviewSmart AI
            </span>
            <h3 className="font-display text-2xl font-semibold sm:text-3xl">
              Loved Your Visit? Leave a Quick Review
            </h3>
            <p className="text-sm leading-relaxed text-white/80">
              Sussma&apos;s Fashion &amp; Beauty actively uses{" "}
              <strong className="font-semibold text-gold-light">
                ReviewSmart AI
              </strong>{" "}
              to collect real client feedback and grow our Google Business
              Profile (GMB)—now rated{" "}
              <strong className="font-semibold text-white">
                4.9 ★ across 35 Google Reviews
              </strong>
              . Share your experience in just a few taps!
            </p>
          </div>

          <a
            href={BUSINESS.links.reviewSmartUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-obsidian shadow-lg transition hover:bg-gold-light"
          >
            <Star className="h-4 w-4 fill-obsidian" />
            Write a Quick Review
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
