import { Phone, MapPin, Clock, Instagram, Facebook, MessageCircle } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";

const QUICK_LINKS = [
  { label: "Services & Pricing", href: "#services" },
  { label: "Before & After", href: "#results" },
  { label: "Meet Dr. Aarav Mehta", href: "#about" },
  { label: "Patient Reviews", href: "#reviews" },
  { label: "Common Questions", href: "#faq" },
  { label: "Book Appointment", href: "#book" },
];

export function Footer() {
  const whatsappHref = `https://wa.me/${CLINIC_INFO.whatsappNumber}`;

  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-ink)] pb-24 pt-14 text-white md:pb-12">
      <div className="site-container">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div>
            <div className="flex items-center gap-3">
              <span
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-primary)] text-white"
                aria-hidden="true"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M7 4c-2.2 0-4 1.8-4 4.2 0 3.4 2 6.8 3.4 9.9.4.9 1.6.9 2-.1l1.8-4.7c.5-1.3 2.1-1.3 2.6 0l1.8 4.7c.4 1 1.6 1 2 .1 1.4-3.1 3.4-6.5 3.4-9.9C20 5.8 18.2 4 16 4c-1.5 0-2.7.9-3.6 1.7-.8.7-2 .7-2.8 0C8.7 4.9 7.5 4 7 4z" />
                </svg>
              </span>
              <div>
                <p className="font-[family-name:var(--font-display)] text-lg font-semibold text-white">
                  {CLINIC_INFO.name}
                </p>
                <p className="text-xs text-white/75">{CLINIC_INFO.tagline}</p>
              </div>
            </div>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">
              Comprehensive painless dentistry and orthodontics led by{" "}
              {CLINIC_INFO.doctor.name}, {CLINIC_INFO.doctor.qualifications}.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Smile Craft Dental Studio on WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/85 transition-colors duration-150 hover:border-[var(--color-accent)] hover:bg-[var(--color-accent)] hover:text-white"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Smile Craft Dental Studio on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/85 transition-colors duration-150 hover:border-[var(--color-accent)] hover:bg-[var(--color-accent)] hover:text-white"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Smile Craft Dental Studio on Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/85 transition-colors duration-150 hover:border-[var(--color-accent)] hover:bg-[var(--color-accent)] hover:text-white"
              >
                <Facebook className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-white">Quick links</p>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/75 transition-colors duration-150 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-white">Contact &amp; hours</p>
            <ul className="mt-4 space-y-3.5 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
                <span>{CLINIC_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
                <a href={CLINIC_INFO.phoneHref} className="hover:text-white">
                  {CLINIC_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
                <span>{CLINIC_INFO.timings}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/15 pt-6 text-xs text-white/65 sm:flex-row sm:items-center">
          <p>{CLINIC_INFO.name} — {CLINIC_INFO.doctor.name}</p>
          <p>Photographs courtesy of Unsplash</p>
        </div>
      </div>
    </footer>
  );
}
