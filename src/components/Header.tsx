"use client";

import { useState, useEffect } from "react";
import { Menu, X, Calendar, Phone } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Results", href: "#results" },
  { label: "Dr. Mehta", href: "#about" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
  { label: "Location", href: "#location" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b transition-colors duration-200 ${
        scrolled
          ? "border-[var(--color-border)] bg-[var(--color-bg)]/95 backdrop-blur-md shadow-[var(--shadow-soft)]"
          : "border-transparent bg-[var(--color-bg)]"
      }`}
    >
      <div className="site-container flex h-20 items-center justify-between gap-4">
        <a
          href="#top"
          className="flex items-center gap-3 rounded-lg py-1 text-[var(--color-ink)]"
          aria-label={`${CLINIC_INFO.name} home`}
        >
          <span
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-primary)] text-white"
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
          <span className="flex flex-col leading-tight">
            <span className="font-[family-name:var(--font-display)] text-lg font-semibold tracking-tight text-[var(--color-ink)]">
              Smile Craft
            </span>
            <span className="text-xs font-medium text-[var(--color-ink-muted)]">
              Dental Studio
            </span>
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[15px] font-medium text-[var(--color-ink-muted)] transition-colors duration-150 hover:text-[var(--color-primary)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={CLINIC_INFO.phoneHref}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-[var(--color-border)] px-4 text-sm font-medium text-[var(--color-ink)] transition-colors duration-150 hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
          >
            <Phone className="h-4 w-4 text-[var(--color-primary)]" aria-hidden="true" />
            <span>{CLINIC_INFO.phoneDisplay}</span>
          </a>
          <a
            href="#book"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--color-accent)] px-5 text-sm font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-[var(--color-accent-hover)] active:scale-[0.98]"
          >
            <Calendar className="h-4 w-4" aria-hidden="true" />
            <span>Book Appointment</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--color-border)] text-[var(--color-ink)] lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[var(--color-border)] bg-[var(--color-bg)] px-4 pb-6 pt-4 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-3 text-base font-medium text-[var(--color-ink)] transition-colors duration-150 hover:bg-[var(--color-surface-tint)] hover:text-[var(--color-primary)]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-3 border-t border-[var(--color-border)] pt-4">
            <a
              href="#book"
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[var(--color-accent)] px-6 text-base font-semibold text-white"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span>Book Appointment</span>
            </a>
            <a
              href={CLINIC_INFO.phoneHref}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[var(--color-border)] px-6 text-base font-medium text-[var(--color-ink)]"
            >
              <Phone className="h-4 w-4 text-[var(--color-primary)]" aria-hidden="true" />
              <span>Call {CLINIC_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
