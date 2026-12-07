import { CLINIC_INFO } from "@/data/clinic";
import { Reveal } from "@/components/Reveal";

export function TrustStrip() {
  return (
    <section
      aria-label="Clinic credentials"
      className="border-y border-[var(--color-border)] bg-[var(--color-surface-tint)] py-10 md:py-12"
    >
      <div className="site-container">
        <Reveal>
          <dl className="grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-6">
            {CLINIC_INFO.stats.map((stat, idx) => (
              <div
                key={stat.label}
                className={`flex flex-col items-start sm:items-center sm:text-center ${
                  idx > 0 ? "sm:border-l sm:border-[var(--color-border)] sm:pl-6" : ""
                }`}
              >
                <dt className="order-2 mt-1 text-sm font-medium text-[var(--color-ink-muted)] sm:text-base">
                  {stat.label}
                </dt>
                <dd className="order-1 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[var(--color-primary)] sm:text-4xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
