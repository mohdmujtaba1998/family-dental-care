"use client";

import { useEffect, useState, type FormEvent, type SyntheticEvent } from "react";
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

function applyFallbackImage(
  event: SyntheticEvent<HTMLImageElement>,
  fallbackUrl: string
) {
  const img = event.currentTarget;
  if (img.dataset.fallbackApplied) return;
  img.dataset.fallbackApplied = "true";
  img.src = fallbackUrl;
}

const dentalSchema = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: "Family Dental Care – Implant & Orthodontic Center",
  telephone: "+91-80575-13449",
  email: "dribu80@gmail.com",
  url: "https://familydentalcareherbertpur.in",
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Dehradun Road, near Punjab & Sind Bank",
    addressLocality: "Herbertpur",
    addressRegion: "Uttarakhand",
    postalCode: "248142",
    addressCountry: "IN",
  },
  areaServed: ["Herbertpur", "Vikasnagar", "Paonta Sahib", "Selaqui", "Dehradun"],
  employee: [
    {
      "@type": "Physician",
      name: "Dr. Ibrahim",
      jobTitle: "Dental Surgeon (BDS, MDS)",
    },
    {
      "@type": "Physician",
      name: "Dr. Ishrat Jahan",
      jobTitle: "Dental Surgeon (BDS)",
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
      "Comprehensive oral examinations, tooth-colored fillings, digital X-rays, and prompt toothache relief.",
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
    imageAlt: "Ultrasonic teeth scaling and stain polishing",
    description:
      "Ultrasonic scaling, stain polishing, and preventive fluoride care for healthy gums and fresh breath.",
    color: "bg-teal-50 text-teal-700 border-teal-100",
  },
  {
    icon: ShieldCheck,
    title: "Root Canal Treatment",
    treatment: "Root Canal Treatment (RCT)",
    tag: "Save Natural Teeth",
    image: "/images/treatments/root-canal.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Root canal therapy and ceramic crown restoration",
    description:
      "Gentle root canal therapy and durable ceramic crowns to restore infected or damaged teeth.",
    color: "bg-sky-50 text-sky-700 border-sky-100",
  },
  {
    icon: AlignCenter,
    title: "Braces & Orthodontics",
    treatment: "Metal Braces",
    tag: "MDS Orthodontic Care",
    image: "/images/treatments/braces.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Orthodontic braces and teeth alignment",
    description:
      "Metal braces, ceramic braces, and clear aligners to straighten teeth and correct bite alignment.",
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
    imageAlt: "Cosmetic veneers, whitening, and smile designing",
    description:
      "Professional teeth whitening, veneers, and smile designing tailored to your natural facial aesthetics.",
    color: "bg-rose-50 text-rose-700 border-rose-100",
  },
  {
    icon: Activity,
    title: "Dental Implants",
    treatment: "Single Tooth Implant",
    tag: "Permanent Replacement",
    image: "/images/treatments/dental-implants.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Confident smile after dental implant restoration",
    description:
      "Single, multiple, and full-mouth dental implant solutions designed to look and function like natural teeth.",
    color: "bg-amber-50 text-amber-700 border-amber-100",
  },
];

const WHY_CHOOSE_FEATURES = [
  {
    icon: HeartHandshake,
    title: "Patient-First Approach",
    description:
      "Calm, respectful consultations designed to ease dental anxiety for children, adults, and seniors.",
  },
  {
    icon: ShieldCheck,
    title: "Clear Treatment Guidance",
    description:
      "Transparent explanations of your diagnosis, available procedures, timelines, and expected costs.",
  },
  {
    icon: ClipboardCheck,
    title: "Specialist-Led Care",
    description:
      "Dedicated Implant & Orthodontic center led by qualified MDS and BDS dental surgeons.",
  },
  {
    icon: Sparkles,
    title: "Strict Sterilization",
    description:
      "Autoclave sterilization protocols and hygienic clinical standards for every patient visit.",
  },
];

const GALLERY_HIGHLIGHTS = [
  {
    title: "Modern Dental Operatory",
    subtitle: "Equipped for gentle, precise clinical care",
    image: "/images/gallery/images/operatory.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Patient Consultation Suite",
    subtitle: "Comfortable, transparent treatment planning",
    image: "/images/gallery/images/consultation.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Implant & Orthodontic Setup",
    subtitle: "Specialized care under one roof in Herbertpur",
    image: "/images/gallery/images/implant-setup.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=900&q=80",
  },
];

const FAQ_ITEMS = [
  {
    question: "How can I request a dental appointment?",
    answer:
      "You can submit the appointment request form on this page. It will open WhatsApp with your details so you can send your request to our clinic. You can also call us at +91 80575 13449.",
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
  const now = new Date();
  const minutes = now.getHours() * 60 + now.getMinutes();
  const morningOpen = 9 * 60 + 30; // 9:30 AM
  const lunchStart = 14 * 60; // 2:00 PM
  const afternoonOpen = 15 * 60; // 3:00 PM
  const eveningClose = 17 * 60; // 5:00 PM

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
    const now = new Date();
    const localNow = new Date(
      now.getTime() - now.getTimezoneOffset() * 60000
    );
    const localTomorrow = new Date(localNow.getTime() + 86400000);

    setTodayDate(localNow.toISOString().split("T")[0]);
    setTomorrowDate(localTomorrow.toISOString().split("T")[0]);
    setClinicStatus(getClinicStatus());
  }, []);

  function handleSelectTreatment(treatment: string, doctor = "") {
    setForm((previous) => ({
      ...previous,
      treatment,
      doctor: doctor || previous.doctor,
    }));

    document.getElementById("appointment")?.scrollIntoView({
      behavior: "smooth",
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
            alt="Modern dental treatment room at Family Dental Care Herbertpur"
            onError={(e) =>
              applyFallbackImage(
                e,
                "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1400&q=85"
              )
            }
            className="h-full w-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071013] via-[#071013]/75 to-[#071013]/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071013] via-transparent to-[#071013]/30" />
        </div>

        <div className="clinic-container relative grid min-h-[590px] items-center gap-12 py-14 md:min-h-[650px] md:grid-cols-12 md:py-22">
          <div className="max-w-2xl md:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="eyebrow-cyan">
                FAMILY DENTAL CARE · HERBERTPUR
              </span>

              {clinicStatus && (
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold text-slate-200 backdrop-blur-sm">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      clinicStatus.isOpen
                        ? "animate-pulse bg-emerald-400"
                        : "bg-amber-400"
                    }`}
                  />
                  {clinicStatus.label}
                </span>
              )}
            </div>

            <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-[62px]">
              Smile, Our
              <span className="block text-[#22e5e5]">Priority.</span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
              Advanced dental care with a gentle touch at{" "}
              <strong className="font-semibold text-white">
                Implant &amp; Orthodontic Center, Herbertpur
              </strong>
              . Personalized treatments for children, adults, and families—open
              all seven days.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#appointment"
                className="btn-cyan px-6 py-3.5 text-sm shadow-lg shadow-cyan-500/20"
              >
                Book Appointment
                <ArrowRight size={17} />
              </a>

              <a
                href={`tel:${CLINIC_PHONE}`}
                className="btn-dark-glass px-6 py-3.5 text-sm"
              >
                <Phone size={16} className="text-[#22e5e5]" />
                {CLINIC_PHONE_DISPLAY}
              </a>
            </div>

            <div className="mt-11 grid max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-6">
              <div>
                <Award className="mb-1.5 text-[#22e5e5]" size={22} />
                <p className="text-xs font-bold text-white">BDS &amp; MDS Care</p>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  Specialist dentists
                </p>
              </div>
              <div>
                <Sparkles className="mb-1.5 text-[#22e5e5]" size={22} />
                <p className="text-xs font-bold text-white">44+ Treatments</p>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  Implants to braces
                </p>
              </div>
              <div>
                <Users className="mb-1.5 text-[#22e5e5]" size={22} />
                <p className="text-xs font-bold text-white">Open 7 Days</p>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  Mon – Sun visits
                </p>
              </div>
            </div>
          </div>

          <div className="hidden items-center justify-end md:col-span-5 md:flex">
            <div className="w-full max-w-sm rounded-3xl border border-cyan-300/20 bg-[#0c2026]/85 p-7 shadow-2xl backdrop-blur-xl">
              <div className="flex items-center justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-300/25 bg-cyan-300/10 text-[#22e5e5]">
                  <Smile size={32} />
                </div>
                <span className="rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 text-[11px] font-bold text-[#22e5e5]">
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
                Dehradun Road, near Punjab &amp; Sind Bank, Herbertpur. Quick
                WhatsApp booking confirmation.
              </p>

              <div className="mt-5 space-y-2 rounded-2xl border border-white/10 bg-black/25 p-3.5 text-xs">
                <div className="flex items-center justify-between text-slate-300">
                  <span>Morning Shift</span>
                  <span className="font-bold text-white">9:30 AM – 2:00 PM</span>
                </div>
                <div className="flex items-center justify-between text-slate-300">
                  <span>Afternoon Shift</span>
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

        {/* Bottom Clinic Info Strip */}
        <div className="border-t border-white/10 bg-white/[0.03]">
          <div className="clinic-container grid gap-4 py-4.5 sm:grid-cols-3">
            <div className="flex items-center gap-3">
              <Clock size={20} className="shrink-0 text-[#22e5e5]" />
              <div>
                <p className="text-xs font-bold text-white">
                  {clinicStatus ? clinicStatus.label : "Clinic Hours"}
                </p>
                <p className="text-xs text-slate-400">
                  {clinicStatus
                    ? clinicStatus.sublabel
                    : "9:30 AM – 5:00 PM (Lunch 2–3 PM)"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <CalendarDays size={20} className="shrink-0 text-[#22e5e5]" />
              <div>
                <p className="text-xs font-bold text-white">
                  Open All Seven Days
                </p>
                <p className="text-xs text-slate-400">
                  Monday – Sunday · Walk-ins &amp; Appointments
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <MapPin size={20} className="shrink-0 text-[#22e5e5]" />
              <div>
                <p className="text-xs font-bold text-white">
                  Dehradun Road, Herbertpur
                </p>
                <p className="text-xs text-slate-400">
                  Near Punjab &amp; Sind Bank, 248142
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED TREATMENTS */}
      <section id="treatments" className="bg-white py-16 md:py-22">
        <div className="clinic-container">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow-teal">OUR DENTAL SERVICES</span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0c1b22] sm:text-4xl">
              Complete Dental Care{" "}
              <span className="text-[#0b8799]">Under One Roof</span>
            </h2>
            <p className="mt-3.5 text-sm leading-7 text-[#5b6f78] sm:text-base">
              Select any treatment below to pre-fill your appointment request
              instantly.
            </p>
          </div>

          <div className="mt-11 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURED_SERVICES.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.title}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#e3ecee] bg-[#f7fbfc] transition-all duration-200 hover:-translate-y-1 hover:border-[#22b8c7] hover:bg-white hover:shadow-xl"
                >
                  <div className="relative h-44 w-full overflow-hidden bg-slate-100">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      loading="lazy"
                      onError={(e) =>
                        applyFallbackImage(e, service.fallbackImage)
                      }
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="absolute top-3 right-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-[#0c1b22] shadow-xs backdrop-blur-xs">
                      {service.tag}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${service.color}`}
                      >
                        <Icon size={20} />
                      </div>
                      <h3 className="text-lg font-bold text-[#0c1b22]">
                        {service.title}
                      </h3>
                    </div>

                    <p className="mt-3 flex-1 text-sm leading-6 text-[#5b6f78]">
                      {service.description}
                    </p>

                    <button
                      type="button"
                      onClick={() => handleSelectTreatment(service.treatment)}
                      className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#0b8799] transition-all group-hover:gap-3"
                    >
                      Book {service.title} <ArrowRight size={16} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#dce9ec] bg-[#f5fafb] p-6 sm:flex-row">
            <div>
              <h3 className="font-bold text-[#0c1b22]">
                Looking for a specific dental treatment?
              </h3>
              <p className="mt-1 text-sm text-[#5b6f78]">
                Explore all 44 services across our 10 treatment categories.
              </p>
            </div>
            <Link
              href="/treatments"
              className="btn-cyan shrink-0 px-5 py-3 text-sm"
            >
              View All Treatments <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ABOUT AND WHY CHOOSE US */}
      <section
        id="about"
        className="border-y border-[#e3ecee] bg-[#f5f9fa] py-16 md:py-22"
      >
        <div className="clinic-container grid items-center gap-12 lg:grid-cols-2">
          <div className="relative">
            <div className="overflow-hidden rounded-3xl border border-[#dce8ec] bg-white shadow-lg">
              <img
                src="/images/about-clinic.jpg"
                alt="Dental consultation at Family Dental Care Herbertpur"
                onError={(e) =>
                  applyFallbackImage(
                    e,
                    "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&q=85"
                  )
                }
                className="h-[340px] w-full object-cover sm:h-[440px]"
              />
            </div>
            <div className="mt-4 rounded-2xl border border-[#e3ecee] bg-white p-5 shadow-lg sm:absolute sm:-bottom-5 sm:right-5 sm:mt-0">
              <p className="text-base font-extrabold text-[#0b8799]">
                Family Dental Care
              </p>
              <p className="mt-0.5 text-xs font-medium text-[#5b6f78]">
                Implant &amp; Orthodontic Center · Herbertpur
              </p>
            </div>
          </div>

          <div>
            <span className="eyebrow-teal">ABOUT OUR CLINIC</span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0c1b22] sm:text-4xl">
              Dental Care That{" "}
              <span className="text-[#0b8799]">Starts With You</span>
            </h2>
            <p className="mt-5 text-sm leading-7 text-[#5b6f78] sm:text-base">
              Family Dental Care – Implant &amp; Orthodontic Center serves
              patients across Herbertpur, Vikasnagar, Paonta Sahib, and nearby
              towns. We focus on gentle clinical procedures, honest diagnosis,
              and personalized dental plans for every member of your family.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {WHY_CHOOSE_FEATURES.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="flex gap-3.5 rounded-2xl border border-[#e3ecee] bg-white p-4 shadow-2xs"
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

            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#0b8799] transition-all hover:gap-3"
            >
              Learn More About Our Clinic <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* DOCTORS */}
      <section
        id="doctors"
        className="relative overflow-hidden bg-[#071013] py-16 text-white md:py-22"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 0%, rgba(16,132,148,0.26), transparent 55%)",
          }}
        />

        <div className="clinic-container relative">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow-cyan">OUR DENTAL TEAM</span>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              Meet Our <span className="text-[#22e5e5]">Doctors</span>
            </h2>
            <p className="mt-3.5 text-sm leading-7 text-slate-300">
              Experienced dental professionals dedicated to comfortable,
              evidence-based oral care.
            </p>
          </div>

          <div className="mx-auto mt-10 grid max-w-3xl gap-6 md:grid-cols-2">
            <article className="flex flex-col justify-between rounded-3xl border border-white/10 bg-white/[0.05] p-7 text-center backdrop-blur-sm">
              <div>
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-cyan-300/30 bg-cyan-300/10 text-[#22e5e5]">
                  <Stethoscope size={36} />
                </div>
                <h3 className="mt-5 text-xl font-extrabold">Dr. Ibrahim</h3>
                <p className="mt-1.5 inline-block rounded-full border border-cyan-300/25 bg-cyan-300/10 px-3 py-0.5 text-xs font-bold text-[#22e5e5]">
                  BDS, MDS
                </p>
                <p className="mt-3.5 text-xs leading-6 text-slate-300">
                  Specialist dental consultation, orthodontics, dental implants,
                  and comprehensive oral rehabilitation.
                </p>
              </div>

              <button
                type="button"
                onClick={() => handleSelectTreatment("", "Dr. Ibrahim")}
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-300/25 bg-cyan-300/10 px-4 py-2.5 text-xs font-bold text-[#22e5e5] transition-colors hover:bg-[#22e5e5] hover:text-[#071013]"
              >
                Book with Dr. Ibrahim <ArrowRight size={14} />
              </button>
            </article>

            <article className="flex flex-col justify-between rounded-3xl border border-white/10 bg-white/[0.05] p-7 text-center backdrop-blur-sm">
              <div>
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-cyan-300/30 bg-cyan-300/10 text-[#22e5e5]">
                  <Stethoscope size={36} />
                </div>
                <h3 className="mt-5 text-xl font-extrabold">
                  Dr. Ishrat Jahan
                </h3>
                <p className="mt-1.5 inline-block rounded-full border border-cyan-300/25 bg-cyan-300/10 px-3 py-0.5 text-xs font-bold text-[#22e5e5]">
                  BDS
                </p>
                <p className="mt-3.5 text-xs leading-6 text-slate-300">
                  General dentistry, restorative fillings, root canal care,
                  preventive scaling, and family oral health.
                </p>
              </div>

              <button
                type="button"
                onClick={() => handleSelectTreatment("", "Dr. Ishrat Jahan")}
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-300/25 bg-cyan-300/10 px-4 py-2.5 text-xs font-bold text-[#22e5e5] transition-colors hover:bg-[#22e5e5] hover:text-[#071013]"
              >
                Book with Dr. Ishrat Jahan <ArrowRight size={14} />
              </button>
            </article>
          </div>

          <div className="mt-9 text-center">
            <Link
              href="/doctors"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#22e5e5] transition-all hover:gap-3"
            >
              View Full Doctor Profiles <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* GOOGLE REVIEWS */}
      <section id="reviews" className="bg-white py-16 md:py-20">
        <div className="clinic-container">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow-teal">PATIENT FEEDBACK</span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0c1b22] sm:text-4xl">
              What Our <span className="text-[#0b8799]">Patients Say</span>
            </h2>
            <p className="mt-3.5 text-sm leading-7 text-[#5b6f78]">
              Read verified patient reviews and directions on our Google
              Business profile.
            </p>
          </div>

          <div className="mx-auto mt-9 max-w-2xl rounded-3xl border border-[#e3ecee] bg-[#f7fbfc] p-7 text-center sm:p-10">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e6f7f9] text-[#0b8799]">
              <MessageCircle size={28} />
            </div>
            <h3 className="mt-5 text-xl font-extrabold text-[#0c1b22]">
              Your Experience Matters
            </h3>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-[#5b6f78]">
              Visit our official Google Maps listing to check patient feedback
              or leave a review after your visit to Family Dental Care.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a
                href="https://maps.app.goo.gl/FP9XAi5HY2YAALY39"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-cyan px-6 py-3 text-sm"
              >
                Read Google Reviews <ExternalLink size={15} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY PREVIEW */}
      <section className="border-y border-[#e3ecee] bg-[#f5f9fa] py-16 md:py-20">
        <div className="clinic-container">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <span className="eyebrow-teal">OUR GALLERY</span>
              <h2 className="mt-3 text-3xl font-extrabold text-[#0c1b22] sm:text-4xl">
                Inside <span className="text-[#0b8799]">Family Dental Care</span>
              </h2>
              <p className="mt-2.5 max-w-xl text-sm leading-7 text-[#5b6f78]">
                A clean, welcoming clinical environment designed for stress-free
                visits.
              </p>
            </div>
            <Link
              href="/gallery"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-[#0b8799] transition-all hover:gap-3"
            >
              Visit Full Gallery <ArrowRight size={17} />
            </Link>
          </div>

          <div className="mt-9 grid gap-5 sm:grid-cols-3">
            {GALLERY_HIGHLIGHTS.map((item) => (
              <div
                key={item.title}
                className="group overflow-hidden rounded-2xl border border-[#dce8ec] bg-white shadow-2xs"
              >
                <div className="h-52 overflow-hidden bg-slate-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    onError={(e) => applyFallbackImage(e, item.fallbackImage)}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-bold text-[#0c1b22]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#5b6f78]">{item.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-white py-16 md:py-20">
        <div className="clinic-container">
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

          <div className="mx-auto mt-10 max-w-3xl rounded-3xl border border-[#e3ecee] bg-[#f7fbfc] px-5 sm:px-8">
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
                    className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  >
                    <span className="text-sm font-bold text-[#0c1b22] sm:text-base">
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
                    <p className="pb-5 text-sm leading-7 text-[#5b6f78]">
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
        className="relative overflow-hidden bg-[#071013] py-16 text-white md:py-24"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 20% 50%, rgba(16,132,148,0.30), transparent 45%)",
          }}
        />

        <div className="clinic-container relative grid items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="eyebrow-cyan">BOOK YOUR VISIT</span>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
              Ready to Take the First Step Towards a{" "}
              <span className="text-[#22e5e5]">Healthier Smile?</span>
            </h2>
            <p className="mt-5 max-w-lg text-sm leading-7 text-slate-300">
              Send your preferred date and treatment directly to Family Dental
              Care on WhatsApp. Our team will confirm your slot shortly.
            </p>

            <div className="mt-8 space-y-5">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-300/20 bg-cyan-300/10 text-[#22e5e5]">
                  <Phone size={22} />
                </div>
                <div>
                  <p className="text-xs text-slate-400">Direct Clinic Helpline</p>
                  <a
                    href={`tel:${CLINIC_PHONE}`}
                    className="text-base font-bold text-white hover:text-[#22e5e5]"
                  >
                    {CLINIC_PHONE_DISPLAY}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-300/20 bg-cyan-300/10 text-[#22e5e5]">
                  <Clock size={22} />
                </div>
                <div>
                  <p className="text-xs text-slate-400">
                    Open All 7 Days (Mon – Sun)
                  </p>
                  <p className="font-bold text-white">
                    9:30 AM – 2:00 PM &amp; 3:00 PM – 5:00 PM
                  </p>
                  <p className="text-xs text-slate-400">
                    Lunch break: 2:00 PM – 3:00 PM
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-300/20 bg-cyan-300/10 text-[#22e5e5]">
                  <MapPin size={22} />
                </div>
                <div>
                  <p className="text-xs text-slate-400">Clinic Location</p>
                  <p className="font-bold text-white">
                    Dehradun Road, near Punjab &amp; Sind Bank
                  </p>
                  <p className="text-xs text-slate-400">
                    Herbertpur, Uttarakhand 248142
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Card */}
          <div className="rounded-3xl bg-white p-6 text-[#0c1b22] shadow-2xl sm:p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e6f7f9] text-[#0b8799]">
                <CalendarDays size={22} />
              </div>
              <div>
                <h3 className="text-xl font-extrabold">
                  Request an Appointment
                </h3>
                <p className="mt-0.5 text-xs text-[#5b6f78]">
                  Takes 30 seconds · Sends straight to clinic WhatsApp
                </p>
              </div>
            </div>

            <form onSubmit={handleBookingSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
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
                      placeholder="Full name"
                      value={form.name}
                      onChange={(event) =>
                        setForm({
                          ...form,
                          name: event.target.value,
                        })
                      }
                      className="clinical-input py-3 pl-10 pr-3.5 text-sm"
                    />
                  </div>
                </div>

                <div>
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
                      maxLength={10}
                      placeholder="10-digit number"
                      value={form.phone}
                      onChange={(event) =>
                        setForm({
                          ...form,
                          phone: event.target.value
                            .replace(/\D/g, "")
                            .slice(0, 10),
                        })
                      }
                      className="clinical-input py-3 pl-10 pr-3.5 text-sm"
                    />
                  </div>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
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
                    className="clinical-input px-3.5 py-3 text-sm"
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

                <div>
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
                    className="clinical-input px-3.5 py-3 text-sm"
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

              {/* Date Selection with Quick Pills */}
              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label
                    htmlFor="patient-date"
                    className="text-xs font-bold text-[#334b55]"
                  >
                    Preferred Date *
                  </label>
                  {todayDate && (
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => setForm({ ...form, date: todayDate })}
                        className={`rounded-md px-2 py-0.5 text-[11px] font-bold transition-colors ${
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
                        className={`rounded-md px-2 py-0.5 text-[11px] font-bold transition-colors ${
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
                  className="clinical-input px-3.5 py-3 text-sm"
                />
              </div>

              {/* Visual Time Session Selector */}
              <div>
                <span className="mb-1.5 block text-xs font-bold text-[#334b55]">
                  Preferred Session *
                </span>
                <div className="grid grid-cols-2 gap-2.5">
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
                        onClick={() =>
                          setForm({ ...form, preferredTime: slot.value })
                        }
                        className={`rounded-xl border p-3 text-left transition-all ${
                          selected
                            ? "border-[#0b8799] bg-[#e6f7f9] ring-1 ring-[#0b8799]"
                            : "border-[#dce7eb] bg-[#f7fbfc] hover:border-[#9ec8cf]"
                        }`}
                      >
                        <p className="text-xs font-extrabold text-[#0c1b22]">
                          {slot.title}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#5b6f78]">
                          {slot.hours}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="patient-message"
                  className="mb-1.5 block text-xs font-bold text-[#334b55]"
                >
                  Symptoms or Note (Optional)
                </label>
                <textarea
                  id="patient-message"
                  rows={2}
                  maxLength={500}
                  placeholder="Briefly mention toothache, checkup, braces enquiry, etc."
                  value={form.message}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      message: event.target.value,
                    })
                  }
                  className="clinical-input resize-none px-3.5 py-2.5 text-sm"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-600"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="btn-cyan w-full py-3.5 text-sm shadow-md shadow-cyan-700/15"
              >
                Send Request via WhatsApp
                <Send size={16} />
              </button>

              <p className="flex items-start gap-2 text-[11px] leading-5 text-[#71828a]">
                <CheckCircle2
                  size={14}
                  className="mt-0.5 shrink-0 text-[#0b8799]"
                />
                Clinic is closed 2:00 PM – 3:00 PM for lunch. Your slot is
                confirmed once our team replies on WhatsApp.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* CONTACT AND LOCATION */}
      <section id="contact" className="bg-white py-16 md:py-20">
        <div className="clinic-container">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow-teal">VISIT OUR CLINIC</span>
            <h2 className="mt-3 text-3xl font-extrabold text-[#0c1b22] sm:text-4xl">
              We&apos;re Here to{" "}
              <span className="text-[#0b8799]">Help You Smile</span>
            </h2>
            <p className="mt-3 text-sm leading-7 text-[#5b6f78]">
              Easy-to-reach location on Dehradun Road in Herbertpur with nearby
              parking.
            </p>
          </div>

          <div className="mt-10 grid gap-7 lg:grid-cols-2">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#e3ecee] bg-[#f7fbfc] p-5 sm:col-span-2">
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
                  className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-[#0b8799] hover:underline"
                >
                  <Navigation size={14} /> Open in Google Maps
                </a>
              </div>

              <div className="rounded-2xl border border-[#e3ecee] bg-[#f7fbfc] p-5">
                <Phone size={22} className="text-[#0b8799]" />
                <h3 className="mt-3 text-sm font-bold text-[#0c1b22]">
                  Call Us
                </h3>
                <a
                  href={`tel:${CLINIC_PHONE}`}
                  className="mt-1.5 inline-block text-sm font-bold text-[#0b8799] hover:underline"
                >
                  {CLINIC_PHONE_DISPLAY}
                </a>
              </div>

              <div className="rounded-2xl border border-[#e3ecee] bg-[#f7fbfc] p-5">
                <Mail size={22} className="text-[#0b8799]" />
                <h3 className="mt-3 text-sm font-bold text-[#0c1b22]">Email</h3>
                <a
                  href={`mailto:${CLINIC_EMAIL}`}
                  className="mt-1.5 inline-block break-all text-sm font-bold text-[#0b8799] hover:underline"
                >
                  {CLINIC_EMAIL}
                </a>
              </div>

              <div className="rounded-2xl border border-[#e3ecee] bg-[#f7fbfc] p-5 sm:col-span-2">
                <Clock size={22} className="text-[#0b8799]" />
                <h3 className="mt-3 text-sm font-bold text-[#0c1b22]">
                  Opening Hours
                </h3>
                <p className="mt-1.5 text-sm text-[#5b6f78]">
                  Monday – Sunday: 9:30 AM – 5:00 PM (Lunch: 2:00 PM – 3:00 PM)
                </p>
                <p className="mt-1.5 text-xs font-semibold text-[#0b8799]">
                  Open all seven days · Including Sundays
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-[#dce7eb] bg-[#f7fbfc] shadow-sm">
              <iframe
                title="Family Dental Care location in Herbertpur"
                src="https://www.google.com/maps?q=Family%20Dental%20Care%20Herbertpur%20Uttarakhand&output=embed"
                width="100%"
                height="350"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-5">
                <div>
                  <p className="font-bold text-[#0c1b22]">
                    Family Dental Care – Implant &amp; Orthodontic Center
                  </p>
                  <p className="text-xs text-[#5b6f78]">
                    Dehradun Road, Herbertpur, Uttarakhand 248142
                  </p>
                </div>
                <a
                  href={`https://wa.me/${CLINIC_WHATSAPP}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-cyan px-4 py-2.5 text-xs"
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