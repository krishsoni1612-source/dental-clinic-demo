import { Phone, Calendar, MessageCircle } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";

export function FloatingActions() {
  const whatsappHref = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
    "Hello Smile Craft Dental Studio, I have a question about an appointment."
  )}`;

  return (
    <>
      {/* Floating WhatsApp Button on all screens */}
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Smile Craft Dental Studio"
        className="fixed bottom-20 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-primary)] text-white shadow-[var(--shadow-float)] transition-transform duration-150 hover:scale-105 hover:bg-[var(--color-primary-hover)] md:bottom-6 md:right-6"
      >
        <MessageCircle className="h-6 w-6" aria-hidden="true" />
      </a>

      {/* Mobile sticky bottom bar */}
      <div
        role="region"
        aria-label="Quick clinic actions"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-3 border-t border-[var(--color-border)] bg-white/95 px-4 py-3 backdrop-blur-md md:hidden"
      >
        <a
          href={CLINIC_INFO.phoneHref}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[var(--color-primary)] bg-white text-sm font-semibold text-[var(--color-primary)]"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          <span>Call</span>
        </a>
        <a
          href="#book"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[var(--color-accent)] text-sm font-semibold text-white"
        >
          <Calendar className="h-4 w-4" aria-hidden="true" />
          <span>Book</span>
        </a>
      </div>
    </>
  );
}
