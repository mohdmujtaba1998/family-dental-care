
"use client";

import { useState } from "react";
import {
  CalendarDays,
  User,
  Phone,
  MessageSquare,
  Send,
  CheckCircle2,
} from "lucide-react";

export default function Appointment() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: "",
    treatment: "",
    message: "",
  });

  const [error, setError] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      setError("Please enter a valid 10-digit Indian mobile number.");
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
Treatment Enquiry: ${form.treatment || "General Consultation"}
Message: ${form.message || "No additional message"}

Please let me know the available appointment time.

Thank you.`;

    const whatsappUrl = `https://wa.me/918057513449?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <section id="appointment" className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="section-label">
              <CalendarDays size={16} />
              BOOK AN APPOINTMENT
            </span>

            <h2 className="section-title mt-5">
              Take the First Step
              <span className="block text-teal-700">
                Towards a Healthier Smile
              </span>
            </h2>

            <p className="section-description mt-5 max-w-xl">
              Have a dental concern or want to schedule a
              consultation? Send an appointment request and
              the clinic can get back to you.
            </p>

            <div className="mt-8 rounded-2xl bg-[#eaf7f8] p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-teal-700">
                  <Phone size={23} />
                </div>

                <div>
                  <p className="text-sm text-slate-500">
                    Prefer calling?
                  </p>
                  <a
                    href="tel:+918057513449"
                    className="font-bold text-[#173047] hover:text-teal-700"
                  >
                    +91 80575 13449
                  </a>
                </div>
              </div>

              <p className="mt-5 text-sm leading-6 text-slate-600">
                Your appointment will be subject to confirmation
                by the clinic.
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-9">
            <h3 className="text-2xl font-bold text-[#173047]">
              Request an Appointment
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Fill in your details to continue through WhatsApp.
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <div>
                <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                  <User size={16} />
                  Full Name *
                </label>

                <input
                  type="text"
                  required
                  minLength={2}
                  maxLength={80}
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  placeholder="Enter your full name"
                  className="form-input"
                />
              </div>

              <div>
                <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                  <Phone size={16} />
                  Mobile Number *
                </label>

                <input
                  type="tel"
                  required
                  maxLength={10}
                  value={form.phone}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      phone: e.target.value.replace(/\D/g, "").slice(0, 10),
                    })
                  }
                  placeholder="Enter 10-digit mobile number"
                  className="form-input"
                />
              </div>

              <div>
                <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                  <CalendarDays size={16} />
                  Preferred Appointment Date *
                </label>

                <input
                  type="date"
                  required
                 
                  value={form.date}
                  onChange={(e) =>
                    setForm({ ...form, date: e.target.value })
                  }
                  className="form-input"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Treatment Enquiry
                </label>

                <select
                  value={form.treatment}
                  onChange={(e) =>
                    setForm({ ...form, treatment: e.target.value })
                  }
                  className="form-input"
                >
                  <option value="">Select a treatment</option>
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
                <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                  <MessageSquare size={16} />
                  Additional Message
                </label>

                <textarea
                  rows={3}
                  maxLength={500}
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  placeholder="Briefly describe your enquiry (optional)"
                  className="form-input resize-none"
                />
              </div>

              {error && (
                <p role="alert" className="text-sm font-medium text-red-600">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="primary-button w-full"
              >
                Send Appointment Request
                <Send size={17} />
              </button>

              <p className="flex items-start gap-2 text-xs leading-5 text-slate-400">
                <CheckCircle2 size={15} className="mt-0.5 shrink-0" />
                Your request will open in WhatsApp. Please avoid
                sharing sensitive medical information in this form.
                The clinic must confirm your appointment separately.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
