
"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  HeartHandshake,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  UserRound,
} from "lucide-react";

const treatmentOptions = [
  "General Dental Consultation",
  "General Dentistry",
  "Cleaning & Preventive Care",
  "Root Canal & Restorative Care",
  "Cosmetic Dentistry",
  "Braces & Orthodontic Care",
  "Dental Implants",
  "Tooth Extraction",
  "Children's Dentistry",
  "Gum Care",
  "Dentures",
  "Other Dental Concern",
];

const timeOptions = [
  "Morning",
  "Afternoon",
  "Any convenient time",
];

const CLINIC_PHONE = "918057513449";

function getIndiaDate(offsetDays = 0) {
  const dateParts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const year = Number(dateParts.find((part) => part.type === "year")?.value);
  const month = Number(dateParts.find((part) => part.type === "month")?.value);
  const day = Number(dateParts.find((part) => part.type === "day")?.value);

  const date = new Date(Date.UTC(year, month - 1, day + offsetDays));

  return date.toISOString().slice(0, 10);
}

export default function AppointmentPage() {
  const [todayDate, setTodayDate] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    age: "",
    treatment: "",
    date: "",
    time: "Any convenient time",
    message: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    setTodayDate(getIndiaDate());

    const params = new URLSearchParams(window.location.search);
    const treatment = params.get("treatment");

    if (treatment) {
      setFormData((previous) => ({
        ...previous,
        treatment,
      }));
    }
  }, []);

  const updateField = (
    field: keyof typeof formData,
    value: string
  ) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));

    setError("");
    setSuccess(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError("");
    setSuccess(false);

    const name = formData.name.trim();
    const phone = formData.phone.trim();
    const age = formData.age.trim();
    const message = formData.message.trim();

    if (name.length < 2 || name.length > 80) {
      setError("Please enter a valid name (2–80 characters).");
      return;
    }

    const normalizedPhone = phone.replace(/[\s()+-]/g, "");

    if (!/^(?:91)?[6-9]\d{9}$/.test(normalizedPhone)) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    if (
      age &&
      (!/^\d+$/.test(age) ||
        Number(age) < 1 ||
        Number(age) > 120)
    ) {
      setError("Please enter a valid age between 1 and 120.");
      return;
    }

    if (!formData.treatment) {
      setError("Please select a treatment or dental concern.");
      return;
    }

    if (
      formData.date &&
      (!todayDate || formData.date < todayDate)
    ) {
      setError("Please select today or a future date.");
      return;
    }

    if (message.length > 500) {
      setError("Additional details must not exceed 500 characters.");
      return;
    }

    const formattedPhone =
      normalizedPhone.length === 10
        ? `+91 ${normalizedPhone}`
        : `+${normalizedPhone}`;

    const whatsappMessage = [
      "Hello Family Dental Care!",
      "",
      "I would like to request a dental appointment.",
      "",
      `Patient Name: ${name}`,
      `Contact Number: ${formattedPhone}`,
      `Age: ${age || "Not provided"}`,
      `Treatment / Concern: ${formData.treatment}`,
      `Preferred Date: ${formData.date || "Flexible"}`,
      `Preferred Time: ${formData.time}`,
      `Additional Details: ${message || "None"}`,
      "",
      "Please let me know the available appointment time and confirm my request.",
    ].join("\n");

    const whatsappUrl = `https://wa.me/${CLINIC_PHONE}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    const newWindow = window.open(
      whatsappUrl,
      "_blank",
      "noopener,noreferrer"
    );

    if (!newWindow) {
      setError(
        "WhatsApp could not be opened. Please allow pop-ups or contact the clinic directly."
      );
      return;
    }

    setSuccess(true);
  };

  return (
    <main className="min-w-0 overflow-x-clip bg-white">
      {/* Hero Section */}
      <section className="relative isolate overflow-hidden bg-[#071013] text-white">
        <div
          className="absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(circle at 78% 35%, rgba(16,132,148,0.34), transparent 40%), radial-gradient(circle at 12% 82%, rgba(34,229,229,0.12), transparent 36%)",
          }}
        />

        <div className="absolute inset-y-0 right-0 -z-10 hidden w-[56%] md:block">
          <img
            src="/images/hero-clinic.jpg"
            alt="Family Dental Care clinic"
            className="h-full w-full object-cover opacity-40"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#071013] via-[#071013]/55 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071013]/70 via-transparent to-[#071013]/20" />
        </div>

        <div className="clinic-container relative grid min-h-[auto] items-center gap-10 py-14 sm:py-16 md:min-h-[650px] md:grid-cols-12 md:gap-8 md:py-20">
          <div className="relative z-10 min-w-0 md:col-span-7">
            <div className="max-w-2xl">
              <span className="eyebrow-cyan">
                <CalendarDays size={15} />
                FAMILY DENTAL CARE · HERBERTPUR
              </span>

              <h1 className="mt-5 text-[clamp(2.2rem,7vw,3.875rem)] font-extrabold leading-[1.08] tracking-tight">
                Take the First Step Towards a{" "}
                <span className="text-[#22e5e5]">
                  Healthier Smile.
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
                Tell us a little about your dental care needs and your
                preferred appointment time. Our clinic will get back to
                you to discuss availability and help you plan your visit.
              </p>

              <div className="mt-8 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap">
                <Link
                  href="#appointment-form"
                  className="btn-cyan w-full justify-center px-6 py-3.5 text-sm min-[420px]:w-auto"
                >
                  Request an Appointment
                  <ArrowRight size={17} />
                </Link>

                <a
                  href="tel:+918057513449"
                  className="btn-dark-glass w-full justify-center px-6 py-3.5 text-sm min-[420px]:w-auto"
                >
                  <Phone size={17} />
                  Call the Clinic
                </a>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-5 border-t border-white/10 pt-6 min-[420px]:grid-cols-3 min-[420px]:gap-3">
                <div className="min-w-0">
                  <p className="text-xl font-extrabold text-[#22e5e5] sm:text-2xl">
                    7 Days
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-400 sm:text-sm">
                    Open Weekly
                  </p>
                </div>

                <div className="min-w-0">
                  <p className="text-xl font-extrabold text-[#22e5e5] sm:text-2xl">
                    9:30 AM
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-400 sm:text-sm">
                    Opening Time
                  </p>
                </div>

                <div className="min-w-0">
                  <p className="break-words text-xl font-extrabold text-[#22e5e5] sm:text-2xl">
                    WhatsApp
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-400 sm:text-sm">
                    Easy Requests
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Appointment Information */}
          <div className="relative z-10 hidden min-w-0 md:col-span-5 md:flex md:justify-end">
            <div className="w-full max-w-sm rounded-3xl border border-white/15 bg-[#0B2024]/75 p-5 shadow-2xl shadow-black/20 backdrop-blur-xl lg:p-7">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#22e5e5]/30 bg-[#22e5e5]/10 text-[#22e5e5]">
                <HeartHandshake size={28} />
              </div>

              <h2 className="mt-6 text-2xl font-bold text-white">
                Let's Plan Your Visit
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-300">
                Share your preferred date and time. Our clinic team
                will get in touch to discuss appointment availability.
              </p>

              <div className="mt-6 space-y-4 border-t border-white/10 pt-5">
                <div className="flex items-center gap-3">
                  <Clock3 size={19} className="shrink-0 text-[#22e5e5]" />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white">
                      Clinic Hours
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      9:30 AM – 5:00 PM
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Lunch: 2:00 PM – 3:00 PM
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone size={19} className="shrink-0 text-[#22e5e5]" />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white">
                      Call Our Clinic
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      +91 80575 13449
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <ShieldCheck size={19} className="shrink-0 text-[#22e5e5]" />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white">
                      Confirmation
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      The clinic confirms availability
                    </p>
                  </div>
                </div>
              </div>

              <Link
                href="#appointment-form"
                className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-[#22e5e5] px-5 py-3.5 text-sm font-bold text-[#071013] transition hover:bg-white"
              >
                Fill Appointment Form
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Appointment Form */}
      <section
        id="appointment-form"
        className="scroll-mt-24 bg-[#F3F9FA] py-14 sm:py-20"
      >
        <div className="mx-auto grid w-full max-w-7xl min-w-0 items-start gap-8 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(280px,0.65fr)] lg:gap-12 lg:px-10">
          {/* Form */}
          <div className="min-w-0 rounded-3xl border border-[#D5E6E9] bg-white p-4 shadow-sm sm:p-7 lg:p-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#0D838E]">
                Book a Visit
              </span>

              <h2 className="mt-3 text-2xl font-bold text-[#0F262B] sm:text-3xl">
                Appointment Details
              </h2>

              <p className="mt-3 text-sm leading-7 text-[#52666B]">
                Complete the form below. Required fields are marked
                with an asterisk (*).
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              {/* Name and Phone */}
              <div className="grid min-w-0 gap-5 sm:grid-cols-2">
                <div className="min-w-0">
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-semibold text-[#263F44]"
                  >
                    Full Name *
                  </label>

                  <input
                    id="name"
                    type="text"
                    required
                    minLength={2}
                    maxLength={80}
                    autoComplete="name"
                    value={formData.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full min-w-0 rounded-xl border border-[#D5E6E9] bg-[#FBFDFD] px-4 py-3.5 text-sm text-[#0F262B] outline-none transition placeholder:text-slate-400 focus:border-[#0D838E] focus:ring-2 focus:ring-[#0D838E]/10"
                  />
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-sm font-semibold text-[#263F44]"
                  >
                    Contact Number *
                  </label>

                  <input
                    id="phone"
                    type="tel"
                    required
                    maxLength={18}
                    autoComplete="tel"
                    value={formData.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    placeholder="+91 00000 00000"
                    className="w-full min-w-0 rounded-xl border border-[#D5E6E9] bg-[#FBFDFD] px-4 py-3.5 text-sm text-[#0F262B] outline-none transition placeholder:text-slate-400 focus:border-[#0D838E] focus:ring-2 focus:ring-[#0D838E]/10"
                  />
                </div>
              </div>

              {/* Age */}
              <div className="min-w-0">
                <label
                  htmlFor="age"
                  className="mb-2 block text-sm font-semibold text-[#263F44]"
                >
                  Patient Age
                  <span className="ml-2 font-normal text-slate-400">
                    (Optional)
                  </span>
                </label>

                <input
                  id="age"
                  type="number"
                  min="1"
                  max="120"
                  value={formData.age}
                  onChange={(e) => updateField("age", e.target.value)}
                  placeholder="Enter patient age"
                  className="w-full min-w-0 rounded-xl border border-[#D5E6E9] bg-[#FBFDFD] px-4 py-3.5 text-sm text-[#0F262B] outline-none transition placeholder:text-slate-400 focus:border-[#0D838E] focus:ring-2 focus:ring-[#0D838E]/10"
                />
              </div>

              {/* Treatment */}
              <div className="min-w-0">
                <label
                  htmlFor="treatment"
                  className="mb-2 block text-sm font-semibold text-[#263F44]"
                >
                  Treatment / Dental Concern *
                </label>

                <select
                  id="treatment"
                  required
                  value={formData.treatment}
                  onChange={(e) =>
                    updateField("treatment", e.target.value)
                  }
                  className="w-full min-w-0 rounded-xl border border-[#D5E6E9] bg-[#FBFDFD] px-4 py-3.5 text-sm text-[#0F262B] outline-none transition focus:border-[#0D838E] focus:ring-2 focus:ring-[#0D838E]/10"
                >
                  <option value="" disabled>
                    Select a treatment or concern
                  </option>

                  {treatmentOptions.map((treatment) => (
                    <option key={treatment} value={treatment}>
                      {treatment}
                    </option>
                  ))}
                </select>

                <p className="mt-2 text-xs leading-5 text-[#71868A]">
                  Not sure which treatment you need? Select General Dental
                  Consultation.
                </p>
              </div>

              {/* Date and Time */}
              <div className="grid min-w-0 gap-5 sm:grid-cols-2">
                <div className="min-w-0">
                  <label
                    htmlFor="date"
                    className="mb-2 block text-sm font-semibold text-[#263F44]"
                  >
                    Preferred Date
                  </label>

                  <input
                    id="date"
                    type="date"
                    min={todayDate || undefined}
                    value={formData.date}
                    onChange={(e) => updateField("date", e.target.value)}
                    className="w-full min-w-0 rounded-xl border border-[#D5E6E9] bg-[#FBFDFD] px-3 py-3.5 text-sm text-[#0F262B] outline-none transition focus:border-[#0D838E] focus:ring-2 focus:ring-[#0D838E]/10 sm:px-4"
                  />
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="time"
                    className="mb-2 block text-sm font-semibold text-[#263F44]"
                  >
                    Preferred Time
                  </label>

                  <select
                    id="time"
                    value={formData.time}
                    onChange={(e) => updateField("time", e.target.value)}
                    className="w-full min-w-0 rounded-xl border border-[#D5E6E9] bg-[#FBFDFD] px-3 py-3.5 text-sm text-[#0F262B] outline-none transition focus:border-[#0D838E] focus:ring-2 focus:ring-[#0D838E]/10 sm:px-4"
                  >
                    {timeOptions.map((time) => (
                      <option key={time} value={time}>
                        {time}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex items-start gap-2 rounded-xl bg-[#EAF6F7] p-3 text-xs leading-6 text-[#416166] sm:p-4">
                <Clock3 size={17} className="mt-0.5 shrink-0 text-[#0D838E]" />
                <p>
                  Clinic hours: Monday–Sunday, 9:30 AM–5:00 PM.
                  Lunch break: 2:00 PM–3:00 PM. Appointment availability
                  must be confirmed by the clinic.
                </p>
              </div>

              {/* Message */}
              <div className="min-w-0">
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-semibold text-[#263F44]"
                >
                  Additional Details
                  <span className="ml-2 font-normal text-slate-400">
                    (Optional)
                  </span>
                </label>

                <textarea
                  id="message"
                  rows={4}
                  maxLength={500}
                  value={formData.message}
                  onChange={(e) => updateField("message", e.target.value)}
                  placeholder="Tell us about your dental concern or any information you would like to share..."
                  className="w-full min-w-0 resize-y rounded-xl border border-[#D5E6E9] bg-[#FBFDFD] px-4 py-3.5 text-sm leading-6 text-[#0F262B] outline-none transition placeholder:text-slate-400 focus:border-[#0D838E] focus:ring-2 focus:ring-[#0D838E]/10"
                />

                <p className="mt-2 text-right text-xs text-slate-400">
                  {formData.message.length}/500 characters
                </p>
              </div>

              {/* Feedback */}
              {error && (
                <div
                  role="alert"
                  className="break-words rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                >
                  {error}
                </div>
              )}

              {success && (
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 px-4 py-4 text-sm leading-6 text-green-800"
                >
                  <CheckCircle2 size={20} className="mt-0.5 shrink-0" />
                  <p>
                    Your WhatsApp appointment request has been prepared.
                    Please send the message in WhatsApp and wait for the
                    clinic to confirm availability.
                  </p>
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                className="flex w-full min-w-0 items-center justify-center gap-2 rounded-full bg-[#0D838E] px-4 py-4 text-center text-xs font-bold text-white shadow-md shadow-[#0D838E]/15 transition duration-200 hover:-translate-y-0.5 hover:bg-[#074A54] sm:gap-3 sm:px-7 sm:text-sm"
              >
                <MessageCircle size={19} className="shrink-0" />
                <span>Request Appointment on WhatsApp</span>
                <ArrowRight size={18} className="shrink-0" />
              </button>

              <p className="text-center text-xs leading-6 text-slate-400">
                Your appointment is not confirmed until the clinic
                responds and confirms an available time.
              </p>
            </form>
          </div>

          {/* Side Information */}
          <aside className="min-w-0 space-y-6 lg:sticky lg:top-28">
            <div className="rounded-3xl bg-[#071719] p-5 text-white shadow-lg sm:p-8">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#18D3D0]/30 bg-[#18D3D0]/10 text-[#35D9D6]">
                <HeartHandshake size={28} />
              </div>

              <h2 className="mt-6 text-2xl font-bold">
                We're Here to Help
              </h2>

              <p className="mt-4 text-sm leading-7 text-slate-300">
                Have questions before requesting an appointment?
                Contact our clinic directly about your enquiry.
              </p>

              <a
                href="tel:+918057513449"
                className="mt-7 inline-flex w-full items-center justify-center gap-3 rounded-full border border-[#35D9D6]/50 px-4 py-3.5 text-sm font-bold text-[#35D9D6] transition hover:bg-[#35D9D6] hover:text-[#071719]"
              >
                <Phone size={18} />
                +91 80575 13449
              </a>
            </div>

            <div className="rounded-3xl border border-[#D5E6E9] bg-white p-5 shadow-sm sm:p-8">
              <h3 className="text-lg font-bold text-[#0F262B]">
                Clinic Information
              </h3>

              <div className="mt-6 space-y-6">
                <div className="flex min-w-0 items-start gap-3 sm:gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E3F5F5] text-[#0D838E]">
                    <MapPin size={21} />
                  </div>

                  <div className="min-w-0">
                    <p className="font-semibold text-[#263F44]">
                      Our Location
                    </p>
                    <p className="mt-2 break-words text-sm leading-6 text-[#71868A]">
                      Dehradun Road, near Punjab &amp; Sind Bank,
                      Herbertpur, Uttarakhand 248142, India
                    </p>
                    <a
                      href="https://maps.app.goo.gl/FP9XAi5HY2YAALY39"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-sm font-bold text-[#0D838E] hover:underline"
                    >
                      Get Directions <ArrowRight size={15} />
                    </a>
                  </div>
                </div>

                <div className="flex min-w-0 items-start gap-3 sm:gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E3F5F5] text-[#0D838E]">
                    <Clock3 size={21} />
                  </div>

                  <div className="min-w-0">
                    <p className="font-semibold text-[#263F44]">
                      Opening Hours
                    </p>
                    <p className="mt-2 text-sm leading-6 text-[#71868A]">
                      Monday – Sunday
                      <br />
                      9:30 AM – 5:00 PM
                      <br />
                      Lunch: 2:00 PM – 3:00 PM
                    </p>
                  </div>
                </div>

                <div className="flex min-w-0 items-start gap-3 sm:gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E3F5F5] text-[#0D838E]">
                    <ShieldCheck size={21} />
                  </div>

                  <div className="min-w-0">
                    <p className="font-semibold text-[#263F44]">
                      Appointment Confirmation
                    </p>
                    <p className="mt-2 text-sm leading-6 text-[#71868A]">
                      Your preferred date and time are requests.
                      The clinic will confirm availability.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#D5E6E9] bg-[#EAF6F7] p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <UserRound className="shrink-0 text-[#0D838E]" size={22} />
                <h3 className="font-bold text-[#0F262B]">
                  Need Help?
                </h3>
              </div>

              <p className="mt-3 text-sm leading-7 text-[#52666B]">
                You can also visit our Contact page for clinic
                information and other ways to reach us.
              </p>

              <Link
                href="/contact"
                className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#0D838E]"
              >
                Contact Us <ArrowRight size={16} />
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
