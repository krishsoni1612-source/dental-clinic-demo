import { MapPin, Clock, Phone, Navigation } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";
import { Reveal } from "@/components/Reveal";

export function LocationSection() {
  return (
    <section id="location" className="section-pad bg-[var(--color-surface-tint)]">
      <div className="site-container grid grid-cols-1 items-stretch gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12">
        <Reveal>
          <div className="flex h-full flex-col justify-between rounded-[var(--radius-card)] border border-[var(--color-border)] bg-white p-7 shadow-[var(--shadow-card)] sm:p-9">
            <div>
              <h2 className="text-3xl font-semibold leading-tight tracking-tight text-[var(--color-ink)] sm:text-4xl">
                Visit Smile Craft Dental Studio
              </h2>
              <p className="mt-3 text-base text-[var(--color-ink-muted)]">
                Easy elevator access, dedicated patient parking, and a calm
                waiting lounge.
              </p>

              <dl className="mt-8 space-y-6">
                <div className="flex items-start gap-4">
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--color-surface-tint)] text-[var(--color-primary)]"
                    aria-hidden="true"
                  >
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <dt className="text-sm font-semibold text-[var(--color-ink)]">
                      Clinic Address
                    </dt>
                    <dd className="mt-1 text-[15px] text-[var(--color-ink-muted)]">
                      {CLINIC_INFO.address}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--color-surface-tint)] text-[var(--color-primary)]"
                    aria-hidden="true"
                  >
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <dt className="text-sm font-semibold text-[var(--color-ink)]">
                      Clinic Timings
                    </dt>
                    <dd className="mt-1 text-[15px] text-[var(--color-ink-muted)]">
                      {CLINIC_INFO.timings}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--color-surface-tint)] text-[var(--color-primary)]"
                    aria-hidden="true"
                  >
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <dt className="text-sm font-semibold text-[var(--color-ink)]">
                      Phone &amp; WhatsApp
                    </dt>
                    <dd className="mt-1 text-[15px] text-[var(--color-ink-muted)]">
                      {CLINIC_INFO.phoneDisplay}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mt-8 flex flex-col gap-3 border-t border-[var(--color-border)] pt-6 sm:flex-row">
              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[var(--color-primary)] px-6 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[var(--color-primary-hover)]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call Clinic Now</span>
              </a>
              <a
                href="https://maps.google.com/?q=Orbit+Plaza+Main+Road+India"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full border border-[var(--color-border)] bg-white px-6 text-sm font-semibold text-[var(--color-ink)] transition-colors duration-150 hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
              >
                <Navigation className="h-4 w-4 text-[var(--color-primary)]" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delayMs={80}>
          <div className="h-full min-h-[340px] overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-white shadow-[var(--shadow-card)]">
            <iframe
              title="Smile Craft Dental Studio location map"
              src="https://www.google.com/maps?q=India&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[340px] w-full border-0"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
