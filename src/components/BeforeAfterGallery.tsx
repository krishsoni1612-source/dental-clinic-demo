"use client";

import { useState } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";
import { TRANSFORMATIONS } from "@/data/clinic";
import { Reveal } from "@/components/Reveal";

export function BeforeAfterGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [sliderPos, setSliderPos] = useState(52);

  const activeCase = TRANSFORMATIONS[activeIndex];

  return (
    <section id="results" className="section-pad bg-[var(--color-surface-tint)]">
      <div className="site-container">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-semibold leading-tight tracking-tight text-[var(--color-ink)] sm:text-4xl lg:text-[2.75rem]">
                Real smile transformations
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-muted)] sm:text-lg">
                Drag the slider to compare clinical results before and after
                treatment at Smile Craft Dental Studio.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Select transformation case"
              className="flex flex-wrap gap-2"
            >
              {TRANSFORMATIONS.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => {
                      setActiveIndex(idx);
                      setSliderPos(52);
                    }}
                    className={`h-11 rounded-full px-5 text-sm font-semibold transition-colors duration-150 ${
                      isSelected
                        ? "bg-[var(--color-primary)] text-white"
                        : "border border-[var(--color-border)] bg-white text-[var(--color-ink)] hover:border-[var(--color-primary)]"
                    }`}
                  >
                    Case {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <Reveal delayMs={100}>
          <div className="mt-10 grid grid-cols-1 items-center gap-8 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-white p-5 shadow-[var(--shadow-card)] sm:p-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
            <div className="relative aspect-[16/10] w-full select-none overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface-tint)]">
              {/* After image (full background) */}
              <Image
                src={activeCase.afterImage}
                alt={activeCase.afterAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover"
              />

              {/* Before image (clipped left side) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              >
                <Image
                  src={activeCase.beforeImage}
                  alt={activeCase.beforeAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover"
                />
              </div>

              {/* Labels */}
              <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-[var(--color-ink)]/80 px-3.5 py-1 text-xs font-semibold text-white">
                Before
              </span>
              <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-[var(--color-primary)]/90 px-3.5 py-1 text-xs font-semibold text-white">
                After
              </span>

              {/* Divider Line & Handle */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 top-0 w-0.5 bg-white shadow-md"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[var(--color-primary)] text-white shadow-lg">
                  <MoveHorizontal className="h-4 w-4" />
                </div>
              </div>

              {/* Accessible Range Input Overlay */}
              <input
                type="range"
                min={5}
                max={95}
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                aria-label={`Before and after comparison slider for ${activeCase.title}`}
                className="absolute inset-0 z-10 h-full w-full cursor-ew-resize opacity-0"
              />
            </div>

            <div className="flex flex-col justify-between gap-6">
              <div>
                <span className="inline-block rounded-full bg-[var(--color-surface-tint)] px-3.5 py-1 text-sm font-semibold text-[var(--color-primary)]">
                  Completed in {activeCase.duration}
                </span>
                <h3 className="mt-4 text-2xl font-semibold text-[var(--color-ink)]">
                  {activeCase.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[var(--color-ink-muted)]">
                  {activeCase.summary}
                </p>
              </div>

              <div className="border-t border-[var(--color-border)] pt-5">
                <p className="text-sm text-[var(--color-ink-muted)]">
                  Want to see what is possible for your smile?
                </p>
                <a
                  href="#book"
                  className="mt-3 inline-flex h-11 items-center justify-center rounded-full bg-[var(--color-accent)] px-6 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[var(--color-accent-hover)]"
                >
                  Book a 3D Smile Assessment
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
