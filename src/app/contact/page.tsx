
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (name.trim().length < 2) {
      setError("Please enter your name.");
      return;
    }

    if (!/^[0-9+\-\s()]{7,18}$/.test(phone.trim())) {
      setError("Please enter a valid phone number.");
      return;
    }

    if (!subject || message.trim().length < 3) {
      setError("Please complete all the required fields.");
      return;
    }

    const whatsappMessage = [
      "Hello Family Dental Care!",
      "",
      "I have a general enquiry.",
      "",
      "Name: " + name.trim(),
      "Phone: " + phone.trim(),
      "Subject: " + subject,
      "Message: " + message.trim(),
    ].join("\n");

    const whatsappUrl =
      "https://wa.me/918057513449?text=" +
      encodeURIComponent(whatsappMessage);

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <main className="overflow-hidden bg-white">
      {/* HERO SECTION - MATCHING HOME PAGE */}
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
              <MapPin size={15} />
              FAMILY DENTAL CARE · HERBERTPUR
            </span>

            <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-[62px]">
              We're Here to Help{" "}
              <span className="text-[#22e5e5]">
                Your Smile Matters.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
              Have a question or want to visit our clinic? Get in
              touch with Family Dental Care. We will be happy to
              hear from you and help with your enquiry.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="tel:+918057513449"
                className="btn-cyan px-7 py-3.5 text-sm"
              >
                <Phone size={17} />
                Call Our Clinic
              </a>

              <a
                href="https://wa.me/918057513449"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-dark-glass px-7 py-3.5 text-sm"
              >
                <MessageCircle size={17} />
                WhatsApp Us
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
                  Herbertpur
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-400 sm:text-sm">
                  Our Location
                </p>
              </div>
            </div>
          </div>

          {/* Right-side contact information card */}
          <div className="relative z-10 hidden md:col-span-5 md:flex md:justify-end">
            <div className="w-full max-w-sm rounded-3xl border border-white/15 bg-[#0B2024]/75 p-7 shadow-2xl shadow-black/20 backdrop-blur-xl">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#22e5e5]/30 bg-[#22e5e5]/10 text-[#22e5e5]">
                <MessageCircle size={28} />
              </div>

              <h2 className="mt-6 text-2xl font-bold text-white">
                Get in Touch
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-300">
                Whether you have a question about dental care or
                want to plan a visit, our clinic is here to help.
              </p>

              <div className="mt-6 space-y-5 border-t border-white/10 pt-5">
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
                  <Mail size={19} className="shrink-0 text-[#22e5e5]" />
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Email Us
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      dribu80@gmail.com
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Clock3 size={19} className="shrink-0 text-[#22e5e5]" />
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Opening Hours
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      9:30 AM – 5:00 PM
                    </p>
                  </div>
                </div>
              </div>

              <Link
                href="#contact-enquiry"
                className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-[#22e5e5] px-5 py-3.5 text-sm font-bold text-[#071013] transition hover:bg-white"
              >
                Send an Enquiry
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT DETAILS */}
      <section className="bg-[#F3F9FA] px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#0D838E]">
              Get in Touch
            </span>

            <h2 className="mt-4 text-3xl font-bold text-[#0F262B] sm:text-4xl">
              We'd Love to Hear From You
            </h2>

            <p className="mt-4 text-sm leading-8 text-[#52666B] sm:text-base">
              Contact us by phone, email or visit our dental
              clinic in Herbertpur.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <a
              href="tel:+918057513449"
              className="rounded-2xl border border-[#D5E6E9] bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E3F5F5] text-2xl text-[#0D838E]">
                ☎
              </div>

              <h3 className="mt-5 text-lg font-bold text-[#0F262B]">
                Call Us
              </h3>

              <p className="mt-3 text-sm text-[#52666B]">
                +91 80575 13449
              </p>

              <span className="mt-5 block text-sm font-bold text-[#0D838E]">
                Call Now →
              </span>
            </a>

            <a
              href="mailto:dribu80@gmail.com"
              className="rounded-2xl border border-[#D5E6E9] bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E3F5F5] text-2xl text-[#0D838E]">
                ✉
              </div>

              <h3 className="mt-5 text-lg font-bold text-[#0F262B]">
                Email Us
              </h3>

              <p className="mt-3 break-all text-sm text-[#52666B]">
                dribu80@gmail.com
              </p>

              <span className="mt-5 block text-sm font-bold text-[#0D838E]">
                Send Email →
              </span>
            </a>

            <a
              href="https://maps.app.goo.gl/FP9XAi5HY2YAALY39"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border border-[#D5E6E9] bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E3F5F5] text-2xl text-[#0D838E]">
                ⌖
              </div>

              <h3 className="mt-5 text-lg font-bold text-[#0F262B]">
                Visit Us
              </h3>

              <p className="mt-3 text-sm leading-6 text-[#52666B]">
                Dehradun Road, near Punjab & Sind Bank,
                Herbertpur, Uttarakhand 248142
              </p>

              <span className="mt-5 block text-sm font-bold text-[#0D838E]">
                Get Directions →
              </span>
            </a>

            <div className="rounded-2xl border border-[#D5E6E9] bg-white p-7 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E3F5F5] text-2xl text-[#0D838E]">
                ◷
              </div>

              <h3 className="mt-5 text-lg font-bold text-[#0F262B]">
                Opening Hours
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#52666B]">
                Monday – Sunday
                <br />
                9:30 AM – 5:00 PM
                <br />
                Lunch: 2:00 PM – 3:00 PM
              </p>

              <span className="mt-5 block text-sm font-bold text-[#0D838E]">
                Open Daily
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* FORM AND MAP */}
      <section className="bg-white px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:gap-14">
          {/* ENQUIRY FORM */}
          <div
            id="contact-enquiry"
            className="rounded-3xl border border-[#D5E6E9] bg-white p-6 shadow-sm sm:p-9"
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#0D838E]">
              Send an Enquiry
            </span>

            <h2 className="mt-4 text-3xl font-bold text-[#0F262B]">
              How Can We Help You?
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#52666B]">
              Fill in the form below and send your enquiry
              directly to our clinic through WhatsApp.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-sm font-semibold text-[#263F44]"
                >
                  Your Name *
                </label>

                <input
                  id="contact-name"
                  type="text"
                  required
                  minLength={2}
                  maxLength={80}
                  value={name}
                  onChange={(event) => {
                    setName(event.target.value);
                    setError("");
                  }}
                  placeholder="Enter your full name"
                  className="w-full rounded-xl border border-[#D5E6E9] bg-[#FBFDFD] px-4 py-3.5 text-sm text-[#0F262B] outline-none focus:border-[#0D838E] focus:ring-2 focus:ring-[#0D838E]/10"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-phone"
                  className="mb-2 block text-sm font-semibold text-[#263F44]"
                >
                  Contact Number *
                </label>

                <input
                  id="contact-phone"
                  type="tel"
                  required
                  maxLength={18}
                  value={phone}
                  onChange={(event) => {
                    setPhone(event.target.value);
                    setError("");
                  }}
                  placeholder="+91 00000 00000"
                  className="w-full rounded-xl border border-[#D5E6E9] bg-[#FBFDFD] px-4 py-3.5 text-sm text-[#0F262B] outline-none focus:border-[#0D838E] focus:ring-2 focus:ring-[#0D838E]/10"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-sm font-semibold text-[#263F44]"
                >
                  Subject *
                </label>

                <select
                  id="contact-subject"
                  required
                  value={subject}
                  onChange={(event) => {
                    setSubject(event.target.value);
                    setError("");
                  }}
                  className="w-full rounded-xl border border-[#D5E6E9] bg-[#FBFDFD] px-4 py-3.5 text-sm text-[#0F262B] outline-none focus:border-[#0D838E] focus:ring-2 focus:ring-[#0D838E]/10"
                >
                  <option value="" disabled>
                    Select your enquiry
                  </option>
                  <option value="General Enquiry">General Enquiry</option>
                  <option value="Dental Treatment">Dental Treatment</option>
                  <option value="Appointment Enquiry">Appointment Enquiry</option>
                  <option value="Clinic Information">Clinic Information</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-semibold text-[#263F44]"
                >
                  Your Message *
                </label>

                <textarea
                  id="contact-message"
                  required
                  minLength={3}
                  maxLength={1000}
                  rows={5}
                  value={message}
                  onChange={(event) => {
                    setMessage(event.target.value);
                    setError("");
                  }}
                  placeholder="Write your enquiry here..."
                  className="w-full resize-y rounded-xl border border-[#D5E6E9] bg-[#FBFDFD] px-4 py-3.5 text-sm leading-7 text-[#0F262B] outline-none focus:border-[#0D838E] focus:ring-2 focus:ring-[#0D838E]/10"
                />

                <p className="mt-2 text-right text-xs text-[#71868A]">
                  {message.length}/1000 characters
                </p>
              </div>

              {error && (
                <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full rounded-full bg-[#0D838E] px-6 py-4 text-sm font-bold text-white shadow-sm transition hover:bg-[#074A54]"
              >
                Send Enquiry on WhatsApp →
              </button>

              <p className="text-center text-xs leading-6 text-[#71868A]">
                WhatsApp will open with your message prepared.
                You must press Send in WhatsApp to contact the clinic.
              </p>
            </form>
          </div>

          {/* LOCATION */}
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#0D838E]">
              Find Our Clinic
            </span>

            <h2 className="mt-4 text-3xl font-bold text-[#0F262B]">
              Visit Family Dental Care
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#52666B]">
              Dehradun Road, near Punjab & Sind Bank,
              Herbertpur, Uttarakhand 248142, India.
            </p>

            <div className="mt-7 overflow-hidden rounded-3xl border border-[#D5E6E9] bg-[#F3F9FA] shadow-sm">
              <iframe
                title="Family Dental Care location"
                src="https://maps.google.com/maps?q=Family%20Dental%20Care%2C%20Herbertpur%2C%20Uttarakhand&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="390"
                loading="lazy"
                className="block w-full border-0"
              />

              <div className="p-5">
                <p className="font-bold text-[#0F262B]">
                  Family Dental Care – Implant & Orthodontic Center
                </p>

                <p className="mt-2 text-sm leading-6 text-[#71868A]">
                  Herbertpur, Uttarakhand 248142
                </p>

                <a
                  href="https://maps.app.goo.gl/FP9XAi5HY2YAALY39"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center justify-center rounded-full bg-[#0D838E] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#074A54]"
                >
                  Get Directions →
                </a>
              </div>
            </div>

            {/* FACEBOOK */}
            <a
              href="https://www.facebook.com/FDCUK/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 flex items-center justify-between gap-4 rounded-2xl border border-[#D5E6E9] bg-[#F3F9FA] p-6 transition hover:border-[#0D838E]"
            >
              <div>
                <h3 className="font-bold text-[#0F262B]">
                  Follow Us on Facebook
                </h3>
                <p className="mt-2 text-sm text-[#52666B]">
                  Visit our official Facebook page.
                </p>
              </div>

              <span className="text-xl font-bold text-[#0D838E]">
                →
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* APPOINTMENT CTA */}
      <section className="bg-[#F3F9FA] px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-6xl rounded-3xl bg-[#071719] px-7 py-12 text-center text-white sm:px-12 sm:py-16">
          <span className="text-3xl text-[#35D9D6]">
            ✦
          </span>

          <h2 className="mt-5 text-3xl font-bold sm:text-4xl">
            Looking to Book a Dental Visit?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-slate-300 sm:text-base">
            Take the next step towards caring for your smile.
            Send us an appointment request and contact our
            clinic for availability.
          </p>

          <Link
            href="/appointment"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-[#0D838E] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#18A8DC]"
          >
            Book Appointment →
          </Link>
        </div>
      </section>
    </main>
  );
}
