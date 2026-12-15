"use client";

import { Phone, CalendarCheck, MessageCircle } from "lucide-react";

const CLINIC_PHONE = "+918057513449";
const CLINIC_WHATSAPP = "918057513449";
const WHATSAPP_TEXT = encodeURIComponent(
  "Hello Family Dental Care, I would like to request a dental appointment."
);

export default function FloatingActions() {
  const whatsappHref = `https://wa.me/${CLINIC_WHATSAPP}?text=${WHATSAPP_TEXT}`;

  return (
    <>
      {/* Desktop Floating WhatsApp Button */}
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Family Dental Care on WhatsApp"
        className="fixed right-6 bottom-6 z-40 hidden items-center gap-2.5 rounded-full bg-[#25D366] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-950/25 transition-all hover:-translate-y-0.5 hover:bg-[#20bd5a] md:flex"
      >
        <MessageCircle className="h-5 w-5" />
        <span>WhatsApp Clinic</span>
      </a>

      {/* Mobile Sticky Bottom Action Bar */}
      <div
        role="region"
        aria-label="Quick clinic actions"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 gap-1.5 border-t border-white/10 bg-[#071013]/95 px-2.5 py-2 backdrop-blur-md md:hidden"
      >
        <a
          href={`tel:${CLINIC_PHONE}`}
          className="flex flex-col items-center justify-center gap-1 rounded-xl bg-white/5 py-2 text-[11px] font-semibold text-white transition-colors active:bg-white/10"
        >
          <Phone className="h-4 w-4 text-[#22e5e5]" />
          <span>Call Now</span>
        </a>

        <a
          href="/#appointment"
          className="flex flex-col items-center justify-center gap-1 rounded-xl bg-[#22e5e5] py-2 text-[11px] font-bold text-[#061317] shadow-sm transition-colors active:bg-[#12cfcf]"
        >
          <CalendarCheck className="h-4 w-4" />
          <span>Book Visit</span>
        </a>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1 rounded-xl bg-white/5 py-2 text-[11px] font-semibold text-white transition-colors active:bg-white/10"
        >
          <MessageCircle className="h-4 w-4 text-[#25D366]" />
          <span>WhatsApp</span>
        </a>
      </div>
    </>
  );
}