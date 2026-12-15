
"use client";

import { useState, type FormEvent, type ChangeEvent } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ExternalLink,
  CheckCircle2,
} from "lucide-react";

const PHONE = "+91 80575 13449";
const PHONE_LINK = "tel:+918057513449";
const WHATSAPP_NUMBER = "918057513449";
const EMAIL = "dribu80@gmail.com";
const MAP_LINK = "https://maps.app.goo.gl/FP9XAi5HY2YAALY39";
const FACEBOOK_LINK = "https://www.facebook.com/FDCUK/";

type ContactFormData = {
  name: string;
  phone: string;
  subject: string;
  message: string;
};

const initialFormData: ContactFormData = {
  name: "",
  phone: "",
  subject: "",
  message: "",
};

const contactCards = [
  {
    title: "Call Our Clinic",
    detail: PHONE,
    description: "Speak with our clinic team.",
    icon: Phone,
    link: PHONE_LINK,
    linkText: "Call Now",
  },
  {
    title: "Email Us",
    detail: EMAIL,
    description: "Send us your questions and enquiries.",
    icon: Mail,
    link: `mailto:${EMAIL}`,
    linkText: "Send Email",
  },
  {
    title: "Visit Our Clinic",
    detail: "Herbertpur, Uttarakhand",
    description:
      "Dehradun Road, near Punjab & Sind Bank, Herbertpur, Uttarakhand 248142, India",
    icon: MapPin,
    link: MAP_LINK,
    linkText: "Get Directions",
  },
  {
    title: "Opening Hours",
    detail: "9:30 AM – 5:00 PM",
    description: "Monday to Sunday. Lunch break: 2:00 PM – 3:00 PM.",
    icon: Clock3,
    link: "",
    linkText: "",
  },
];

export default function ContactPage() {
  const [formData, setFormData] =
    useState<ContactFormData>(initialFormData);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState("");

  const handleChange = (
    event: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
    setSuccess("");
    setWhatsappUrl("");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const name = formData.name.trim();
    const phone = formData.phone.trim();
    const subject = formData.subject.trim();
    const message = formData.message.trim();

    if (name.length < 2) {
      setError("Please enter your name.");
      return;
    }

    if (name.length > 80) {
      setError("Name must be 80 characters or fewer.");
      return;
    }

    if (!/^[0-9+\-\s()]{7,18}$/.test(phone)) {
      setError("Please enter a valid phone number.");
      return;
    }

    if (!subject) {
      setError("Please select an enquiry subject.");
      return;
    }

    if (message.length < 3) {
      setError("Please enter a message.");
      return;
    }

    if (message.length > 1000) {
      setError("Your message must be 1000 characters or fewer.");
      return;
    }

    const whatsappMessage = [
      "Hello Family Dental Care,",
      "",
      "I would like to make an enquiry.",
      "",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Subject: ${subject}`,
      `Message: ${message}`,
      "",
      "Thank you.",
    ].join("\n");

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    setWhatsappUrl(url);

    const openedWindow = window.open(
      url,
      "_blank",
      "noopener,noreferrer"
    );

    if (openedWindow) {
      setSuccess(
        "WhatsApp has opened with your message prepared. Please press Send in WhatsApp to contact the clinic."
      );
    } else {
      setSuccess(
        "Your message is ready. Click the button below to continue to WhatsApp."
      );
    }
  };

  return (
    <main className="min-w-0 overflow-x-clip bg-white text-[#0F262B]">

      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden bg-[#0F262B]">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_85%_20%,rgba(24,168,220,0.22),transparent_35%),radial-gradient(circle_at_10%_90%,rgba(13,131,142,0.22),transparent_35%)]" />

        <div className="clinic-container px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid min-w-0 items-center gap-10 lg:grid-cols-2 lg:gap-16">

            <div className="min-w-0">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-[#56C2C4]">
                <MessageCircle size={16} />
                Get in Touch
              </span>

              <h1 className="mt-6 break-words text-[clamp(2.3rem,7vw,4.5rem)] font-bold leading-[1.08] tracking-tight text-white">
                Let&apos;s Talk About{" "}
                <span className="text-[#56C2C4]">Your Smile.</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-7 text-white/70 sm:text-lg sm:leading-8">
                Have a question or need help with your dental visit? Get in
                touch with Family Dental Care. We are here to help with your
                enquiries.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={PHONE_LINK}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#18A8DC] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1195C5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <Phone size={17} />
                  Call Our Clinic
                </a>

                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <MessageCircle size={17} />
                  WhatsApp Us
                </a>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-3 min-[380px]:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                  <p className="text-xl font-bold text-white">7 Days</p>
                  <p className="mt-1 text-xs text-white/55">
                    Open Every Week
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                  <p className="text-xl font-bold text-white">9:30 AM</p>
                  <p className="mt-1 text-xs text-white/55">
                    Opening Time
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                  <p className="break-words text-lg font-bold text-white">
                    Herbertpur
                  </p>
                  <p className="mt-1 text-xs text-white/55">
                    Our Location
                  </p>
                </div>
              </div>
            </div>

            {/* HERO IMAGE CARD */}
            <div className="mx-auto w-full max-w-md min-w-0">
              <div className="rounded-[28px] border border-white/15 bg-white p-5 shadow-2xl sm:p-7">

                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#E6F7FB] text-[#0D838E]">
                    <MapPin size={23} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#0D838E]">
                      Find Our Clinic
                    </p>

                    <h2 className="mt-1 text-lg font-bold text-[#0F262B]">
                      Family Dental Care
                    </h2>
                  </div>
                </div>

                <img
                  src="/images/hero-clinic.jpg"
                  alt="Family Dental Care clinic"
                  className="mt-6 h-48 w-full rounded-2xl object-cover sm:h-56"
                />

                <p className="mt-5 break-words text-sm leading-6 text-[#4A6166]">
                  Dehradun Road, near Punjab & Sind Bank, Herbertpur,
                  Uttarakhand 248142, India
                </p>

                <a
                  href={MAP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#0D838E] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#074A54]"
                >
                  <MapPin size={17} />
                  Get Directions
                  <ExternalLink size={15} />
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CONTACT INFORMATION */}
      <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="clinic-container">

          <div className="mx-auto mb-10 max-w-2xl text-center">
            <span className="eyebrow-teal">
              CONTACT INFORMATION
            </span>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0F262B] sm:text-4xl">
              We&apos;re Just a{" "}
              <span className="text-[#0D838E]">Message Away.</span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#4A6166] sm:text-base">
              Choose the most convenient way to reach Family Dental Care.
            </p>
          </div>

          <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {contactCards.map((card) => {
              const Icon = card.icon;

              return (
                <div
                  key={card.title}
                  className="group flex min-w-0 flex-col rounded-3xl border border-[#D5E6E9] bg-[#F4FAFB] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#56C2C4] hover:bg-white hover:shadow-xl sm:p-7"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D9F2F4] text-[#0D838E] transition group-hover:bg-[#0D838E] group-hover:text-white">
                    <Icon size={22} />
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-[#0F262B]">
                    {card.title}
                  </h3>

                  <p className="mt-2 break-words text-base font-semibold text-[#0D838E]">
                    {card.detail}
                  </p>

                  <p className="mt-2 flex-1 break-words text-sm leading-6 text-[#4A6166]">
                    {card.description}
                  </p>

                  {card.link && (
                    <a
                      href={card.link}
                      target={
                        card.link.startsWith("http") ? "_blank" : undefined
                      }
                      rel={
                        card.link.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#0D838E] transition hover:gap-3"
                    >
                      {card.linkText}
                      <ArrowRight size={16} />
                    </a>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* CONTACT FORM AND MAP */}
      <section
        id="contact-enquiry"
        className="scroll-mt-28 bg-[#F4FAFB] px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="clinic-container">
          <div className="grid min-w-0 items-start gap-8 lg:grid-cols-2 lg:gap-12">

            {/* CONTACT FORM */}
            <div className="min-w-0 rounded-3xl border border-[#D5E6E9] bg-white p-5 shadow-sm sm:p-8 lg:p-9">

              <span className="eyebrow-cyan">
                SEND AN ENQUIRY
              </span>

              <h2 className="mt-4 text-2xl font-bold tracking-tight text-[#0F262B] sm:text-3xl">
                How Can We Help You?
              </h2>

              <p className="mt-3 text-sm leading-7 text-[#4A6166]">
                Fill in the details below. Your message will be prepared in
                WhatsApp so you can send it directly to our clinic.
              </p>

              <form onSubmit={handleSubmit} className="mt-8 space-y-5">

                <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="min-w-0">
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block text-sm font-semibold text-[#0F262B]"
                    >
                      Your Name *
                    </label>

                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      autoComplete="name"
                      maxLength={80}
                      required
                      className="min-h-12 w-full min-w-0 rounded-xl border border-[#D5E6E9] bg-[#F9FCFC] px-4 py-3 text-sm text-[#0F262B] outline-none transition placeholder:text-[#91A3A6] focus:border-[#18A8DC] focus:ring-2 focus:ring-[#18A8DC]/15"
                    />
                  </div>

                  <div className="min-w-0">
                    <label
                      htmlFor="contact-phone"
                      className="mb-2 block text-sm font-semibold text-[#0F262B]"
                    >
                      Phone Number *
                    </label>

                    <input
                      id="contact-phone"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter phone number"
                      autoComplete="tel"
                      maxLength={18}
                      required
                      className="min-h-12 w-full min-w-0 rounded-xl border border-[#D5E6E9] bg-[#F9FCFC] px-4 py-3 text-sm text-[#0F262B] outline-none transition placeholder:text-[#91A3A6] focus:border-[#18A8DC] focus:ring-2 focus:ring-[#18A8DC]/15"
                    />
                  </div>
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="contact-subject"
                    className="mb-2 block text-sm font-semibold text-[#0F262B]"
                  >
                    Enquiry Subject *
                  </label>

                  <select
                    id="contact-subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="min-h-12 w-full min-w-0 rounded-xl border border-[#D5E6E9] bg-[#F9FCFC] px-4 py-3 text-sm text-[#0F262B] outline-none transition focus:border-[#18A8DC] focus:ring-2 focus:ring-[#18A8DC]/15"
                  >
                    <option value="">
                      Select an enquiry subject
                    </option>
                    <option value="General Enquiry">
                      General Enquiry
                    </option>
                    <option value="Dental Appointment">
                      Dental Appointment
                    </option>
                    <option value="Treatment Information">
                      Treatment Information
                    </option>
                    <option value="Clinic Location and Timing">
                      Clinic Location and Timing
                    </option>
                    <option value="Other">
                      Other
                    </option>
                  </select>
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block text-sm font-semibold text-[#0F262B]"
                  >
                    Your Message *
                  </label>

                  <textarea
                    id="contact-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us how we can help..."
                    rows={5}
                    maxLength={1000}
                    required
                    className="min-h-32 w-full min-w-0 resize-y rounded-xl border border-[#D5E6E9] bg-[#F9FCFC] px-4 py-3 text-sm text-[#0F262B] outline-none transition placeholder:text-[#91A3A6] focus:border-[#18A8DC] focus:ring-2 focus:ring-[#18A8DC]/15"
                  />

                  <p className="mt-1 text-right text-xs text-[#91A3A6]">
                    {formData.message.length}/1000
                  </p>
                </div>

                {error && (
                  <p
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                  >
                    {error}
                  </p>
                )}

                {success && (
                  <div
                    role="status"
                    className="rounded-xl border border-[#B9E5D7] bg-[#F0FAF5] p-4 text-sm leading-6 text-[#176B4B]"
                  >
                    <div className="flex items-start gap-2">
                      <CheckCircle2
                        size={19}
                        className="mt-0.5 shrink-0"
                      />
                      <p>{success}</p>
                    </div>

                    {whatsappUrl && (
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex min-h-10 items-center gap-2 rounded-full bg-[#0D838E] px-4 py-2 font-semibold text-white hover:bg-[#074A54]"
                      >
                        Continue to WhatsApp
                        <ExternalLink size={15} />
                      </a>
                    )}
                  </div>
                )}

                <button
                  type="submit"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#0D838E] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#0D838E]/15 transition hover:-translate-y-0.5 hover:bg-[#074A54] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D838E] focus-visible:ring-offset-2"
                >
                  <Send size={17} />
                  Prepare WhatsApp Message
                  <ArrowRight size={17} />
                </button>

                <p className="text-center text-xs leading-5 text-[#91A3A6]">
                  Your enquiry is not sent until you press Send in WhatsApp.
                </p>

              </form>
            </div>

            {/* MAP AND FACEBOOK */}
            <div className="min-w-0 space-y-6">

              <div>
                <span className="eyebrow-teal">
                  OUR LOCATION
                </span>

                <h2 className="mt-4 text-2xl font-bold tracking-tight text-[#0F262B] sm:text-3xl">
                  Visit Family Dental Care
                </h2>

                <p className="mt-3 break-words text-sm leading-7 text-[#4A6166]">
                  Dehradun Road, near Punjab & Sind Bank, Herbertpur,
                  Uttarakhand 248142, India
                </p>
              </div>

              <div className="overflow-hidden rounded-3xl border border-[#D5E6E9] bg-white p-2 shadow-sm">
                <div className="aspect-[4/3] min-h-[260px] overflow-hidden rounded-2xl sm:aspect-[16/10] lg:aspect-[4/3]">
                  <iframe
                    title="Family Dental Care location map"
                    src="https://maps.google.com/maps?q=Family%20Dental%20Care%2C%20Herbertpur%2C%20Uttarakhand&t=&z=15&ie=UTF8&iwloc=&output=embed"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>
              </div>

              <a
                href={MAP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-[#0D838E] bg-white px-5 py-3 text-sm font-bold text-[#0D838E] transition hover:bg-[#0D838E] hover:text-white"
              >
                <MapPin size={17} />
                Open in Google Maps
                <ExternalLink size={15} />
              </a>

              {/* FACEBOOK CARD - NO FACEBOOK ICON IMPORT */}
              <div className="flex min-w-0 flex-col gap-4 rounded-3xl border border-[#D5E6E9] bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">

                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E6F7FB] text-[#1877F2]">
                    <span
                      className="text-2xl font-bold"
                      aria-hidden="true"
                    >
                      f
                    </span>
                  </div>

                  <div className="min-w-0">
                    <h3 className="font-bold text-[#0F262B]">
                      Follow Our Clinic
                    </h3>

                    <p className="mt-1 text-xs text-[#4A6166]">
                      Visit our Facebook page.
                    </p>
                  </div>
                </div>

                <a
                  href={FACEBOOK_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Family Dental Care on Facebook"
                  className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-full bg-[#E6F7FB] px-5 py-2 text-sm font-bold text-[#0D838E] transition hover:bg-[#0D838E] hover:text-white"
                >
                  Facebook
                  <ArrowRight size={15} />
                </a>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* APPOINTMENT CTA */}
      <section className="relative isolate overflow-hidden bg-[#0D838E] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_90%_10%,rgba(255,255,255,0.15),transparent_30%),radial-gradient(circle_at_10%_100%,rgba(7,74,84,0.35),transparent_35%)]" />

        <div className="clinic-container">
          <div className="mx-auto flex max-w-4xl flex-col items-center text-center">

            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-white">
              <CalendarDays size={27} />
            </div>

            <h2 className="mt-6 max-w-3xl break-words text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
              Ready to Take the First Step Towards a Healthier Smile?
            </h2>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/80 sm:text-base sm:leading-8">
              Get in touch with Family Dental Care to enquire about your
              dental care. We&apos;ll help you with the next steps.
            </p>

            <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
              <Link
                href="/appointment"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-bold text-[#0D838E] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#E6F7FB] sm:w-auto"
              >
                Book an Appointment
                <ArrowRight size={17} />
              </Link>

              <a
                href={PHONE_LINK}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-white/40 bg-white/10 px-7 py-3 text-sm font-bold text-white transition hover:bg-white/20 sm:w-auto"
              >
                <Phone size={17} />
                Call Us Today
              </a>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
}
