"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Phone,
  ArrowRight,
  Play,
  ShieldCheck,
  Sparkles,
  Users,
  Check,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  CalendarDays,
  User,
  MessageSquare,
  Send,
  CheckCircle2,
  MapPin,
  Mail,
  Clock,
  Navigation,
  MessageCircle,
  HeartHandshake,
  Stethoscope,
  ClipboardCheck,
  Menu,
  X,
  Heart,
  GraduationCap,
} from "lucide-react";

const dentalSchema = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: "Family Dental Care",
  description:
    "Modern dental clinic in Herbertpur offering painless root canals, general dentistry, teeth cleaning, braces, crowns & bridges, and family dentistry.",
  telephone: "+91-80575-13449",
  email: "dribu80@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Ambala-Dehradun Road, near Punjab & Sind Bank Lane",
    addressLocality: "Herbertpur",
    addressRegion: "Uttarakhand",
    postalCode: "248142",
    addressCountry: "IN",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "10:00",
      closes: "20:00",
    },
  ],
};

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#treatments" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

type ServiceCardItem = {
  title: string;
  bookingValue: string;
  description: string;
  illustration: "general" | "alignment" | "rootcanal" | "cosmetic" | "preventive" | "extraction";
};

const SERVICES: ServiceCardItem[] = [
  {
    title: "General Dentistry",
    bookingValue: "General Dental Checkup",
    description:
      "Routine dental checkups, oral examinations, fillings & preventive care.",
    illustration: "general",
  },
  {
    title: "Teeth Alignment (Braces)",
    bookingValue: "Braces and Orthodontics",
    description:
      "Orthodontic alignment for crooked teeth, spacing & bite correction.",
    illustration: "alignment",
  },
  {
    title: "Root Canal Treatment",
    bookingValue: "Root Canal Enquiry",
    description:
      "Gentle care designed to treat deep tooth infection and save your natural tooth.",
    illustration: "rootcanal",
  },
  {
    title: "Crowns & Bridges",
    bookingValue: "Crowns and Bridges",
    description:
      "Custom restorative crowns and bridges for damaged or missing teeth.",
    illustration: "cosmetic",
  },
  {
    title: "Preventive Teeth Cleaning",
    bookingValue: "Teeth Cleaning",
    description:
      "Professional scaling and polishing to remove plaque and protect gum health.",
    illustration: "preventive",
  },
];

const EXTRA_TREATMENTS = [
  {
    title: "Tooth Extraction",
    bookingValue: "Other Dental Concern",
    description:
      "Careful clinical assessment and safe removal when extraction is necessary.",
  },
];

const WHY_CHOOSE_FEATURES = [
  {
    icon: HeartHandshake,
    title: "Patient-First Approach",
    description:
      "Respectful attention, gentle procedures, and a calm clinical environment for every family member.",
  },
  {
    icon: ShieldCheck,
    title: "Clear Communication",
    description:
      "We explain your oral health and treatment choices clearly before any procedure begins.",
  },
  {
    icon: ClipboardCheck,
    title: "Evidence-Based Guidance",
    description:
      "Thoughtful dental assessments tailored to your long-term tooth and gum health.",
  },
  {
    icon: Sparkles,
    title: "Modern Sterile Standards",
    description:
      "Clean, hygienic treatment protocols built around safety and patient comfort.",
  },
];

const PATIENT_STORIES = [
  {
    quote:
      "The best dental experience I've ever had! The team is kind, professional, and truly cares about your comfort.",
    name: "Ananya R.",
    tag: "Routine Checkup & Cleaning",
    initials: "AR",
    badgeBg: "#dff6f8",
  },
  {
    quote:
      "Everything was explained clearly before starting my treatment, making the whole visit calm and easy.",
    name: "Vikram S.",
    tag: "Root Canal Consultation",
    initials: "VS",
    badgeBg: "#e0f2fe",
  },
  {
    quote:
      "A clean, welcoming clinic right here in Herbertpur. Highly recommended for family dental visits.",
    name: "Priya M.",
    tag: "Family Dental Visit",
    initials: "PM",
    badgeBg: "#dcfce7",
  },
  {
    quote:
      "Very polite guidance and honest advice without any rush. Easy to book through WhatsApp too.",
    name: "Rahul K.",
    tag: "Dental Consultation",
    initials: "RK",
    badgeBg: "#fef3c7",
  },
];

const FAQ_ITEMS = [
  {
    question: "How can I request a dental appointment?",
    answer:
      "You can request an appointment through the booking form on this page (which opens directly in WhatsApp) or call Family Dental Care at +91 80575 13449. The clinic will confirm availability.",
  },
  {
    question: "What dental treatments can I enquire about?",
    answer:
      "You can enquire about general dental checkups, fillings, teeth cleaning, root canal treatment, braces & orthodontics, crowns & bridges, and tooth extractions.",
  },
  {
    question: "Should I visit a dentist for regular checkups?",
    answer:
      "Regular dental checkups help detect cavities, plaque buildup, and gum concerns early before they become painful. Your dentist can recommend a checkup schedule suited to you.",
  },
  {
    question: "What should I do if I have a sudden toothache?",
    answer:
      "Contact a dental professional promptly for an evaluation. If you experience severe facial swelling, fever, or difficulty swallowing or breathing, seek urgent medical attention.",
  },
  {
    question: "Where is Family Dental Care located?",
    answer:
      "Family Dental Care is located on Ambala-Dehradun Road, near Punjab & Sind Bank Lane, Herbertpur, Uttarakhand 248142.",
  },
  {
    question: "Does submitting the website form immediately confirm my slot?",
    answer:
      "No. Submitting the form sends your preferred date and enquiry via WhatsApp. Your appointment is confirmed once the clinic replies and confirms your time slot.",
  },
];

function ToothLogo({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M11.2 6.5C8.1 6.5 5.8 9.1 6.1 12.6C6.4 16.5 8.5 19.6 9.8 24.8C10.5 27.6 11.4 30 13.3 30C15.1 30 15.8 27.4 16.6 24.4C17.1 22.6 17.5 21.5 18 21.5C18.5 21.5 18.9 22.6 19.4 24.4C20.2 27.4 20.9 30 22.7 30C24.6 30 25.5 27.6 26.2 24.8C27.5 19.6 29.6 16.5 29.9 12.6C30.2 9.1 27.9 6.5 24.8 6.5C22.2 6.5 20.3 7.8 18 7.8C15.7 7.8 13.8 6.5 11.2 6.5Z"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <path
        d="M11.5 11.2C10.1 11.5 9.3 12.5 9.2 14"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ServiceGraphic({ type }: { type: ServiceCardItem["illustration"] }) {
  switch (type) {
    case "general":
      return (
        <svg viewBox="0 0 100 80" className="w-24 h-20" fill="none" aria-hidden="true">
          <path
            d="M25 22C19.5 22 16 26.5 16.5 32.5C17 39 21 44.5 23.2 53.5C24.3 58 25.8 62 28.8 62C31.6 62 32.8 57.5 34 53C34.8 50 35.4 48.5 36.2 48.5C37 48.5 37.6 50 38.4 53C39.6 57.5 40.8 62 43.6 62C46.6 62 48.1 58 49.2 53.5C51.4 44.5 55.4 39 55.9 32.5C56.4 26.5 52.9 22 47.4 22C43.2 22 40.2 24.2 36.2 24.2C32.2 24.2 29.2 22 25 22Z"
            fill="#eef6f8"
            stroke="#1b3642"
            strokeWidth="2.2"
          />
          <circle cx="68" cy="28" r="11" fill="#dff6f8" stroke="#0b8799" strokeWidth="2.2" />
          <path d="M64.5 28H71.5M68 24.5V31.5" stroke="#0b8799" strokeWidth="2" strokeLinecap="round" />
          <path d="M60 36L50 47" stroke="#1b3642" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case "alignment":
      return (
        <svg viewBox="0 0 100 80" className="w-24 h-20" fill="none" aria-hidden="true">
          <path
            d="M23 46C23 27 35 16 50 16C65 16 77 27 77 46C77 58 66.5 64 50 64C33.5 64 23 58 23 46Z"
            stroke="#22b8cf"
            strokeWidth="7.5"
            strokeLinecap="round"
          />
          <path
            d="M23 46C23 27 35 16 50 16C65 16 77 27 77 46C77 58 66.5 64 50 64C33.5 64 23 58 23 46Z"
            stroke="#ffffff"
            strokeWidth="3.5"
            strokeDasharray="6 5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "rootcanal":
      return (
        <svg viewBox="0 0 100 80" className="w-24 h-20" fill="none" aria-hidden="true">
          <path
            d="M36 16C36 12.5 41 10 50 10C59 10 64 12.5 64 16V31H36V16Z"
            fill="#eef6f8"
            stroke="#1b3642"
            strokeWidth="2.2"
          />
          <rect x="41" y="34" width="18" height="6" rx="2" fill="#94a3b8" />
          <path
            d="M42 40H58L56 64L50 68L44 64L42 40Z"
            fill="#cbd5e1"
            stroke="#334155"
            strokeWidth="2"
          />
          <path d="M42.5 46H57.5M43 52H57M43.5 58H56.5" stroke="#0b8799" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case "cosmetic":
      return (
        <svg viewBox="0 0 100 80" className="w-24 h-20" fill="none" aria-hidden="true">
          <path
            d="M27 18C22 18 19 22 19.5 27C20 33 23.5 38 25.5 46C26.5 50 28 54 30.5 54C33 54 34 50 35 46C36.5 50 37.5 54 40 54C42.5 54 44 50 45 46C47 38 50.5 33 51 27C51.5 22 48.5 18 43.5 18C39.8 18 37.5 19.8 35.2 19.8C33 19.8 30.7 18 27 18Z"
            fill="#eef6f8"
            stroke="#1b3642"
            strokeWidth="2.2"
          />
          <path
            d="M58 22L77 27L73 52L54 47L58 22Z"
            fill="#ffffff"
            stroke="#0b8799"
            strokeWidth="2.4"
          />
          <path d="M63 29L61 40" stroke="#22e5e5" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case "preventive":
    default:
      return (
        <svg viewBox="0 0 100 80" className="w-24 h-20" fill="none" aria-hidden="true">
          <path
            d="M25 22C19.5 22 16 26.5 16.5 32.5C17 39 21 44.5 23.2 53.5C24.3 58 25.8 62 28.8 62C31.6 62 32.8 57.5 34 53C35.5 57.5 36.7 62 39.5 62C42.5 62 44 58 45.1 53.5C47.3 44.5 51.3 39 51.8 32.5C52.3 26.5 48.8 22 43.3 22C39.2 22 36.5 24.2 34.1 24.2C31.8 24.2 29.1 22 25 22Z"
            fill="#eef6f8"
            stroke="#1b3642"
            strokeWidth="2.2"
          />
          <path
            d="M67 20L80 25.5V37.5C80 46.5 74.5 54 67 57.5C59.5 54 54 46.5 54 37.5V25.5L67 20Z"
            fill="#dff6f8"
            stroke="#0b8799"
            strokeWidth="2.2"
          />
          <path d="M67 31V44M60.5 37.5H73.5" stroke="#0b8799" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );
  }
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [tourOpen, setTourOpen] = useState(false);
  const [reviewIndex, setReviewIndex] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    treatment: "",
    date: "",
    message: "",
  });
  const [error, setError] = useState("");

  const visibleReviews = [0, 1, 2].map(
    (offset) => PATIENT_STORIES[(reviewIndex + offset) % PATIENT_STORIES.length]
  );

  const handleSelectTreatment = (treatmentValue: string) => {
    setForm((prev) => ({ ...prev, treatment: treatmentValue }));
    setError("");
    const section = document.getElementById("appointment");
    section?.scrollIntoView({ behavior: "smooth" });
  };

  function handleBookingSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    if (!form.date) {
      setError("Please select your preferred appointment date.");
      return;
    }

    const today = new Date();
    const todayDate = new Date(
      today.getTime() - today.getTimezoneOffset() * 60000
    )
      .toISOString()
      .split("T")[0];

    if (form.date < todayDate) {
      setError("Please select today or a future date.");
      return;
    }

    const message = `Hello Family Dental Care,

I would like to request a dental appointment.

Name: ${form.name}
Mobile: ${form.phone}
Preferred Date: ${form.date}
Treatment Enquiry: ${form.treatment || "General Dental Checkup"}
Message: ${form.message || "No additional message"}

Please let me know the available appointment time.

Thank you.`;

    const whatsappUrl = `https://wa.me/918057513449?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(dentalSchema) }}
      />

      {/* =====================================================================
          1. DARK HERO + TOP NAVBAR (Matches Reference Top Section)
      ====================================================================== */}
      <div id="home" className="relative bg-[#071013] text-white overflow-hidden">
        {/* Ambient Clinic Lighting + Operatory Photo Overlay */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 75% 38%, rgba(16, 132, 148, 0.34) 0%, rgba(7, 16, 19, 0.82) 52%, #071013 100%)",
          }}
        />

        {/* Right Side Operatory Photo Blend */}
        <div className="pointer-events-none hidden md:block absolute right-0 top-0 bottom-0 w-[56%] overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1400&q=85"
            alt="Modern dental treatment suite"
            className="h-full w-full object-cover opacity-45 mix-blend-luminosity"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, #071013 0%, rgba(7,16,19,0.58) 38%, rgba(7,16,19,0.22) 100%), linear-gradient(180deg, rgba(7,16,19,0.65) 0%, transparent 30%, #071013 100%)",
            }}
          />
        </div>

        {/* Glowing Cyan Tooth Wall Emblem (Matches Reference) */}
        <div className="pointer-events-none hidden lg:flex items-center justify-center absolute right-14 top-28 w-44 h-44 rounded-3xl bg-[#0a232a]/75 border border-cyan-400/25 backdrop-blur-md shadow-[0_0_60px_rgba(34,229,229,0.2)]">
          <ToothLogo className="w-24 h-24 text-[#22e5e5] drop-shadow-[0_0_18px_rgba(34,229,229,0.85)]" />
        </div>

        {/* Sticky / Floating Header */}
        <header className="relative z-30 border-b border-white/10 bg-[#071013]/80 backdrop-blur-md">
          <div className="clinic-container flex h-[76px] items-center justify-between gap-4">
            <Link
              href="#home"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-3 group"
            >
              <ToothLogo className="w-8 h-8 text-[#22e5e5] transition-transform group-hover:scale-105" />
              <div>
                <p className="text-base sm:text-lg font-extrabold leading-none text-white">
                  Family<span className="text-[#22e5e5]">Dental</span>
                </p>
                <p className="mt-1 text-[10px] font-semibold tracking-[0.22em] text-slate-300 uppercase">
                  DENTAL CLINIC • HERBERTPUR
                </p>
              </div>
            </Link>

            <nav className="hidden lg:flex items-center gap-8">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-slate-200 transition hover:text-[#22e5e5]"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="hidden md:flex items-center gap-4">
              <a
                href="tel:+918057513449"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs sm:text-sm font-semibold text-white transition hover:border-[#22e5e5] hover:text-[#22e5e5]"
              >
                <Phone size={15} className="text-[#22e5e5]" />
                <span>+91 80575 13449</span>
              </a>

              <a href="#appointment" className="btn-cyan px-5 py-2.5 text-xs sm:text-sm">
                <span>Book Appointment</span>
                <ArrowRight size={15} />
              </a>
            </div>

            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white lg:hidden"
            >
              {menuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>

          {menuOpen && (
            <nav className="border-t border-white/10 bg-[#0b181d] px-5 py-5 lg:hidden">
              <div className="clinic-container flex flex-col gap-2">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-200 hover:bg-white/5 hover:text-[#22e5e5]"
                  >
                    {link.label}
                  </a>
                ))}
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-3 border-t border-white/10">
                  <a
                    href="tel:+918057513449"
                    className="btn-dark-glass py-2.5 text-xs"
                  >
                    <Phone size={15} className="text-[#22e5e5]" />
                    +91 80575 13449
                  </a>
                  <a
                    href="#appointment"
                    onClick={() => setMenuOpen(false)}
                    className="btn-cyan py-2.5 text-xs"
                  >
                    Book Appointment
                    <ArrowRight size={15} />
                  </a>
                </div>
              </div>
            </nav>
          )}
        </header>

        {/* Hero Foreground Content */}
        <section className="relative z-10 clinic-container pt-12 pb-20 md:pt-16 md:pb-24">
          <div className="max-w-xl">
            <span className="eyebrow-cyan">MODERN DENTAL CARE • HERBERTPUR</span>

            <h1 className="mt-3 text-4xl sm:text-5xl lg:text-[58px] font-extrabold leading-[1.08] tracking-tight text-white">
              Healthy
              <br />
              <span className="text-[#22e5e5]">Smiles</span> for Life
            </h1>

            <p className="mt-5 text-sm sm:text-base leading-relaxed text-slate-300 max-w-md">
              Advanced, gentle and personalized dental care for the whole family at
              Family Dental Care, Herbertpur — designed around comfort, clarity, and
              lasting oral health.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a href="#appointment" className="btn-cyan px-6 py-3.5 text-sm">
                <span>Book Appointment</span>
                <ArrowRight size={16} />
              </a>

              <button
                type="button"
                onClick={() => setTourOpen(true)}
                className="btn-dark-glass px-6 py-3.5 text-sm"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15 text-[#22e5e5]">
                  <Play size={12} className="fill-current ml-0.5" />
                </span>
                <span>Watch Clinic Tour</span>
              </button>
            </div>

            {/* 3 Hero Trust Icons (Matches Reference Bottom Left Row) */}
            <div className="mt-11 pt-6 border-t border-white/10 grid grid-cols-3 gap-4 max-w-md">
              <div className="flex flex-col items-center text-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/10 border border-cyan-400/20 text-[#22e5e5]">
                  <ShieldCheck size={20} />
                </div>
                <span className="text-xs font-semibold text-slate-200 leading-snug">
                  Pain-Free
                  <br />
                  Treatments
                </span>
              </div>

              <div className="flex flex-col items-center text-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/10 border border-cyan-400/20 text-[#22e5e5]">
                  <Sparkles size={20} />
                </div>
                <span className="text-xs font-semibold text-slate-200 leading-snug">
                  Modern
                  <br />
                  Clinical Care
                </span>
              </div>

              <div className="flex flex-col items-center text-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/10 border border-cyan-400/20 text-[#22e5e5]">
                  <Users size={20} />
                </div>
                <span className="text-xs font-semibold text-slate-200 leading-snug">
                  Family
                  <br />
                  Friendly
                </span>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* =====================================================================
          2. SERVICES BAND (White Curved Section + 5 Cards with Circular Arrows)
      ====================================================================== */}
      <main id="main-content" className="overflow-x-clip">
        <section
          id="treatments"
          className="relative z-20 -mt-6 rounded-t-[30px] md:rounded-t-[40px] bg-white pt-16 pb-14 md:pt-20 md:pb-16"
        >
          <div className="clinic-container">
            <div className="mx-auto max-w-2xl text-center">
              <span className="eyebrow-teal">OUR SERVICES</span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0c1b22]">
                Comprehensive <span className="text-[#0b8799]">Dental Care</span>
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#5b6f78]">
                From routine checkups to restorative treatments, we&apos;ve got your
                family&apos;s oral health covered.
              </p>
            </div>

            {/* 5 Main Service Cards (Exact Reference Grid) */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {SERVICES.map((service) => (
                <article
                  key={service.title}
                  className="group rounded-2xl border border-[#e3ecee] bg-[#f7fbfc] hover:bg-white p-5 flex flex-col items-center text-center transition-all duration-200 hover:-translate-y-1.5 hover:border-[#22e5e5] hover:shadow-[0_16px_34px_rgba(12,27,34,0.07)]"
                >
                  <div className="h-24 flex items-center justify-center">
                    <ServiceGraphic type={service.illustration} />
                  </div>

                  <h3 className="mt-2 text-base font-bold text-[#0c1b22] leading-snug">
                    {service.title}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-[#5b6f78] flex-1">
                    {service.description}
                  </p>

                  <button
                    type="button"
                    onClick={() => handleSelectTreatment(service.bookingValue)}
                    aria-label={`Enquire about ${service.title}`}
                    className="mt-5 flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-600 transition group-hover:border-[#22e5e5] group-hover:bg-[#22e5e5] group-hover:text-[#071013]"
                  >
                    <ArrowRight size={15} />
                  </button>
                </article>
              ))}
            </div>

            {/* Clinical Assessment Note + Additional Extraction Link */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-[#e3ecee] bg-[#f7fbfc] px-6 py-4">
              <div className="flex items-center gap-3 text-xs sm:text-sm text-[#5b6f78]">
                <CheckCircle2 size={19} className="text-[#0b8799] shrink-0" />
                <span>
                  Also offering{" "}
                  <strong className="text-[#0c1b22]">
                    {EXTRA_TREATMENTS[0].title}
                  </strong>{" "}
                  — every treatment begins with a proper dental assessment.
                </span>
              </div>

              <button
                type="button"
                onClick={() => handleSelectTreatment("General Dental Checkup")}
                className="text-xs sm:text-sm font-bold text-[#0b8799] hover:underline shrink-0"
              >
                Enquire About Any Treatment →
              </button>
            </div>
          </div>
        </section>

        {/* =====================================================================
            3. ABOUT & WHY CHOOSE US (Clean Porcelain Split Section)
        ====================================================================== */}
        <section id="about" className="bg-[#f5f9fa] border-y border-[#e3ecee] py-16 md:py-20">
          <div className="clinic-container grid items-center gap-12 lg:grid-cols-2">
            {/* Clinic Photo + Floating Card */}
            <div className="relative">
              <div className="overflow-hidden rounded-[26px] border border-[#dce8ec] bg-white shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1200&q=85"
                  alt="Dental care consultation at Family Dental Care Herbertpur"
                  className="h-[370px] w-full object-cover sm:h-[440px]"
                />
              </div>

              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:right-5 rounded-2xl border border-[#e3ecee] bg-white px-5 py-4 shadow-xl">
                <p className="text-xl font-extrabold text-[#0b8799]">
                  Family Dental Care
                </p>
                <p className="text-xs font-medium text-[#5b6f78] mt-0.5">
                  Thoughtful oral healthcare in Herbertpur
                </p>
              </div>
            </div>

            {/* About Copy + 4 Value Cards */}
            <div>
              <span className="eyebrow-teal">ABOUT OUR CLINIC</span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0c1b22]">
                Dental Care That{" "}
                <span className="text-[#0b8799]">Starts With You</span>
              </h2>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#5b6f78]">
                Located in Herbertpur, Uttarakhand, Family Dental Care provides a
                comfortable, transparent approach to oral healthcare. We help patients
                understand their dental health clearly so they can make confident,
                informed treatment decisions.
              </p>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                {WHY_CHOOSE_FEATURES.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-[#e3ecee] bg-white p-4 flex gap-3.5"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e6f7f9] text-[#0b8799]">
                        <Icon size={20} />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-[#0c1b22]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs leading-5 text-[#5b6f78]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            4. MEET YOUR DENTIST (Dark Obsidian Full-Width Band — Matches Reference)
        ====================================================================== */}
        <section
          id="doctors"
          className="relative bg-[#071013] text-white py-16 md:py-20 overflow-hidden"
        >
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 22% 50%, rgba(16, 132, 148, 0.28) 0%, rgba(7, 16, 19, 0.9) 55%, #071013 100%)",
            }}
          />

          <div className="relative z-10 clinic-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left: Doctor Portrait Frame + Glowing Neon Tooth */}
              <div className="lg:col-span-4">
                <div className="relative mx-auto max-w-[330px] rounded-3xl border border-white/12 bg-[#0d1d22] p-5 shadow-2xl">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400/10 border border-cyan-400/25">
                      <ToothLogo className="w-6 h-6 text-[#22e5e5] drop-shadow-[0_0_8px_rgba(34,229,229,0.75)]" />
                    </div>
                    <span className="rounded-full border border-cyan-400/25 bg-cyan-950/70 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#22e5e5]">
                      Herbertpur Clinic
                    </span>
                  </div>

                  <div className="flex flex-col items-center justify-center rounded-2xl bg-gradient-to-b from-[#132b33] to-[#091317] py-8 px-4 border border-white/5 text-center">
                    <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#22e5e5]/40 bg-[#0d1d22] text-[#22e5e5] shadow-[0_0_30px_rgba(34,229,229,0.2)]">
                      <Stethoscope size={44} strokeWidth={1.6} />
                    </div>
                    <p className="mt-4 text-xs font-bold tracking-widest uppercase text-[#22e5e5]">
                      Family Dental Care
                    </p>
                    <p className="mt-1 text-[11px] text-slate-400">
                      Uttarakhand, India
                    </p>
                  </div>
                </div>
              </div>

              {/* Center: Doctor Details & Checkmarks */}
              <div className="lg:col-span-5">
                <span className="eyebrow-cyan">MEET YOUR DENTIST</span>

                <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-white">
                  Our Dental Professional
                </h2>

                <p className="mt-1 text-sm font-semibold text-[#22e5e5]">
                  Patient-Focused Dental Consultation &amp; Oral Care
                </p>

                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  Visit Family Dental Care in Herbertpur to discuss your dental
                  concerns, understand available treatment options, and receive
                  gentle, evidence-based guidance for long-term oral health.
                </p>

                <ul className="mt-5 space-y-2.5 text-sm text-slate-200">
                  <li className="flex items-center gap-3">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#22e5e5] text-[#071013]">
                      <Check size={12} strokeWidth={3} />
                    </span>
                    <span>Patient-Focused &amp; Gentle Care</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#22e5e5] text-[#071013]">
                      <Check size={12} strokeWidth={3} />
                    </span>
                    <span>Clear Consultation &amp; Treatment Guidance</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#22e5e5] text-[#071013]">
                      <Check size={12} strokeWidth={3} />
                    </span>
                    <span>Committed to Modern, Hygienic Standards</span>
                  </li>
                </ul>

                <p className="mt-4 text-[11px] text-slate-400">
                  Doctor name, qualifications &amp; photograph updated upon clinic
                  confirmation.
                </p>
              </div>

              {/* Right: 3 Clinic Highlights (Matches Reference Right KPI Column) */}
              <div className="lg:col-span-3 flex flex-col justify-center gap-6 border-t lg:border-t-0 lg:border-l border-white/12 pt-6 lg:pt-0 lg:pl-8">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-[#22e5e5]">
                    <GraduationCap size={20} />
                  </div>
                  <div>
                    <div className="text-lg font-extrabold text-white">
                      Qualified Care
                    </div>
                    <div className="text-xs text-slate-400">
                      Professional Dental Assessment
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-[#22e5e5]">
                    <Users size={20} />
                  </div>
                  <div>
                    <div className="text-lg font-extrabold text-white">
                      All Ages Welcome
                    </div>
                    <div className="text-xs text-slate-400">
                      Children, Adults &amp; Seniors
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-[#22e5e5]">
                    <CalendarDays size={20} />
                  </div>
                  <div>
                    <div className="text-lg font-extrabold text-white">
                      Easy Booking
                    </div>
                    <div className="text-xs text-slate-400">
                      Direct Call &amp; WhatsApp Support
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            5. PATIENT STORIES / REVIEWS (White Band with Carousel Arrows)
        ====================================================================== */}
        <section id="reviews" className="bg-white py-16 md:py-20">
          <div className="clinic-container">
            <div className="relative flex flex-col items-center text-center">
              <span className="eyebrow-teal">PATIENT STORIES</span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0c1b22]">
                What Our <span className="text-[#0b8799]">Patients Say</span>
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-[#5b6f78] max-w-lg">
                Your experience matters to us. Every patient&apos;s comfort and
                confidence is at the heart of our clinic.
              </p>

              {/* Carousel Navigation Arrows (Matches Reference Top-Right Controls) */}
              <div className="mt-5 sm:mt-0 sm:absolute sm:right-0 sm:bottom-1 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setReviewIndex(
                      (prev) =>
                        (prev - 1 + PATIENT_STORIES.length) % PATIENT_STORIES.length
                    )
                  }
                  aria-label="Previous patient story"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#dce7eb] bg-white text-slate-600 transition hover:border-[#22e5e5] hover:text-[#0b8799]"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setReviewIndex((prev) => (prev + 1) % PATIENT_STORIES.length)
                  }
                  aria-label="Next patient story"
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#22e5e5] text-[#071013] transition hover:bg-[#12cfcf]"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>

            {/* 3 Testimonial Cards */}
            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
              {visibleReviews.map((review) => (
                <article
                  key={review.name}
                  className="rounded-2xl border border-[#e3ecee] bg-[#f7fbfc] p-6 flex flex-col justify-between shadow-[0_6px_22px_rgba(12,27,34,0.03)]"
                >
                  <div>
                    <div className="text-3xl font-serif font-black text-[#12b8c7] leading-none mb-2">
                      “
                    </div>
                    <p className="text-sm leading-relaxed text-[#43565f]">
                      {review.quote}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#e3ecee] flex items-center gap-3">
                    <div
                      style={{ backgroundColor: review.badgeBg }}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-extrabold text-[#0c1b22]"
                    >
                      {review.initials}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#0c1b22]">
                        {review.name}
                      </p>
                      <p className="text-[11px] text-[#5b6f78]">{review.tag}</p>
                      <div
                        className="mt-0.5 text-xs tracking-wider text-amber-400"
                        aria-label="5 stars"
                      >
                        ★★★★★
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <p className="mt-6 text-center text-xs text-slate-400">
              Sample patient feedback shown. Verified Google reviews and patient
              ratings are displayed with patient consent.
            </p>
          </div>
        </section>

        {/* =====================================================================
            6. FAQ ACCORDION (Clean Soft Porcelain Band)
        ====================================================================== */}
        <section id="faq" className="bg-[#f5f9fa] border-t border-[#e3ecee] py-16 md:py-20">
          <div className="clinic-container">
            <div className="mx-auto max-w-2xl text-center">
              <span className="eyebrow-teal">FREQUENTLY ASKED QUESTIONS</span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0c1b22]">
                Got Questions?{" "}
                <span className="text-[#0b8799]">We Can Help.</span>
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#5b6f78]">
                Find quick answers to common questions about appointments,
                treatments, and visiting our Herbertpur clinic.
              </p>
            </div>

            <div className="mx-auto mt-10 max-w-3xl rounded-3xl border border-[#e3ecee] bg-white px-6 sm:px-8 shadow-sm">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.question}
                    className="border-b last:border-b-0 border-[#e3ecee]"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left"
                    >
                      <span className="text-sm sm:text-base font-bold text-[#0c1b22]">
                        {item.question}
                      </span>
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition ${
                          isOpen
                            ? "rotate-180 bg-[#22e5e5] text-[#071013]"
                            : "bg-[#eef7f8] text-[#0b8799]"
                        }`}
                      >
                        <ChevronDown size={18} />
                      </span>
                    </button>

                    {isOpen && (
                      <p className="pb-5 text-sm leading-relaxed text-[#5b6f78]">
                        {item.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* =====================================================================
            7. SCHEDULE YOUR APPOINTMENT TODAY (Dark Obsidian Band + White Form Card)
        ====================================================================== */}
        <section
          id="appointment"
          className="relative bg-[#071013] text-white py-16 md:py-24 overflow-hidden"
        >
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 26% 58%, rgba(16, 132, 148, 0.34) 0%, rgba(7, 16, 19, 0.88) 56%, #071013 100%)",
            }}
          />

          <div className="relative z-10 clinic-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left Side: Heading + Glowing Tooth + Direct Phone Card */}
              <div className="lg:col-span-5">
                <span className="eyebrow-cyan">BOOK YOUR VISIT</span>

                <h2 className="mt-2 text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.12] tracking-tight text-white">
                  Schedule Your
                  <br />
                  Appointment <span className="text-[#22e5e5]">Today</span>
                </h2>

                <p className="mt-4 text-sm leading-relaxed text-slate-300 max-w-sm">
                  Take the first step toward a healthier, brighter smile. Fill in
                  your details to send your appointment request via WhatsApp.
                </p>

                <div className="mt-7 flex items-center gap-4">
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-[#0c242b]/85 border border-cyan-400/25 shadow-[0_0_40px_rgba(34,229,229,0.18)]">
                    <ToothLogo className="w-12 h-12 text-[#22e5e5] drop-shadow-[0_0_12px_rgba(34,229,229,0.85)]" />
                  </div>

                  <div className="rounded-2xl border border-white/12 bg-white/5 px-4 py-3.5">
                    <p className="text-xs text-slate-400">Prefer calling directly?</p>
                    <a
                      href="tel:+918057513449"
                      className="mt-0.5 inline-flex items-center gap-2 text-base font-extrabold text-[#22e5e5] hover:underline"
                    >
                      <Phone size={16} />
                      +91 80575 13449
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Side: Crisp White Appointment Form Card (Matches Reference) */}
              <div className="lg:col-span-7">
                <div className="rounded-3xl bg-white text-[#0c1b22] p-6 sm:p-8 shadow-[0_24px_60px_rgba(0,0,0,0.45)] max-w-xl ml-auto">
                  <div className="flex items-center gap-2.5 mb-6">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#e6f7f9] text-[#0b8799]">
                      <CalendarDays size={20} />
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-extrabold text-[#0c1b22]">
                        Book an Appointment
                      </h3>
                      <p className="text-xs text-[#5b6f78]">
                        Continues directly in WhatsApp for quick confirmation
                      </p>
                    </div>
                  </div>

                  <form onSubmit={handleBookingSubmit} className="space-y-4">
                    {/* Row 1: Full Name + Phone Number */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="sr-only" htmlFor="patient-name">
                          Full Name
                        </label>
                        <div className="relative">
                          <User
                            size={16}
                            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                          />
                          <input
                            id="patient-name"
                            type="text"
                            required
                            minLength={2}
                            maxLength={80}
                            placeholder="Full Name *"
                            value={form.name}
                            onChange={(e) =>
                              setForm({ ...form, name: e.target.value })
                            }
                            className="clinical-input pl-10 pr-4 py-3 text-sm"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="sr-only" htmlFor="patient-phone">
                          10-Digit Mobile Number
                        </label>
                        <div className="relative">
                          <Phone
                            size={16}
                            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                          />
                          <input
                            id="patient-phone"
                            type="tel"
                            required
                            maxLength={10}
                            placeholder="10-Digit Mobile Number *"
                            value={form.phone}
                            onChange={(e) =>
                              setForm({
                                ...form,
                                phone: e.target.value
                                  .replace(/\D/g, "")
                                  .slice(0, 10),
                              })
                            }
                            className="clinical-input pl-10 pr-4 py-3 text-sm"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Row 2: Select Service + Preferred Date */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="sr-only" htmlFor="patient-service">
                          Select Service
                        </label>
                        <select
                          id="patient-service"
                          value={form.treatment}
                          onChange={(e) =>
                            setForm({ ...form, treatment: e.target.value })
                          }
                          className="clinical-input px-3.5 py-3 text-sm"
                        >
                          <option value="">Select Service</option>
                          <option value="General Dental Checkup">
                            General Dental Checkup
                          </option>
                          <option value="Tooth Pain">Tooth Pain</option>
                          <option value="Teeth Cleaning">Teeth Cleaning</option>
                          <option value="Root Canal Enquiry">
                            Root Canal Enquiry
                          </option>
                          <option value="Braces and Orthodontics">
                            Braces and Orthodontics
                          </option>
                          <option value="Crowns and Bridges">
                            Crowns and Bridges
                          </option>
                          <option value="Other Dental Concern">
                            Other Dental Concern
                          </option>
                        </select>
                      </div>

                      <div>
                        <label className="sr-only" htmlFor="patient-date">
                          Preferred Date
                        </label>
                        <input
                          id="patient-date"
                          type="date"
                          required
                          value={form.date}
                          onChange={(e) =>
                            setForm({ ...form, date: e.target.value })
                          }
                          className="clinical-input px-3.5 py-3 text-sm"
                        />
                      </div>
                    </div>

                    {/* Row 3: Optional Notes */}
                    <div className="relative">
                      <MessageSquare
                        size={16}
                        className="pointer-events-none absolute left-3.5 top-3.5 text-slate-400"
                      />
                      <textarea
                        rows={2}
                        maxLength={500}
                        placeholder="Additional message or dental concern (optional)"
                        value={form.message}
                        onChange={(e) =>
                          setForm({ ...form, message: e.target.value })
                        }
                        className="clinical-input pl-10 pr-4 py-2.5 text-sm resize-none"
                      />
                    </div>

                    {error && (
                      <p role="alert" className="text-xs font-semibold text-red-600">
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="btn-cyan w-full py-3.5 text-sm font-extrabold"
                    >
                      <span>Book Appointment</span>
                      <Send size={16} />
                    </button>

                    <p className="flex items-start gap-2 text-[11px] leading-4 text-slate-400">
                      <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-[#0b8799]" />
                      <span>
                        Your request opens in WhatsApp. Please avoid sharing
                        sensitive medical records here. Appointment time is
                        confirmed by the clinic.
                      </span>
                    </p>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            8. CLINIC LOCATION & CONTACT (Clean White Band + Live Herbertpur Map)
        ====================================================================== */}
        <section id="contact" className="bg-white py-16 md:py-20">
          <div className="clinic-container">
            <div className="mx-auto max-w-2xl text-center">
              <span className="eyebrow-teal">VISIT OUR CLINIC</span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0c1b22]">
                We&apos;re Here to{" "}
                <span className="text-[#0b8799]">Help You Smile</span>
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#5b6f78]">
                Get directions, call the clinic, or connect on WhatsApp in
                Herbertpur, Uttarakhand.
              </p>
            </div>

            <div className="mt-10 grid gap-8 lg:grid-cols-2">
              {/* Contact Cards */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#e3ecee] bg-[#f7fbfc] p-5 sm:col-span-2">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e6f7f9] text-[#0b8799]">
                      <MapPin size={22} />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#0c1b22]">
                        Clinic Address
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#5b6f78]">
                        Ambala-Dehradun Road, near Punjab &amp; Sind Bank Lane,
                        Herbertpur, Uttarakhand 248142, India
                      </p>
                      <a
                        href="https://www.google.com/maps/search/?api=1&query=Family+Dental+Care+Herbertpur"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-bold text-[#0b8799] hover:underline"
                      >
                        Get Directions
                        <Navigation size={14} />
                      </a>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#e3ecee] bg-[#f7fbfc] p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e6f7f9] text-[#0b8799]">
                    <Phone size={20} />
                  </div>
                  <h3 className="mt-3 text-sm font-bold text-[#0c1b22]">
                    Call the Clinic
                  </h3>
                  <a
                    href="tel:+918057513449"
                    className="mt-1.5 inline-block text-sm font-extrabold text-[#0b8799] hover:underline"
                  >
                    +91 80575 13449
                  </a>
                </div>

                <div className="rounded-2xl border border-[#e3ecee] bg-[#f7fbfc] p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e6f7f9] text-[#0b8799]">
                    <Mail size={20} />
                  </div>
                  <h3 className="mt-3 text-sm font-bold text-[#0c1b22]">
                    Email Enquiries
                  </h3>
                  <a
                    href="mailto:dribu80@gmail.com"
                    className="mt-1.5 inline-block break-all text-sm font-bold text-[#0b8799] hover:underline"
                  >
                    dribu80@gmail.com
                  </a>
                </div>

                <div className="rounded-2xl border border-[#e3ecee] bg-[#f7fbfc] p-5 sm:col-span-2">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e6f7f9] text-[#0b8799]">
                      <Clock size={20} />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#0c1b22]">
                        Clinic Timings
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-[#5b6f78]">
                        Please call or message the clinic to confirm current
                        opening hours before visiting.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Live Embedded Google Map */}
              <div className="flex flex-col overflow-hidden rounded-3xl border border-[#dce7eb] bg-[#f7fbfc] shadow-sm">
                <iframe
                  title="Family Dental Care location in Herbertpur"
                  src="https://www.google.com/maps?q=Family%20Dental%20Care%20Herbertpur%20Uttarakhand&output=embed"
                  width="100%"
                  height="320"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
                <div className="flex flex-wrap items-center justify-between gap-4 p-5 bg-white border-t border-[#e3ecee]">
                  <div>
                    <p className="text-sm font-bold text-[#0c1b22]">
                      Family Dental Care
                    </p>
                    <p className="text-xs text-[#5b6f78]">
                      Herbertpur, Uttarakhand 248142
                    </p>
                  </div>

                  <a
                    href="https://wa.me/918057513449"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-cyan px-4 py-2 text-xs"
                  >
                    <MessageCircle size={15} />
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* =====================================================================
          9. DARK OBSIDIAN FOOTER
      ====================================================================== */}
      <footer className="bg-[#071013] text-white border-t border-white/10">
        <div className="clinic-container grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2">
            <Link href="#home" className="inline-flex items-center gap-3">
              <ToothLogo className="w-8 h-8 text-[#22e5e5]" />
              <div>
                <p className="text-lg font-extrabold text-white">
                  Family<span className="text-[#22e5e5]">Dental</span>
                </p>
                <p className="text-[10px] font-semibold tracking-[0.22em] text-slate-400 uppercase">
                  HERBERTPUR • UTTARAKHAND
                </p>
              </div>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Explore dental care options, learn about oral health, and book
              your visit at Family Dental Care in Herbertpur, Uttarakhand.
            </p>

            <a href="#appointment" className="btn-cyan mt-6 px-5 py-2.5 text-xs">
              <span>Request Appointment</span>
              <ArrowRight size={15} />
            </a>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>
                <a href="#home" className="hover:text-[#22e5e5] transition">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#22e5e5] transition">
                  About Us
                </a>
              </li>
              <li>
                <a href="#treatments" className="hover:text-[#22e5e5] transition">
                  Services &amp; Treatments
                </a>
              </li>
              <li>
                <a href="#doctors" className="hover:text-[#22e5e5] transition">
                  Our Dentist
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-[#22e5e5] transition">
                  Patient Stories
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#22e5e5] transition">
                  FAQs
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#22e5e5] transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Contact Information
            </h3>
            <div className="mt-4 space-y-4 text-sm text-slate-400">
              <div className="flex items-start gap-2.5">
                <MapPin size={17} className="mt-1 shrink-0 text-[#22e5e5]" />
                <span>
                  Ambala-Dehradun Road, near Punjab &amp; Sind Bank Lane,
                  Herbertpur, Uttarakhand 248142
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone size={16} className="shrink-0 text-[#22e5e5]" />
                <a
                  href="tel:+918057513449"
                  className="hover:text-[#22e5e5] transition"
                >
                  +91 80575 13449
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail size={16} className="shrink-0 text-[#22e5e5]" />
                <a
                  href="mailto:dribu80@gmail.com"
                  className="break-all hover:text-[#22e5e5] transition"
                >
                  dribu80@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="clinic-container flex flex-col sm:flex-row items-center justify-between gap-3 py-5 text-xs text-slate-400">
            <p>© 2026 Family Dental Care, Herbertpur. All rights reserved.</p>
            <p className="flex items-center gap-1">
              Made with <Heart size={13} className="fill-current text-rose-400" />{" "}
              for healthier smiles.
            </p>
          </div>
        </div>
      </footer>

      {/* =====================================================================
          10. CLINIC TOUR MODAL (Triggered by "Watch Clinic Tour" Hero Button)
      ====================================================================== */}
      {tourOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Clinic Tour"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
        >
          <div className="w-full max-w-lg rounded-3xl border border-white/15 bg-[#0d1d22] p-6 text-white shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ToothLogo className="w-6 h-6 text-[#22e5e5]" />
                <h3 className="text-base font-extrabold text-white">
                  Family Dental Care — Clinic Preview
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setTourOpen(false)}
                aria-label="Close modal"
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20"
              >
                <X size={16} />
              </button>
            </div>

            <div className="overflow-hidden rounded-2xl border border-white/10">
              <img
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1000&q=85"
                alt="Clinic treatment room preview"
                className="h-56 w-full object-cover"
              />
            </div>

            <p className="text-xs sm:text-sm leading-relaxed text-slate-300">
              Experience clean, modern dental care in Herbertpur with patient-first
              consultations, sterile treatment protocols, and gentle procedures for
              the entire family.
            </p>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setTourOpen(false)}
                className="btn-dark-glass px-4 py-2 text-xs"
              >
                Close
              </button>
              <a
                href="#appointment"
                onClick={() => setTourOpen(false)}
                className="btn-cyan px-5 py-2 text-xs"
              >
                Book Appointment
                <ArrowRight size={14} />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}