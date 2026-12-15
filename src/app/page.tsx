
"use client";

import {
  useEffect,
  useState,
  type FormEvent,
  type SyntheticEvent,
} from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  Clock,
  HeartHandshake,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Users,
  User,
  Mail,
  Send,
  ClipboardCheck,
  Smile,
  Activity,
  AlignCenter,
  Award,
  ExternalLink,
  Navigation,
} from "lucide-react";

const CLINIC_PHONE = "+918057513449";
const CLINIC_PHONE_DISPLAY = "+91 80575 13449";
const CLINIC_WHATSAPP = "918057513449";
const CLINIC_EMAIL = "dribu80@gmail.com";
const CLINIC_TIME_ZONE = "Asia/Kolkata";

function applyFallbackImage(
  event: SyntheticEvent<HTMLImageElement>,
  fallbackUrl: string
) {
  const img = event.currentTarget;

  if (img.dataset.fallbackApplied) return;

  img.dataset.fallbackApplied = "true";
  img.src = fallbackUrl;
}

function getIndiaDate(offsetDays = 0) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: CLINIC_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const year = Number(parts.find((part) => part.type === "year")?.value);
  const month = Number(parts.find((part) => part.type === "month")?.value);
  const day = Number(parts.find((part) => part.type === "day")?.value);

  const date = new Date(Date.UTC(year, month - 1, day + offsetDays));

  return date.toISOString().split("T")[0];
}

const dentalSchema = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: "Family Dental Care – Implant & Orthodontic Center",
  telephone: "+91-80575-13449",
  email: "dribu80@gmail.com",
  url: "https://familydentalcareherbertpur.in",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Dehradun Road, near Punjab & Sind Bank",
    addressLocality: "Herbertpur",
    addressRegion: "Uttarakhand",
    postalCode: "248142",
    addressCountry: "IN",
  },
  employee: [
    {
      "@type": "Physician",
      name: "Dr. Ibrahim",
      jobTitle: "Dental Surgeon",
    },
    {
      "@type": "Physician",
      name: "Dr. Ishrat Jahan",
      jobTitle: "Dental Surgeon",
    },
  ],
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
        "Sunday",
      ],
      opens: "09:30",
      closes: "14:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "15:00",
      closes: "17:00",
    },
  ],
};

const TREATMENT_CATEGORIES = [
  {
    category: "General Dentistry",
    services: [
      "Dental Checkup",
      "Dental Fillings",
      "Toothache Treatment",
      "Dental X-Ray",
      "Emergency Dental Care",
    ],
  },
  {
    category: "Teeth Cleaning & Preventive Care",
    services: [
      "Teeth Cleaning (Scaling)",
      "Teeth Polishing",
      "Fluoride Treatment",
      "Dental Sealants",
    ],
  },
  {
    category: "Root Canal & Restorative Dentistry",
    services: [
      "Root Canal Treatment (RCT)",
      "Re-Root Canal Treatment",
      "Dental Crowns",
      "Dental Bridges",
      "Tooth Restoration",
    ],
  },
  {
    category: "Cosmetic Dentistry",
    services: [
      "Teeth Whitening",
      "Smile Designing",
      "Dental Veneers",
      "Composite Bonding",
    ],
  },
  {
    category: "Braces & Orthodontic Treatment",
    services: [
      "Metal Braces",
      "Ceramic Braces",
      "Clear Aligners",
      "Bite Correction",
      "Retainers",
    ],
  },
  {
    category: "Dental Implants",
    services: [
      "Single Tooth Implant",
      "Multiple Dental Implants",
      "Full Mouth Implants",
      "Implant-Supported Crowns",
    ],
  },
  {
    category: "Tooth Extraction & Oral Surgery",
    services: [
      "Tooth Extraction",
      "Wisdom Tooth Removal",
      "Surgical Tooth Extraction",
      "Impacted Tooth Removal",
    ],
  },
  {
    category: "Children's Dentistry",
    services: [
      "Kids Dental Checkup",
      "Milk Tooth Treatment",
      "Fluoride Application",
      "Space Maintainers",
    ],
  },
  {
    category: "Gum Treatment",
    services: [
      "Gum Disease Treatment",
      "Bleeding Gums Treatment",
      "Deep Teeth Cleaning",
      "Scaling & Root Planing",
    ],
  },
  {
    category: "Dentures & Artificial Teeth",
    services: [
      "Complete Dentures",
      "Partial Dentures",
      "Flexible Dentures",
      "Denture Repair",
      "Full Mouth Rehabilitation",
    ],
  },
];

const FEATURED_SERVICES = [
  {
    icon: Stethoscope,
    title: "General Dentistry",
    treatment: "Dental Checkup",
    tag: "Routine & Pain Relief",
    image: "/images/treatments/general-dentistry.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=80",
    imageAlt: "General dental checkup and oral examination",
    description:
      "Oral examinations, dental fillings, dental X-rays, and toothache treatment.",
    color: "bg-cyan-50 text-cyan-700 border-cyan-100",
  },
  {
    icon: Sparkles,
    title: "Teeth Cleaning",
    treatment: "Teeth Cleaning (Scaling)",
    tag: "Preventive Care",
    image: "/images/treatments/teeth-cleaning.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Dental teeth cleaning",
    description:
      "Teeth cleaning, polishing, and preventive dental care.",
    color: "bg-teal-50 text-teal-700 border-teal-100",
  },
  {
    icon: ShieldCheck,
    title: "Root Canal Treatment",
    treatment: "Root Canal Treatment (RCT)",
    tag: "Restorative Care",
    image: "/images/treatments/root-canal.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Dental treatment",
    description:
      "Root canal treatment and restorative dental procedures.",
    color: "bg-sky-50 text-sky-700 border-sky-100",
  },
  {
    icon: AlignCenter,
    title: "Braces & Orthodontics",
    treatment: "Metal Braces",
    tag: "Orthodontic Care",
    image: "/images/treatments/braces.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Orthodontic braces",
    description:
      "Metal braces, ceramic braces, and clear aligners.",
    color: "bg-indigo-50 text-indigo-700 border-indigo-100",
  },
  {
    icon: Smile,
    title: "Cosmetic Dentistry",
    treatment: "Teeth Whitening",
    tag: "Smile Enhancement",
    image: "/images/treatments/cosmetic-dentistry.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Cosmetic dental care",
    description:
      "Teeth whitening, veneers, and smile designing.",
    color: "bg-rose-50 text-rose-700 border-rose-100",
  },
  {
    icon: Activity,
    title: "Dental Implants",
    treatment: "Single Tooth Implant",
    tag: "Tooth Replacement",
    image: "/images/treatments/dental-implants.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Dental implant treatment",
    description:
      "Single, multiple, and full-mouth dental implant treatment options.",
    color: "bg-amber-50 text-amber-700 border-amber-100",
  },
];

const WHY_CHOOSE_FEATURES = [
  {
    icon: HeartHandshake,
    title: "Patient-First Approach",
    description:
      "Consultations designed to help children, adults, and seniors discuss their dental concerns.",
  },
  {
    icon: ShieldCheck,
    title: "Clear Treatment Guidance",
    description:
      "Understand your diagnosis, available procedures, and treatment options.",
  },
  {
    icon: ClipboardCheck,
    title: "Qualified Dental Doctors",
    description:
      "Consult Dr. Ibrahim (BDS, MDS) and Dr. Ishrat Jahan (BDS).",
  },
  {
    icon: Sparkles,
    title: "Dental Care Under One Roof",
    description:
      "Explore a range of general, preventive, restorative, and orthodontic treatments.",
  },
];

const GALLERY_HIGHLIGHTS = [
  {
    title: "Dental Treatment Room",
    subtitle: "A look at the dental care environment",
    image: "/images/gallery/images/operatory.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Patient Consultation",
    subtitle: "Discussing dental concerns and treatment options",
    image: "/images/gallery/images/consultation.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Dental Care",
    subtitle: "Implant and orthodontic treatment options",
    image: "/images/gallery/images/implant-setup.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=900&q=80",
  },
];

const FAQ_ITEMS = [
  {
    question: "How can I request a dental appointment?",
    answer:
      "Submit the appointment request form on this page. It will open WhatsApp with your details so you can send your request to our clinic. You can also call us at +91 80575 13449.",
  },
  {
    question: "What are the clinic opening hours?",
    answer:
      "Family Dental Care is open Monday through Sunday, from 9:30 AM to 5:00 PM, with a lunch break between 2:00 PM and 3:00 PM.",
  },
  {
    question: "What dental treatments are available?",
    answer:
      "Our treatment catalogue includes general dentistry, teeth cleaning, root canal treatment, cosmetic dentistry, braces, dental implants, tooth extraction, children's dentistry, gum treatment, and dentures.",
  },
  {
    question: "Where is Family Dental Care located?",
    answer:
      "We are located on Dehradun Road, near Punjab & Sind Bank, Herbertpur, Uttarakhand 248142, India.",
  },
  {
    question: "Who are the doctors at Family Dental Care?",
    answer:
      "Our doctors are Dr. Ibrahim (BDS, MDS) and Dr. Ishrat Jahan (BDS).",
  },
  {
    question: "Is the clinic open on Sundays?",
    answer:
      "Yes. The clinic operates all seven days, including Sundays, from 9:30 AM to 5:00 PM, with a lunch break from 2:00 PM to 3:00 PM.",
  },
  {
    question: "How can I contact the clinic?",
    answer:
      "You can call +91 80575 13449 or email dribu80@gmail.com.",
  },
];

type ClinicStatus = {
  label: string;
  sublabel: string;
  isOpen: boolean;
};

function getClinicStatus(): ClinicStatus {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: CLINIC_TIME_ZONE,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());

  const hours = Number(parts.find((part) => part.type === "hour")?.value);
  const minutesPart = Number(
    parts.find((part) => part.type === "minute")?.value
  );

  const minutes = hours * 60 + minutesPart;

  const morningOpen = 9 * 60 + 30;
  const lunchStart = 14 * 60;
  const afternoonOpen = 15 * 60;
  const eveningClose = 17 * 60;

  if (minutes >= morningOpen && minutes < lunchStart) {
    return {
      label: "Open Now",
      sublabel: "Morning Session · Closes 2:00 PM",
      isOpen: true,
    };
  }

  if (minutes >= lunchStart && minutes < afternoonOpen) {
    return {
      label: "Lunch Break",
      sublabel: "Reopens at 3:00 PM Today",
      isOpen: false,
    };
  }

  if (minutes >= afternoonOpen && minutes < eveningClose) {
    return {
      label: "Open Now",
      sublabel: "Afternoon Session · Closes 5:00 PM",
      isOpen: true,
    };
  }

  return {
    label: "Closed Now",
    sublabel: "Opens 9:30 AM (Open 7 Days)",
    isOpen: false,
  };
}

export default function Home() {
  const [todayDate, setTodayDate] = useState("");
  const [tomorrowDate, setTomorrowDate] = useState("");
  const [clinicStatus, setClinicStatus] = useState<ClinicStatus | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    treatment: "",
    doctor: "",
    date: "",
    preferredTime: "",
    message: "",
  });

  const [error, setError] = useState("");

  useEffect(() => {
    const updateClinicInformation = () => {
      setTodayDate(getIndiaDate());
      setTomorrowDate(getIndiaDate(1));
      setClinicStatus(getClinicStatus());
    };

    updateClinicInformation();

    const interval = window.setInterval(updateClinicInformation, 60000);

    return () => window.clearInterval(interval);
  }, []);

  function handleSelectTreatment(treatment: string, doctor = "") {
    setForm((previous) => ({
      ...previous,
      treatment,
      doctor: doctor || previous.doctor,
    }));

    document.getElementById("appointment")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  function handleBookingSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (form.name.trim().length < 2) {
      setError("Please enter the patient's full name.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    if (!form.date || !todayDate || form.date < todayDate) {
      setError("Please select today or a future appointment date.");
      return;
    }

    if (!form.preferredTime) {
      setError("Please select your preferred time window.");
      return;
    }

    const message = `Hello Family Dental Care,

I would like to request a dental appointment.

*Patient Name:* ${form.name.trim()}
*Mobile:* ${form.phone}
*Treatment:* ${form.treatment || "General Dental Enquiry"}
*Preferred Doctor:* ${form.doctor || "No preference"}
*Preferred Date:* ${form.date}
*Preferred Time:* ${form.preferredTime}

*Additional Note:*
${form.message.trim() || "None"}

Please confirm whether this date and time are available. Thank you.`;

    const whatsappUrl = `https://wa.me/${CLINIC_WHATSAPP}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(dentalSchema),
        }}
      />

      {/* HERO SECTION */}
      <section
        id="home"
        className="relative isolate overflow-hidden bg-[#071013] text-white"
      >
        <div
          className="absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(circle at 78% 35%, rgba(16,132,148,0.36), transparent 40%), radial-gradient(circle at 12% 82%, rgba(34,229,229,0.12), transparent 36%)",
          }}
        />

        <div className="absolute inset-y-0 right-0 -z-10 hidden w-[56%] md:block">
          <img
            src="/images/hero-clinic.jpg"
            alt="Dental treatment room"
            onError={(event) =>
              applyFallbackImage(
                event,
                "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1400&q=85"
              )
            }
            className="h-full w-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071013] via-[#071013]/75 to-[#071013]/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071013] via-transparent to-[#071013]/30" />
        </div>

        <div className="clinic-container relative grid min-w-0 items-center gap-10 py-14 sm:gap-12 sm:py-16 md:min-h-[650px] md:grid-cols-12 md:py-20">
          <div className="min-w-0 max-w-2xl md:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="eyebrow-cyan">
                FAMILY DENTAL CARE · HERBERTPUR
              </span>

              {clinicStatus && (
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold text-slate-200 backdrop-blur-sm">
                  <span
                    className={`h-2 w-2 shrink-0 rounded-full ${
                      clinicStatus.isOpen
                        ? "animate-pulse bg-emerald-400"
                        : "bg-amber-400"
                    }`}
                  />
                  {clinicStatus.label}
                </span>
              )}
            </div>

            <h1 className="mt-5 break-words text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-[62px]">
              Smile, Our
              <span className="block text-[#22e5e5]">Priority.</span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
              Advanced dental care with a gentle touch at{" "}
              <strong className="font-semibold text-white">
                Implant &amp; Orthodontic Center, Herbertpur
              </strong>
              . Personalized dental care for children, adults, and families.
            </p>

            <div className="mt-8 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap">
              <a
                href="#appointment"
                className="btn-cyan inline-flex min-h-12 w-full justify-center px-6 py-3.5 text-sm shadow-lg shadow-cyan-500/20 min-[420px]:w-auto"
              >
                Book Appointment
                <ArrowRight size={17} />
              </a>

              <a
                href={`tel:${CLINIC_PHONE}`}
                className="btn-dark-glass inline-flex min-h-12 w-full justify-center px-6 py-3.5 text-sm min-[420px]:w-auto"
              >
                <Phone size={16} className="text-[#22e5e5]" />
                {CLINIC_PHONE_DISPLAY}
              </a>
            </div>

            <div className="mt-10 grid max-w-lg grid-cols-1 gap-5 border-t border-white/10 pt-6 min-[420px]:grid-cols-3 min-[420px]:gap-3 sm:mt-11 sm:gap-4">
              <div className="flex items-center gap-3 min-[420px]:block">
                <Award className="shrink-0 text-[#22e5e5] min-[420px]:mb-1.5" size={22} />
                <div>
                  <p className="text-xs font-bold text-white">BDS &amp; MDS Doctors</p>
                  <p className="mt-0.5 text-[11px] text-slate-400">
                    Qualified dental doctors
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 min-[420px]:block">
                <Sparkles className="shrink-0 text-[#22e5e5] min-[420px]:mb-1.5" size={22} />
                <div>
                  <p className="text-xs font-bold text-white">44+ Treatments</p>
                  <p className="mt-0.5 text-[11px] text-slate-400">
                    Multiple treatment options
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 min-[420px]:block">
                <Users className="shrink-0 text-[#22e5e5] min-[420px]:mb-1.5" size={22} />
                <div>
                  <p className="text-xs font-bold text-white">Open 7 Days</p>
                  <p className="mt-0.5 text-[11px] text-slate-400">
                    Monday – Sunday
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="hidden min-w-0 items-center justify-end md:col-span-5 md:flex">
            <div className="w-full max-w-sm rounded-3xl border border-cyan-300/20 bg-[#0c2026]/85 p-6 shadow-2xl backdrop-blur-xl lg:p-7">
              <div className="flex items-center justify-between gap-3">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-cyan-300/25 bg-cyan-300/10 text-[#22e5e5]">
                  <Smile size={32} />
                </div>
                <span className="rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 text-center text-[11px] font-bold text-[#22e5e5]">
                  7 DAYS OPEN
                </span>
              </div>

              <p className="mt-5 text-[11px] font-bold tracking-[0.18em] text-[#22e5e5]">
                IMPLANT &amp; ORTHODONTIC CENTER
              </p>

              <h2 className="mt-2 text-2xl font-extrabold leading-snug">
                Complete Dental Care Under One Roof
              </h2>

              <p className="mt-2.5 text-sm leading-6 text-slate-300">
                Dehradun Road, near Punjab &amp; Sind Bank, Herbertpur.
              </p>

              <div className="mt-5 space-y-3 rounded-2xl border border-white/10 bg-black/25 p-3.5 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-1 text-slate-300">
                  <span>Morning Session</span>
                  <span className="font-bold text-white">9:30 AM – 2:00 PM</span>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-1 text-slate-300">
                  <span>Afternoon Session</span>
                  <span className="font-bold text-white">3:00 PM – 5:00 PM</span>
                </div>
              </div>

              <Link
                href="/treatments"
                className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#22e5e5] transition-all hover:gap-3"
              >
                Explore All 44 Treatments <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>

        {/* CLINIC INFORMATION */}
        <div className="border-t border-white/10 bg-white/[0.03]">
          <div className="clinic-container grid gap-5 py-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
            <div className="flex min-w-0 items-center gap-3">
              <Clock size={20} className="shrink-0 text-[#22e5e5]" />
              <div className="min-w-0">
                <p className="text-xs font-bold text-white">
                  {clinicStatus ? clinicStatus.label : "Clinic Hours"}
                </p>
                <p className="text-xs leading-5 text-slate-400">
                  {clinicStatus
                    ? clinicStatus.sublabel
                    : "9:30 AM – 5:00 PM (Lunch 2–3 PM)"}
                </p>
              </div>
            </div>

            <div className="flex min-w-0 items-center gap-3">
              <CalendarDays size={20} className="shrink-0 text-[#22e5e5]" />
              <div className="min-w-0">
                <p className="text-xs font-bold text-white">
                  Open All Seven Days
                </p>
                <p className="text-xs leading-5 text-slate-400">
                  Monday – Sunday
                </p>
              </div>
            </div>

            <div className="flex min-w-0 items-center gap-3 sm:col-span-2 lg:col-span-1">
              <MapPin size={20} className="shrink-0 text-[#22e5e5]" />
              <div className="min-w-0">
                <p className="text-xs font-bold text-white">
                  Dehradun Road, Herbertpur
                </p>
                <p className="text-xs leading-5 text-slate-400">
                  Near Punjab &amp; Sind Bank, 248142
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED TREATMENTS */}
      <section id="treatments" className="bg-white py-14 sm:py-16 md:py-22">
        <div className="clinic-container min-w-0">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow-teal">OUR DENTAL SERVICES</span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0c1b22] sm:text-4xl">
              Complete Dental Care{" "}
              <span className="text-[#0b8799]">Under One Roof</span>
            </h2>
            <p className="mt-3.5 text-sm leading-7 text-[#5b6f78] sm:text-base">
              Select any treatment below to pre-fill your appointment request.
            </p>
          </div>

          <div className="mt-9 grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-11 lg:grid-cols-3">
            {FEATURED_SERVICES.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.title}
                  className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#e3ecee] bg-[#f7fbfc] transition-all duration-200 hover:-translate-y-1 hover:border-[#22b8c7] hover:bg-white hover:shadow-xl"
                >
                  <div className="relative h-48 w-full overflow-hidden bg-slate-100 sm:h-44">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      loading="lazy"
                      onError={(event) =>
                        applyFallbackImage(event, service.fallbackImage)
                      }
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="absolute right-3 top-3 max-w-[85%] rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-[#0c1b22] shadow-sm backdrop-blur-sm">
                      {service.tag}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex min-w-0 items-center gap-3">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${service.color}`}
                      >
                        <Icon size={20} />
                      </div>
                      <h3 className="min-w-0 break-words text-base font-bold text-[#0c1b22] sm:text-lg">
                        {service.title}
                      </h3>
                    </div>

                    <p className="mt-3 flex-1 text-sm leading-6 text-[#5b6f78]">
                      {service.description}
                    </p>

                    <button
                      type="button"
                      onClick={() => handleSelectTreatment(service.treatment)}
                      className="mt-5 inline-flex min-h-10 items-center gap-2 self-start text-left text-sm font-bold text-[#0b8799] transition-all group-hover:gap-3"
                    >
                      Book {service.title} <ArrowRight size={16} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-9 flex min-w-0 flex-col justify-between gap-4 rounded-2xl border border-[#dce9ec] bg-[#f5fafb] p-5 sm:mt-10 sm:p-6 lg:flex-row lg:items-center">
            <div className="min-w-0">
              <h3 className="font-bold text-[#0c1b22]">
                Looking for a specific dental treatment?
              </h3>
              <p className="mt-1 text-sm leading-6 text-[#5b6f78]">
                Explore all 44 services across our 10 treatment categories.
              </p>
            </div>
            <Link
              href="/treatments"
              className="btn-cyan inline-flex min-h-11 w-full shrink-0 justify-center px-5 py-3 text-sm sm:w-auto"
            >
              View All Treatments <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ABOUT AND WHY CHOOSE US */}
      <section
        id="about"
        className="border-y border-[#e3ecee] bg-[#f5f9fa] py-14 sm:py-16 md:py-22"
      >
        <div className="clinic-container grid min-w-0 items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <div className="relative min-w-0">
            <div className="overflow-hidden rounded-3xl border border-[#dce8ec] bg-white shadow-lg">
              <img
                src="/images/about-clinic.jpg"
                alt="Dental consultation"
                onError={(event) =>
                  applyFallbackImage(
                    event,
                    "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&q=85"
                  )
                }
                className="h-64 w-full object-cover sm:h-[380px] lg:h-[440px]"
              />
            </div>

            <div className="mt-4 rounded-2xl border border-[#e3ecee] bg-white p-4 shadow-lg sm:absolute sm:-bottom-5 sm:right-4 sm:mt-0 sm:max-w-[85%] sm:p-5">
              <p className="text-base font-extrabold text-[#0b8799]">
                Family Dental Care
              </p>
              <p className="mt-0.5 text-xs font-medium text-[#5b6f78]">
                Implant &amp; Orthodontic Center · Herbertpur
              </p>
            </div>
          </div>

          <div className="min-w-0">
            <span className="eyebrow-teal">ABOUT OUR CLINIC</span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0c1b22] sm:text-4xl">
              Dental Care That{" "}
              <span className="text-[#0b8799]">Starts With You</span>
            </h2>
            <p className="mt-5 text-sm leading-7 text-[#5b6f78] sm:text-base">
              Family Dental Care – Implant &amp; Orthodontic Center serves
              patients across Herbertpur, Vikasnagar, Paonta Sahib, and nearby
              towns. We provide dental consultations and treatment options for
              different dental needs.
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {WHY_CHOOSE_FEATURES.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="flex min-w-0 gap-3.5 rounded-2xl border border-[#e3ecee] bg-white p-4 shadow-sm"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e6f7f9] text-[#0b8799]">
                      <Icon size={20} />
                    </div>
                    <div className="min-w-0">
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

            <Link
              href="/about"
              className="mt-7 inline-flex min-h-10 items-center gap-2 text-sm font-bold text-[#0b8799] transition-all hover:gap-3"
            >
              Learn More About Our Clinic <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* DOCTORS */}
      <section
        id="doctors"
        className="relative overflow-hidden bg-[#071013] py-14 text-white sm:py-16 md:py-22"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 0%, rgba(16,132,148,0.26), transparent 55%)",
          }}
        />

        <div className="clinic-container relative min-w-0">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow-cyan">OUR DENTAL TEAM</span>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              Meet Our <span className="text-[#22e5e5]">Doctors</span>
            </h2>
            <p className="mt-3.5 text-sm leading-7 text-slate-300">
              Meet the dental doctors at Family Dental Care, Herbertpur.
            </p>
          </div>

          <div className="mx-auto mt-9 grid min-w-0 max-w-3xl gap-5 md:mt-10 md:grid-cols-2 md:gap-6">
            <article className="flex min-w-0 flex-col justify-between rounded-3xl border border-white/10 bg-white/[0.05] p-5 text-center backdrop-blur-sm sm:p-7">
              <div>
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-cyan-300/30 bg-cyan-300/10 text-[#22e5e5]">
                  <Stethoscope size={36} />
                </div>
                <h3 className="mt-5 text-xl font-extrabold">Dr. Ibrahim</h3>
                <p className="mt-1.5 inline-block rounded-full border border-cyan-300/25 bg-cyan-300/10 px-3 py-1 text-xs font-bold text-[#22e5e5]">
                  BDS, MDS
                </p>
              </div>

              <button
                type="button"
                onClick={() => handleSelectTreatment("", "Dr. Ibrahim")}
                className="mt-6 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-cyan-300/25 bg-cyan-300/10 px-4 py-2.5 text-xs font-bold text-[#22e5e5] transition-colors hover:bg-[#22e5e5] hover:text-[#071013]"
              >
                Book with Dr. Ibrahim <ArrowRight size={14} />
              </button>
            </article>

            <article className="flex min-w-0 flex-col justify-between rounded-3xl border border-white/10 bg-white/[0.05] p-5 text-center backdrop-blur-sm sm:p-7">
              <div>
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-cyan-300/30 bg-cyan-300/10 text-[#22e5e5]">
                  <Stethoscope size={36} />
                </div>
                <h3 className="mt-5 break-words text-xl font-extrabold">
                  Dr. Ishrat Jahan
                </h3>
                <p className="mt-1.5 inline-block rounded-full border border-cyan-300/25 bg-cyan-300/10 px-3 py-1 text-xs font-bold text-[#22e5e5]">
                  BDS
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  handleSelectTreatment("", "Dr. Ishrat Jahan")
                }
                className="mt-6 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-cyan-300/25 bg-cyan-300/10 px-4 py-2.5 text-xs font-bold text-[#22e5e5] transition-colors hover:bg-[#22e5e5] hover:text-[#071013]"
              >
                Book with Dr. Ishrat Jahan <ArrowRight size={14} />
              </button>
            </article>
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/doctors"
              className="inline-flex min-h-10 items-center gap-2 text-sm font-bold text-[#22e5e5] transition-all hover:gap-3"
            >
              View Full Doctor Profiles <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* GOOGLE REVIEWS */}
      <section id="reviews" className="bg-white py-14 sm:py-16 md:py-20">
        <div className="clinic-container min-w-0">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow-teal">PATIENT FEEDBACK</span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0c1b22] sm:text-4xl">
              What Our <span className="text-[#0b8799]">Patients Say</span>
            </h2>
            <p className="mt-3.5 text-sm leading-7 text-[#5b6f78]">
              Read patient reviews and find directions on our Google Maps
              listing.
            </p>
          </div>

          <div className="mx-auto mt-8 max-w-2xl rounded-3xl border border-[#e3ecee] bg-[#f7fbfc] p-5 text-center sm:mt-9 sm:p-10">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e6f7f9] text-[#0b8799]">
              <MessageCircle size={28} />
            </div>
            <h3 className="mt-5 text-xl font-extrabold text-[#0c1b22]">
              Your Experience Matters
            </h3>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-[#5b6f78]">
              Visit our Google Maps listing to check patient feedback or leave
              a review after your visit to Family Dental Care.
            </p>
            <div className="mt-6 flex justify-center">
              <a
                href="https://maps.app.goo.gl/FP9XAi5HY2YAALY39"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-cyan inline-flex min-h-11 w-full items-center justify-center gap-2 px-6 py-3 text-sm sm:w-auto"
              >
                Read Google Reviews <ExternalLink size={15} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY PREVIEW */}
      <section className="border-y border-[#e3ecee] bg-[#f5f9fa] py-14 sm:py-16 md:py-20">
        <div className="clinic-container min-w-0">
          <div className="flex min-w-0 flex-col justify-between gap-4 sm:flex-row sm:items-end sm:gap-5">
            <div className="min-w-0">
              <span className="eyebrow-teal">OUR GALLERY</span>
              <h2 className="mt-3 text-3xl font-extrabold text-[#0c1b22] sm:text-4xl">
                Inside{" "}
                <span className="text-[#0b8799]">Family Dental Care</span>
              </h2>
              <p className="mt-2.5 max-w-xl text-sm leading-7 text-[#5b6f78]">
                Explore images related to our dental care environment.
              </p>
            </div>

            <Link
              href="/gallery"
              className="inline-flex min-h-10 shrink-0 items-center gap-2 text-sm font-bold text-[#0b8799] transition-all hover:gap-3"
            >
              Visit Full Gallery <ArrowRight size={17} />
            </Link>
          </div>

          <div className="mt-8 grid min-w-0 gap-5 sm:mt-9 sm:grid-cols-2 lg:grid-cols-3">
            {GALLERY_HIGHLIGHTS.map((item) => (
              <div
                key={item.title}
                className="group min-w-0 overflow-hidden rounded-2xl border border-[#dce8ec] bg-white shadow-sm"
              >
                <div className="h-52 overflow-hidden bg-slate-100 sm:h-56">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    onError={(event) =>
                      applyFallbackImage(event, item.fallbackImage)
                    }
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-bold text-[#0c1b22]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-[#5b6f78]">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-white py-14 sm:py-16 md:py-20">
        <div className="clinic-container min-w-0">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow-teal">FREQUENTLY ASKED QUESTIONS</span>
            <h2 className="mt-3 text-3xl font-extrabold text-[#0c1b22] sm:text-4xl">
              Got Questions?{" "}
              <span className="text-[#0b8799]">We Can Help.</span>
            </h2>
            <p className="mt-3 text-sm leading-7 text-[#5b6f78]">
              Quick answers about appointments, timings, and treatments at our
              Herbertpur clinic.
            </p>
          </div>

          <div className="mx-auto mt-8 max-w-3xl rounded-3xl border border-[#e3ecee] bg-[#f7fbfc] px-4 sm:mt-10 sm:px-8">
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = openFaq === index;

              return (
                <div
                  key={item.question}
                  className="border-b border-[#e3ecee] last:border-0"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="flex min-h-14 w-full items-center justify-between gap-3 py-4 text-left sm:gap-4 sm:py-5"
                  >
                    <span className="min-w-0 text-sm font-bold leading-6 text-[#0c1b22] sm:text-base">
                      {item.question}
                    </span>
                    <ChevronDown
                      size={19}
                      className={`shrink-0 text-[#0b8799] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <p className="break-words pb-5 text-sm leading-7 text-[#5b6f78]">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* APPOINTMENT BOOKING */}
      <section
        id="appointment"
        className="relative scroll-mt-24 overflow-hidden bg-[#071013] py-14 text-white sm:py-16 md:py-24"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 20% 50%, rgba(16,132,148,0.30), transparent 45%)",
          }}
        />

        <div className="clinic-container relative grid min-w-0 items-start gap-9 lg:grid-cols-2 lg:items-center lg:gap-10">
          <div className="min-w-0">
            <span className="eyebrow-cyan">BOOK YOUR VISIT</span>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
              Ready to Take the First Step Towards a{" "}
              <span className="text-[#22e5e5]">Healthier Smile?</span>
            </h2>
            <p className="mt-5 max-w-lg text-sm leading-7 text-slate-300">
              Send your preferred date and treatment directly to Family Dental
              Care on WhatsApp. Our team will confirm availability.
            </p>

            <div className="mt-8 space-y-5">
              <div className="flex min-w-0 items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-300/20 bg-cyan-300/10 text-[#22e5e5]">
                  <Phone size={22} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-slate-400">
                    Direct Clinic Helpline
                  </p>
                  <a
                    href={`tel:${CLINIC_PHONE}`}
                    className="break-words text-base font-bold text-white hover:text-[#22e5e5]"
                  >
                    {CLINIC_PHONE_DISPLAY}
                  </a>
                </div>
              </div>

              <div className="flex min-w-0 items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-300/20 bg-cyan-300/10 text-[#22e5e5]">
                  <Clock size={22} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-slate-400">
                    Open All 7 Days (Mon – Sun)
                  </p>
                  <p className="break-words font-bold text-white">
                    9:30 AM – 2:00 PM &amp; 3:00 PM – 5:00 PM
                  </p>
                  <p className="text-xs text-slate-400">
                    Lunch break: 2:00 PM – 3:00 PM
                  </p>
                </div>
              </div>

              <div className="flex min-w-0 items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-300/20 bg-cyan-300/10 text-[#22e5e5]">
                  <MapPin size={22} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-slate-400">Clinic Location</p>
                  <p className="break-words font-bold text-white">
                    Dehradun Road, near Punjab &amp; Sind Bank
                  </p>
                  <p className="text-xs text-slate-400">
                    Herbertpur, Uttarakhand 248142
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* BOOKING CARD */}
          <div className="w-full min-w-0 rounded-3xl bg-white p-4 text-[#0c1b22] shadow-2xl sm:p-7 lg:p-8">
            <div className="mb-6 flex min-w-0 items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e6f7f9] text-[#0b8799]">
                <CalendarDays size={22} />
              </div>
              <div className="min-w-0">
                <h3 className="text-lg font-extrabold sm:text-xl">
                  Request an Appointment
                </h3>
                <p className="mt-0.5 text-xs leading-5 text-[#5b6f78]">
                  Sends your request to clinic WhatsApp
                </p>
              </div>
            </div>

            <form onSubmit={handleBookingSubmit} className="space-y-4">
              <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="min-w-0">
                  <label
                    htmlFor="patient-name"
                    className="mb-1.5 block text-xs font-bold text-[#334b55]"
                  >
                    Patient Full Name *
                  </label>
                  <div className="relative">
                    <User
                      size={16}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      id="patient-name"
                      type="text"
                      required
                      minLength={2}
                      maxLength={80}
                      autoComplete="name"
                      placeholder="Full name"
                      value={form.name}
                      onChange={(event) => {
                        setForm({
                          ...form,
                          name: event.target.value,
                        });
                        setError("");
                      }}
                      className="clinical-input min-h-11 w-full min-w-0 py-3 pl-10 pr-3.5 text-sm"
                    />
                  </div>
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="patient-phone"
                    className="mb-1.5 block text-xs font-bold text-[#334b55]"
                  >
                    Mobile Number *
                  </label>
                  <div className="relative">
                    <Phone
                      size={16}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      id="patient-phone"
                      type="tel"
                      required
                      inputMode="numeric"
                      autoComplete="tel-national"
                      maxLength={10}
                      pattern="[6-9][0-9]{9}"
                      placeholder="10-digit number"
                      value={form.phone}
                      onChange={(event) => {
                        setForm({
                          ...form,
                          phone: event.target.value
                            .replace(/\D/g, "")
                            .slice(0, 10),
                        });
                        setError("");
                      }}
                      className="clinical-input min-h-11 w-full min-w-0 py-3 pl-10 pr-3.5 text-sm"
                    />
                  </div>
                </div>
              </div>

              <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="min-w-0">
                  <label
                    htmlFor="patient-treatment"
                    className="mb-1.5 block text-xs font-bold text-[#334b55]"
                  >
                    Treatment Needed
                  </label>
                  <select
                    id="patient-treatment"
                    value={form.treatment}
                    onChange={(event) =>
                      setForm({
                        ...form,
                        treatment: event.target.value,
                      })
                    }
                    className="clinical-input min-h-11 w-full min-w-0 px-3.5 py-3 text-sm"
                  >
                    <option value="">General Dental Checkup</option>
                    {TREATMENT_CATEGORIES.map((category) => (
                      <optgroup
                        key={category.category}
                        label={category.category}
                      >
                        {category.services.map((service) => (
                          <option key={service} value={service}>
                            {service}
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="patient-doctor"
                    className="mb-1.5 block text-xs font-bold text-[#334b55]"
                  >
                    Preferred Doctor
                  </label>
                  <select
                    id="patient-doctor"
                    value={form.doctor}
                    onChange={(event) =>
                      setForm({
                        ...form,
                        doctor: event.target.value,
                      })
                    }
                    className="clinical-input min-h-11 w-full min-w-0 px-3.5 py-3 text-sm"
                  >
                    <option value="">Any Available Doctor</option>
                    <option value="Dr. Ibrahim">
                      Dr. Ibrahim (BDS, MDS)
                    </option>
                    <option value="Dr. Ishrat Jahan">
                      Dr. Ishrat Jahan (BDS)
                    </option>
                  </select>
                </div>
              </div>

              {/* DATE SELECTION */}
              <div className="min-w-0">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="patient-date"
                    className="text-xs font-bold text-[#334b55]"
                  >
                    Preferred Date *
                  </label>

                  {todayDate && (
                    <div className="flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          setForm({ ...form, date: todayDate })
                        }
                        className={`min-h-8 rounded-md px-3 py-1 text-[11px] font-bold transition-colors ${
                          form.date === todayDate
                            ? "bg-[#0b8799] text-white"
                            : "bg-[#e6f7f9] text-[#0b8799] hover:bg-[#d2f0f4]"
                        }`}
                      >
                        Today
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setForm({ ...form, date: tomorrowDate })
                        }
                        className={`min-h-8 rounded-md px-3 py-1 text-[11px] font-bold transition-colors ${
                          form.date === tomorrowDate
                            ? "bg-[#0b8799] text-white"
                            : "bg-[#e6f7f9] text-[#0b8799] hover:bg-[#d2f0f4]"
                        }`}
                      >
                        Tomorrow
                      </button>
                    </div>
                  )}
                </div>

                <input
                  id="patient-date"
                  type="date"
                  required
                  min={todayDate || undefined}
                  value={form.date}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      date: event.target.value,
                    })
                  }
                  className="clinical-input min-h-11 w-full min-w-0 px-3.5 py-3 text-sm"
                />
              </div>

              {/* TIME SESSION */}
              <fieldset className="min-w-0">
                <legend className="mb-2 text-xs font-bold text-[#334b55]">
                  Preferred Session *
                </legend>

                <div className="grid grid-cols-1 gap-2.5 min-[380px]:grid-cols-2">
                  {[
                    {
                      value: "Morning (9:30 AM – 2:00 PM)",
                      title: "Morning",
                      hours: "9:30 AM – 2:00 PM",
                    },
                    {
                      value: "Afternoon (3:00 PM – 5:00 PM)",
                      title: "Afternoon",
                      hours: "3:00 PM – 5:00 PM",
                    },
                  ].map((slot) => {
                    const selected = form.preferredTime === slot.value;

                    return (
                      <button
                        key={slot.value}
                        type="button"
                        aria-pressed={selected}
                        onClick={() =>
                          setForm({
                            ...form,
                            preferredTime: slot.value,
                          })
                        }
                        className={`min-h-[66px] min-w-0 rounded-xl border p-3 text-left transition-all ${
                          selected
                            ? "border-[#0b8799] bg-[#e6f7f9] ring-1 ring-[#0b8799]"
                            : "border-[#dce7eb] bg-[#f7fbfc] hover:border-[#9ec8cf]"
                        }`}
                      >
                        <p className="text-xs font-extrabold text-[#0c1b22]">
                          {slot.title}
                        </p>
                        <p className="mt-1 break-words text-[11px] text-[#5b6f78]">
                          {slot.hours}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* OPTIONAL MESSAGE */}
              <div className="min-w-0">
                <label
                  htmlFor="patient-message"
                  className="mb-1.5 block text-xs font-bold text-[#334b55]"
                >
                  Symptoms or Note (Optional)
                </label>
                <textarea
                  id="patient-message"
                  rows={3}
                  maxLength={500}
                  placeholder="Briefly mention toothache, checkup, braces enquiry, etc."
                  value={form.message}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      message: event.target.value,
                    })
                  }
                  className="clinical-input min-h-20 w-full min-w-0 resize-y px-3.5 py-2.5 text-sm"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  aria-live="polite"
                  className="rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold leading-5 text-red-600"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="btn-cyan inline-flex min-h-12 w-full items-center justify-center gap-2 px-4 py-3.5 text-sm shadow-md shadow-cyan-700/15"
              >
                Send Request via WhatsApp
                <Send size={16} />
              </button>

              <p className="flex items-start gap-2 text-[11px] leading-5 text-[#71828a]">
                <CheckCircle2
                  size={14}
                  className="mt-0.5 shrink-0 text-[#0b8799]"
                />
                Clinic is closed 2:00 PM – 3:00 PM for lunch. Your appointment
                is confirmed only after the clinic team replies on WhatsApp.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* CONTACT AND LOCATION */}
      <section id="contact" className="bg-white py-14 sm:py-16 md:py-20">
        <div className="clinic-container min-w-0">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow-teal">VISIT OUR CLINIC</span>
            <h2 className="mt-3 text-3xl font-extrabold text-[#0c1b22] sm:text-4xl">
              We&apos;re Here to{" "}
              <span className="text-[#0b8799]">Help You Smile</span>
            </h2>
            <p className="mt-3 text-sm leading-7 text-[#5b6f78]">
              Find Family Dental Care on Dehradun Road, near Punjab &amp; Sind
              Bank, Herbertpur.
            </p>
          </div>

          <div className="mt-8 grid min-w-0 gap-6 lg:mt-10 lg:grid-cols-2 lg:gap-7">
            <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="min-w-0 rounded-2xl border border-[#e3ecee] bg-[#f7fbfc] p-5 sm:col-span-2">
                <MapPin size={24} className="text-[#0b8799]" />
                <h3 className="mt-3 font-bold text-[#0c1b22]">
                  Clinic Address
                </h3>
                <p className="mt-1.5 text-sm leading-6 text-[#5b6f78]">
                  Dehradun Road, near Punjab &amp; Sind Bank, Herbertpur,
                  Uttarakhand 248142, India.
                </p>
                <a
                  href="https://maps.app.goo.gl/FP9XAi5HY2YAALY39"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex min-h-9 items-center gap-2 text-sm font-bold text-[#0b8799] hover:underline"
                >
                  <Navigation size={14} /> Open in Google Maps
                </a>
              </div>

              <div className="min-w-0 rounded-2xl border border-[#e3ecee] bg-[#f7fbfc] p-5">
                <Phone size={22} className="text-[#0b8799]" />
                <h3 className="mt-3 text-sm font-bold text-[#0c1b22]">
                  Call Us
                </h3>
                <a
                  href={`tel:${CLINIC_PHONE}`}
                  className="mt-1.5 inline-block break-words text-sm font-bold text-[#0b8799] hover:underline"
                >
                  {CLINIC_PHONE_DISPLAY}
                </a>
              </div>

              <div className="min-w-0 rounded-2xl border border-[#e3ecee] bg-[#f7fbfc] p-5">
                <Mail size={22} className="text-[#0b8799]" />
                <h3 className="mt-3 text-sm font-bold text-[#0c1b22]">
                  Email
                </h3>
                <a
                  href={`mailto:${CLINIC_EMAIL}`}
                  className="mt-1.5 inline-block break-all text-sm font-bold text-[#0b8799] hover:underline"
                >
                  {CLINIC_EMAIL}
                </a>
              </div>

              <div className="min-w-0 rounded-2xl border border-[#e3ecee] bg-[#f7fbfc] p-5 sm:col-span-2">
                <Clock size={22} className="text-[#0b8799]" />
                <h3 className="mt-3 text-sm font-bold text-[#0c1b22]">
                  Opening Hours
                </h3>
                <p className="mt-1.5 text-sm leading-6 text-[#5b6f78]">
                  Monday – Sunday: 9:30 AM – 5:00 PM (Lunch: 2:00 PM – 3:00
                  PM)
                </p>
                <p className="mt-1.5 text-xs font-semibold text-[#0b8799]">
                  Open all seven days · Including Sundays
                </p>
              </div>
            </div>

            <div className="min-w-0 overflow-hidden rounded-3xl border border-[#dce7eb] bg-[#f7fbfc] shadow-sm">
              <iframe
                title="Family Dental Care location in Herbertpur"
                src="https://www.google.com/maps?q=Family%20Dental%20Care%20Herbertpur%20Uttarakhand&output=embed"
                className="block h-[280px] w-full border-0 sm:h-[350px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />

              <div className="flex min-w-0 flex-col justify-between gap-4 bg-white p-4 sm:p-5 md:flex-row md:items-center">
                <div className="min-w-0">
                  <p className="break-words font-bold text-[#0c1b22]">
                    Family Dental Care – Implant &amp; Orthodontic Center
                  </p>
                  <p className="mt-1 text-xs leading-5 text-[#5b6f78]">
                    Dehradun Road, Herbertpur, Uttarakhand 248142
                  </p>
                </div>

                <a
                  href={`https://wa.me/${CLINIC_WHATSAPP}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-cyan inline-flex min-h-10 w-full shrink-0 items-center justify-center gap-2 px-4 py-2.5 text-xs md:w-auto"
                >
                  <MessageCircle size={15} />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
