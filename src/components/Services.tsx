import {
  ShieldCheck,
  Smile,
  Sparkles,
  Cross,
  Baby,
  Sun,
} from "lucide-react";
import { SERVICES, type ServiceItem } from "@/data/clinic";
import { Reveal } from "@/components/Reveal";

const ICON_MAP: Record<ServiceItem["iconName"], React.ElementType> = {
  ShieldCheck,
  Smile,
  Sparkles,
  Cross,
  Baby,
  Sun,
};

export function Services() {
  return (
    <section id="services" className="section-pad bg-[var(--color-bg)]">
      <div className="site-container">
        <Reveal>
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold leading-tight tracking-tight text-[var(--color-ink)] sm:text-4xl lg:text-[2.75rem]">
              Treatments built around comfort and clear pricing
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-muted)] sm:text-lg">
              Every procedure starts with digital diagnostics and a written cost
              estimate—never surprise add-ons.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => {
            const Icon = ICON_MAP[service.iconName];
            return (
              <Reveal key={service.id} delayMs={index * 60}>
                <article className="flex h-full flex-col justify-between rounded-[var(--radius-card)] border border-[var(--color-border)] bg-white p-7 shadow-[var(--shadow-card)] transition-colors duration-200 hover:border-[var(--color-primary)]">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <div
                        className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--color-surface-tint)] text-[var(--color-primary)]"
                        aria-hidden="true"
                      >
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="rounded-full bg-[var(--color-surface-tint)] px-3.5 py-1 text-sm font-semibold text-[var(--color-primary)]">
                        {service.price}
                      </span>
                    </div>

                    <h3 className="mt-6 text-xl font-semibold text-[var(--color-ink)]">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--color-ink-muted)]">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[var(--color-border)] pt-4">
                    <a
                      href={`#book?service=${encodeURIComponent(service.title)}`}
                      className="inline-flex items-center text-sm font-semibold text-[var(--color-primary)] transition-colors duration-150 hover:text-[var(--color-accent)]"
                    >
                      Book for {service.title}
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
