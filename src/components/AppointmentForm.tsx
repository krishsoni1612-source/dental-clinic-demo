"use client";

import { useState, useEffect } from "react";
import { MessageCircle, Calendar, CheckCircle2, AlertCircle } from "lucide-react";
import { CLINIC_INFO, SERVICES } from "@/data/clinic";
import { Reveal } from "@/components/Reveal";

const TIME_SLOTS = [
  "10:00 AM - 12:00 PM",
  "12:00 PM - 2:00 PM",
  "4:00 PM - 6:00 PM",
  "6:00 PM - 8:00 PM",
  "Sunday (By Appointment)",
];

export function AppointmentForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(SERVICES[0].title);
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0]);
  const [minDate, setMinDate] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  useEffect(() => {
    const today = new Date().toISOString().split("T")[0];
    setMinDate(today);
    setDate(today);
  }, []);

  function validate() {
    const nextErrors: Record<string, string> = {};
    if (name.trim().length < 2) {
      nextErrors.name = "Please enter your full name.";
    }
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 13) {
      nextErrors.phone = "Enter a valid 10-digit mobile number.";
    }
    if (!service) {
      nextErrors.service = "Please select a treatment.";
    }
    if (!date) {
      nextErrors.date = "Please choose a preferred date.";
    }
    if (!timeSlot) {
      nextErrors.timeSlot = "Please choose a preferred time slot.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    const message = [
      `Hello ${CLINIC_INFO.name}, I would like to book an appointment:`,
      `• Name: ${name.trim()}`,
      `• Phone: ${phone.trim()}`,
      `• Treatment: ${service}`,
      `• Preferred Date: ${date}`,
      `• Preferred Time: ${timeSlot}`,
    ].join("\n");

    const waUrl = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;
    setSubmittedUrl(waUrl);
    window.open(waUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <section id="book" className="section-pad bg-[var(--color-bg)]">
      <div className="site-container">
        <div className="grid grid-cols-1 gap-10 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface-tint)] p-6 shadow-[var(--shadow-card)] sm:p-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14 lg:p-12">
          <Reveal>
            <div className="flex h-full flex-col justify-between">
              <div>
                <h2 className="text-3xl font-semibold leading-tight tracking-tight text-[var(--color-ink)] sm:text-4xl">
                  Book your visit in 30 seconds
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-muted)]">
                  Pick your preferred treatment, date, and time. Submitting opens
                  WhatsApp with your appointment request pre-filled for instant
                  confirmation by our front desk.
                </p>
              </div>

              <div className="mt-8 space-y-4 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-white p-6">
                <p className="text-sm font-semibold text-[var(--color-ink)]">
                  What happens next
                </p>
                <ul className="space-y-2.5 text-sm text-[var(--color-ink-muted)]">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]"
                      aria-hidden="true"
                    />
                    <span>Instant WhatsApp confirmation from our coordinator</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]"
                      aria-hidden="true"
                    />
                    <span>Zero waiting time when you arrive at Orbit Plaza</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]"
                      aria-hidden="true"
                    />
                    <span>Consultation fee adjusted if treatment begins same week</span>
                  </li>
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={80}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-white p-6 shadow-[var(--shadow-soft)] sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="patient-name"
                    className="block text-sm font-semibold text-[var(--color-ink)]"
                  >
                    Full name
                  </label>
                  <input
                    id="patient-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: "" }));
                    }}
                    placeholder="e.g. Rohan Sharma"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    className="mt-1.5 h-12 w-full rounded-xl border border-[var(--color-border)] bg-white px-4 text-base text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)]/60"
                  />
                  {errors.name && (
                    <p
                      id="name-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[var(--color-accent-hover)]"
                    >
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="patient-phone"
                    className="block text-sm font-semibold text-[var(--color-ink)]"
                  >
                    Phone / WhatsApp number
                  </label>
                  <input
                    id="patient-phone"
                    name="phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: "" }));
                    }}
                    placeholder="e.g. +91 98200 12345"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? "phone-error" : undefined}
                    className="mt-1.5 h-12 w-full rounded-xl border border-[var(--color-border)] bg-white px-4 text-base text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)]/60"
                  />
                  {errors.phone && (
                    <p
                      id="phone-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[var(--color-accent-hover)]"
                    >
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="patient-service"
                    className="block text-sm font-semibold text-[var(--color-ink)]"
                  >
                    Treatment needed
                  </label>
                  <select
                    id="patient-service"
                    name="service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="mt-1.5 h-12 w-full rounded-xl border border-[var(--color-border)] bg-white px-4 text-base text-[var(--color-ink)]"
                  >
                    <option value="General Check-up & Consultation">
                      General Check-up &amp; Consultation
                    </option>
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title} ({s.price})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="preferred-date"
                    className="block text-sm font-semibold text-[var(--color-ink)]"
                  >
                    Preferred date
                  </label>
                  <div className="relative mt-1.5">
                    <input
                      id="preferred-date"
                      name="date"
                      type="date"
                      min={minDate}
                      required
                      value={date}
                      onChange={(e) => {
                        setDate(e.target.value);
                        if (errors.date) setErrors((prev) => ({ ...prev, date: "" }));
                      }}
                      aria-invalid={Boolean(errors.date)}
                      className="h-12 w-full rounded-xl border border-[var(--color-border)] bg-white px-4 text-base text-[var(--color-ink)]"
                    />
                  </div>
                  {errors.date && (
                    <p className="mt-1.5 text-xs font-medium text-[var(--color-accent-hover)]">
                      {errors.date}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="preferred-time"
                    className="block text-sm font-semibold text-[var(--color-ink)]"
                  >
                    Preferred time
                  </label>
                  <select
                    id="preferred-time"
                    name="timeSlot"
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="mt-1.5 h-12 w-full rounded-xl border border-[var(--color-border)] bg-white px-4 text-base text-[var(--color-ink)]"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="mt-7 inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-full bg-[var(--color-accent)] px-6 text-base font-semibold text-white shadow-[var(--shadow-soft)] transition-colors duration-150 hover:bg-[var(--color-accent-hover)] active:scale-[0.99]"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                <span>Confirm via WhatsApp</span>
              </button>

              {submittedUrl && (
                <div
                  role="status"
                  className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-tint)] px-4 py-3 text-sm text-[var(--color-primary)]"
                >
                  <span className="flex items-center gap-2 font-medium">
                    <Calendar className="h-4 w-4 shrink-0" aria-hidden="true" />
                    WhatsApp opened with your request.
                  </span>
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 font-semibold underline"
                  >
                    Open again
                  </a>
                </div>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
