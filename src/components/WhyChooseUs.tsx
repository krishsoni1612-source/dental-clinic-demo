import {
  Shield,
  HeartHandshake,
  CreditCard,
  CalendarCheck,
} from "lucide-react";
import { WHY_CHOOSE_US } from "@/data/clinic";
import { Reveal } from "@/components/Reveal";

const ICON_MAP = {
  Shield,
  HeartHandshake,
  CreditCard,
  CalendarCheck,
};

export function WhyChooseUs() {
  return (
    <section className="section-pad bg-[var(--color-surface-tint)]">
      <div className="site-container">
        <Reveal>
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold leading-tight tracking-tight text-[var(--color-ink)] sm:text-4xl lg:text-[2.75rem]">
              Why families trust Smile Craft
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-muted)] sm:text-lg">
              Clinical hygiene, modern pain-free equipment, and honest payment
              options on every visit.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_US.map((item, idx) => {
            const Icon = ICON_MAP[item.iconName];
            return (
              <Reveal key={item.title} delayMs={idx * 70}>
                <div className="flex h-full flex-col rounded-[var(--radius-card)] border border-[var(--color-border)] bg-white p-6 shadow-[var(--shadow-card)]">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--color-surface-tint)] text-[var(--color-primary)]"
                    aria-hidden="true"
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-[var(--color-ink)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[var(--color-ink-muted)]">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
