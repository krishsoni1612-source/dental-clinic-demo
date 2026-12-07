import Image from "next/image";
import { Award, GraduationCap, CheckCircle2 } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";
import { Reveal } from "@/components/Reveal";

const CREDENTIALS = [
  "Master of Dental Surgery (MDS) in Orthodontics & Dentofacial Orthopaedics",
  "12+ years of clinical experience across 5,000+ restorative and orthodontic cases",
  "Certified Clear Aligner & Digital Smile Design practitioner",
];

export function AboutDoctor() {
  return (
    <section id="about" className="section-pad bg-[var(--color-bg)]">
      <div className="site-container grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:gap-16">
        <Reveal>
          <div className="relative aspect-[4/5] w-full max-w-md overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface-tint)] shadow-[var(--shadow-card)] lg:max-w-none">
            <Image
              src={CLINIC_INFO.doctor.image}
              alt={CLINIC_INFO.doctor.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover object-top"
            />
          </div>
        </Reveal>

        <Reveal delayMs={80}>
          <div className="min-w-0">
            <div className="inline-flex items-center gap-2 rounded-full bg-[var(--color-surface-tint)] px-4 py-1.5 text-sm font-semibold text-[var(--color-primary)]">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              <span>{CLINIC_INFO.doctor.qualifications}</span>
            </div>

            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-[var(--color-ink)] sm:text-4xl lg:text-[2.75rem]">
              Meet {CLINIC_INFO.doctor.name}
            </h2>

            <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-[var(--color-ink-muted)] sm:text-lg">
              Dr. Aarav Mehta founded Smile Craft Dental Studio with one simple
              goal: to replace dental anxiety with calm, unhurried care. Having
              trained as an orthodontist for over 12 years, he believes every
              patient deserves to see their digital X-rays, understand every
              option, and feel zero pain in the chair.
            </p>

            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[var(--color-ink-muted)]">
              Whether you are visiting for a child&apos;s first check-up, an
              urgent root canal, or a 12-month aligner plan, Dr. Mehta personally
              reviews your case so your treatment stays predictable and
              transparent from day one.
            </p>

            <ul className="mt-7 space-y-3.5">
              {CREDENTIALS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-[15px] font-medium text-[var(--color-ink)]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-primary)]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[var(--color-border)] pt-6">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-[var(--color-ink)]">
                <Award className="h-5 w-5 text-[var(--color-accent)]" aria-hidden="true" />
                <span>{CLINIC_INFO.doctor.experience}</span>
              </div>
              <a
                href="#book"
                className="inline-flex h-11 items-center justify-center rounded-full bg-[var(--color-primary)] px-6 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[var(--color-primary-hover)]"
              >
                Consult Dr. Mehta
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
