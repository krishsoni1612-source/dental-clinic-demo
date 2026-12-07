import Image from "next/image";
import { Calendar, MessageCircle, Star, Clock } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";

export function Hero() {
  const whatsappHref = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
    "Hello Smile Craft Dental Studio, I would like to book a dental consultation."
  )}`;

  return (
    <section
      id="top"
      className="relative bg-[var(--color-bg)] pb-14 pt-8 md:pb-20 md:pt-12"
    >
      <div className="site-container grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-12">
        <div className="flex min-w-0 flex-col items-start">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface-tint)] px-4 py-1.5 text-sm font-medium text-[var(--color-primary)]">
            <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{CLINIC_INFO.timings}</span>
          </div>

          <h1 className="max-w-[16ch] text-4xl font-semibold leading-[1.08] tracking-tight text-[var(--color-ink)] sm:text-5xl lg:text-[3.5rem]">
            {CLINIC_INFO.tagline}
          </h1>

          <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-[var(--color-ink-muted)] sm:text-lg">
            Gentle, precision dental care led by{" "}
            <strong className="font-semibold text-[var(--color-ink)]">
              {CLINIC_INFO.doctor.name}
            </strong>{" "}
            ({CLINIC_INFO.doctor.qualifications}). From single-sitting root canals
            to custom clear aligners, every visit is built around your comfort.
          </p>

          <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
            <a
              href="#book"
              className="inline-flex h-12 items-center justify-center gap-2.5 rounded-full bg-[var(--color-accent)] px-7 text-base font-semibold text-white shadow-[var(--shadow-soft)] transition-colors duration-150 hover:bg-[var(--color-accent-hover)] active:scale-[0.98]"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span>Book Appointment</span>
            </a>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2.5 rounded-full border border-[var(--color-primary)] bg-white px-7 text-base font-semibold text-[var(--color-primary)] transition-colors duration-150 hover:bg-[var(--color-surface-tint)] active:scale-[0.98]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          <p className="mt-5 text-sm text-[var(--color-ink-muted)]">
            {CLINIC_INFO.address}
          </p>
        </div>

        <div className="relative min-w-0">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface-tint)] shadow-[var(--shadow-card)] lg:aspect-[5/4]">
            <Image
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=85"
              alt="Modern bright treatment suite at Smile Craft Dental Studio"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 46vw"
              className="object-cover"
            />
          </div>

          <div className="mt-4 flex items-center gap-3.5 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-white px-5 py-4 shadow-[var(--shadow-float)] sm:absolute sm:-bottom-5 sm:left-6 sm:mt-0">
            <div
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--color-surface-tint)] text-[var(--color-accent)]"
              aria-hidden="true"
            >
              <Star className="h-5 w-5 fill-current" />
            </div>
            <div>
              <p className="font-[family-name:var(--font-display)] text-lg font-semibold leading-tight text-[var(--color-ink)]">
                4.9★ Google rating
              </p>
              <p className="text-sm text-[var(--color-ink-muted)]">
                5,000+ patients treated with care
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
