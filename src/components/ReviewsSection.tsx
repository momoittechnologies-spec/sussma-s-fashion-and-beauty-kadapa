import { ExternalLink, Quote, Star } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { CLIENT_REVIEWS } from "@/data/reviews";

export function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="border-t border-blush-deep bg-blush/50 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-magenta">
              Loved by Kadapa Clients
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold text-ink sm:text-5xl">
              Rated 4.9 / 5 Across 30 Google Reviews
            </h2>
          </div>

          <a
            href={BUSINESS.links.googleProfile}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-full border border-gold/50 bg-white px-5 py-2.5 text-sm font-semibold text-ink shadow-sm transition hover:border-magenta hover:text-magenta"
          >
            <Star className="h-4 w-4 fill-gold text-gold" />
            View Google Listing
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {CLIENT_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-3xl border border-blush-deep bg-white p-6 shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-0.5 text-gold">
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-gold" />
                    ))}
                  </div>
                  <Quote className="h-5 w-5 text-blush-deep" />
                </div>

                <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-magenta">
                  {review.highlight}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink/85">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="mt-5 border-t border-blush pt-4">
                <p className="text-sm font-semibold text-ink">
                  {review.author}
                </p>
                <p className="text-xs text-muted">{review.serviceTag}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
