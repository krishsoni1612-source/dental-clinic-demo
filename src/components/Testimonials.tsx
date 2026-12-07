import { Star } from "lucide-react";
import { REVIEWS } from "@/data/clinic";
import { Reveal } from "@/components/Reveal";

export function Testimonials() {
  return (
    <section id="reviews" className="section-pad bg-[var(--color-bg)]">
      <div className="site-container">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-semibold leading-tight tracking-tight text-[var(--color-ink)] sm:text-4xl lg:text-[2.75rem]">
                Stories from our patients
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-muted)] sm:text-lg">
                Rated 4.9★ on Google across 5,000+ completed treatments.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((review, index) => (
            <Reveal key={review.id} delayMs={index * 55}>
              <article className="flex h-full flex-col justify-between rounded-[var(--radius-card)] border border-[var(--color-border)] bg-white p-7 shadow-[var(--shadow-card)]">
                <div>
                  <div
                    className="flex items-center gap-1 text-[var(--color-accent)]"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                    ))}
                  </div>

                  <blockquote className="mt-4 text-[15px] leading-relaxed text-[var(--color-ink)]">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                </div>

                <footer className="mt-6 flex items-center justify-between gap-3 border-t border-[var(--color-border)] pt-4">
                  <div>
                    <p className="text-sm font-semibold text-[var(--color-ink)]">
                      {review.name}
                    </p>
                    <p className="text-xs text-[var(--color-ink-muted)]">
                      {review.location}
                    </p>
                  </div>
                  <span className="rounded-full bg-[var(--color-surface-tint)] px-3 py-1 text-xs font-medium text-[var(--color-primary)]">
                    {review.treatment}
                  </span>
                </footer>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
