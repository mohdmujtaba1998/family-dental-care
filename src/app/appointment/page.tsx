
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
  "Evening",
  "Any convenient time",
];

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
    const now = new Date();
    const localDate = new Date(
      now.getTime() - now.getTimezoneOffset() * 60000
    );

    setTodayDate(localDate.toISOString().split("T")[0]);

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

    if (!/^[0-9+\-\s()]{7,18}$/.test(phone)) {
      setError("Please enter a valid contact number.");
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

    const whatsappMessage = [
      "Hello Family Dental Care!",
      "",
      "I would like to request a dental appointment.",
      "",
      `Patient Name: ${name}`,
      `Contact Number: ${phone}`,
      `Age: ${age || "Not provided"}`,
      `Treatment / Concern: ${formData.treatment}`,
      `Preferred Date: ${formData.date || "Flexible"}`,
      `Preferred Time: ${formData.time}`,
      `Additional Details: ${message || "None"}`,
      "",
      "Please let me know the available appointment time and confirm my request.",
    ].join("\n");

    const whatsappUrl = `https://wa.me/918057513449?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setSuccess(true);
  };

  return (
    <main className="overflow-hidden bg-white">
      {/* Hero Section - Matching Home Page */}
      <section className="relative isolate overflow-hidden bg-[#071013] text-white">
        {/* Background gradients */}
        <div
          className="absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(circle at 78% 35%, rgba(16,132,148,0.34), transparent 40%), radial-gradient(circle at 12% 82%, rgba(34,229,229,0.12), transparent 36%)",
          }}
        />

        {/* Right-side clinic image */}
        <div className="absolute inset-y-0 right-0 -z-10 hidden w-[56%] md:block">
          <img
            src="/images/hero-clinic.jpg"
            alt="Family Dental Care clinic"
            className="h-full w-full object-cover opacity-40"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#071013] via-[#071013]/55 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071013]/70 via-transparent to-[#071013]/20" />
        </div>

        {/* Hero content */}
        <div className="clinic-container relative grid min-h-[590px] items-center gap-12 py-14 md:min-h-[650px] md:grid-cols-12 md:py-22">
          <div className="relative z-10 max-w-2xl md:col-span-7">
            <span className="eyebrow-cyan">
              <CalendarDays size={15} />
              FAMILY DENTAL CARE · HERBERTPUR
            </span>

            <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-[62px]">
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

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="#appointment-form"
                className="btn-cyan px-7 py-3.5 text-sm"
              >
                Request an Appointment
                <ArrowRight size={17} />
              </Link>

              <a
                href="tel:+918057513449"
                className="btn-dark-glass px-7 py-3.5 text-sm"
              >
                <Phone size={17} />
                Call the Clinic
              </a>
            </div>

            {/* Hero highlights */}
            <div className="mt-11 grid max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-6">
              <div>
                <p className="text-xl font-extrabold text-[#22e5e5] sm:text-2xl">
                  7 Days
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-400 sm:text-sm">
                  Open Weekly
                </p>
              </div>

              <div>
                <p className="text-xl font-extrabold text-[#22e5e5] sm:text-2xl">
                  9:30 AM
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-400 sm:text-sm">
                  Opening Time
                </p>
              </div>

              <div>
                <p className="text-xl font-extrabold text-[#22e5e5] sm:text-2xl">
                  WhatsApp
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-400 sm:text-sm">
                  Easy Requests
                </p>
              </div>
            </div>
          </div>

          {/* Right-side appointment information */}
          <div className="relative z-10 hidden md:col-span-5 md:flex md:justify-end">
            <div className="w-full max-w-sm rounded-3xl border border-white/15 bg-[#0B2024]/75 p-7 shadow-2xl shadow-black/20 backdrop-blur-xl">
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
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Clinic Hours
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      9:30 AM – 5:00 PM
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone size={19} className="shrink-0 text-[#22e5e5]" />
                  <div>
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
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Confirmation
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Appointment confirmed by the clinic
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
        className="bg-[#F3F9FA] py-16 sm:py-20"
      >
        <div className="mx-auto grid max-w-7xl items-start gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_0.65fr] lg:gap-14 lg:px-10">
          {/* Form */}
          <div className="rounded-3xl border border-[#D5E6E9] bg-white p-6 shadow-sm sm:p-9 lg:p-10">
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
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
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
                    className="w-full rounded-xl border border-[#D5E6E9] bg-[#FBFDFD] px-4 py-3.5 text-sm text-[#0F262B] outline-none transition placeholder:text-slate-400 focus:border-[#0D838E] focus:ring-2 focus:ring-[#0D838E]/10"
                  />
                </div>

                <div>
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
                    className="w-full rounded-xl border border-[#D5E6E9] bg-[#FBFDFD] px-4 py-3.5 text-sm text-[#0F262B] outline-none transition placeholder:text-slate-400 focus:border-[#0D838E] focus:ring-2 focus:ring-[#0D838E]/10"
                  />
                </div>
              </div>

              {/* Age */}
              <div>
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
                  className="w-full rounded-xl border border-[#D5E6E9] bg-[#FBFDFD] px-4 py-3.5 text-sm text-[#0F262B] outline-none transition placeholder:text-slate-400 focus:border-[#0D838E] focus:ring-2 focus:ring-[#0D838E]/10"
                />
              </div>

              {/* Treatment */}
              <div>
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
                  className="w-full rounded-xl border border-[#D5E6E9] bg-[#FBFDFD] px-4 py-3.5 text-sm text-[#0F262B] outline-none transition focus:border-[#0D838E] focus:ring-2 focus:ring-[#0D838E]/10"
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

                <p className="mt-2 text-xs text-[#71868A]">
                  Not sure which treatment you need? Select General Dental
                  Consultation.
                </p>
              </div>

              {/* Date and Time */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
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
                    className="w-full rounded-xl border border-[#D5E6E9] bg-[#FBFDFD] px-4 py-3.5 text-sm text-[#0F262B] outline-none transition focus:border-[#0D838E] focus:ring-2 focus:ring-[#0D838E]/10"
                  />
                </div>

                <div>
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
                    className="w-full rounded-xl border border-[#D5E6E9] bg-[#FBFDFD] px-4 py-3.5 text-sm text-[#0F262B] outline-none transition focus:border-[#0D838E] focus:ring-2 focus:ring-[#0D838E]/10"
                  >
                    {timeOptions.map((time) => (
                      <option key={time} value={time}>
                        {time}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <p className="flex items-start gap-2 rounded-xl bg-[#EAF6F7] p-4 text-xs leading-6 text-[#416166]">
                <Clock3 size={17} className="mt-0.5 shrink-0 text-[#0D838E]" />
                Clinic hours: Monday–Sunday, 9:30 AM–5:00 PM.
                Lunch break: 2:00 PM–3:00 PM. Appointment availability
                must be confirmed by the clinic.
              </p>

              {/* Message */}
              <div>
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
                  className="w-full resize-y rounded-xl border border-[#D5E6E9] bg-[#FBFDFD] px-4 py-3.5 text-sm leading-6 text-[#0F262B] outline-none transition placeholder:text-slate-400 focus:border-[#0D838E] focus:ring-2 focus:ring-[#0D838E]/10"
                />

                <p className="mt-2 text-right text-xs text-slate-400">
                  {formData.message.length}/500 characters
                </p>
              </div>

              {/* Feedback */}
              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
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
                  Your WhatsApp appointment request has been prepared.
                  Please send the message in WhatsApp and wait for the
                  clinic to confirm availability.
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 rounded-full bg-[#0D838E] px-7 py-4 text-sm font-bold text-white shadow-md shadow-[#0D838E]/15 transition duration-200 hover:-translate-y-0.5 hover:bg-[#074A54]"
              >
                <MessageCircle size={19} />
                Request Appointment on WhatsApp
                <ArrowRight size={18} />
              </button>

              <p className="text-center text-xs leading-6 text-slate-400">
                Your appointment is not confirmed until the clinic
                responds and confirms an available time.
              </p>
            </form>
          </div>

          {/* Side Information */}
          <aside className="space-y-6 lg:sticky lg:top-28">
            <div className="rounded-3xl bg-[#071719] p-7 text-white shadow-lg sm:p-8">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#18D3D0]/30 bg-[#18D3D0]/10 text-[#35D9D6]">
                <HeartHandshake size={28} />
              </div>

              <h2 className="mt-6 text-2xl font-bold">
                We're Here to Help
              </h2>

              <p className="mt-4 text-sm leading-7 text-slate-300">
                Have questions before requesting an appointment?
                Contact our clinic directly and we will help you with
                your enquiry.
              </p>

              <a
                href="tel:+918057513449"
                className="mt-7 inline-flex w-full items-center justify-center gap-3 rounded-full border border-[#35D9D6]/50 px-5 py-3.5 text-sm font-bold text-[#35D9D6] transition hover:bg-[#35D9D6] hover:text-[#071719]"
              >
                <Phone size={18} />
                +91 80575 13449
              </a>
            </div>

            <div className="rounded-3xl border border-[#D5E6E9] bg-white p-7 shadow-sm sm:p-8">
              <h3 className="text-lg font-bold text-[#0F262B]">
                Clinic Information
              </h3>

              <div className="mt-6 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E3F5F5] text-[#0D838E]">
                    <MapPin size={21} />
                  </div>

                  <div>
                    <p className="font-semibold text-[#263F44]">
                      Our Location
                    </p>
                    <p className="mt-2 text-sm leading-6 text-[#71868A]">
                      Dehradun Road, near Punjab & Sind Bank,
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

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E3F5F5] text-[#0D838E]">
                    <Clock3 size={21} />
                  </div>

                  <div>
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

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E3F5F5] text-[#0D838E]">
                    <ShieldCheck size={21} />
                  </div>

                  <div>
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

            <div className="rounded-2xl border border-[#D5E6E9] bg-[#EAF6F7] p-6">
              <div className="flex items-center gap-3">
                <UserRound className="text-[#0D838E]" size={22} />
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
