
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Navigation,
  MessageCircle,
} from "lucide-react";

const clinicAddress =
  "Ambala-Dehradun Road, near Punjab & Sind Bank Lane, Herbertpur, Uttarakhand 248142";

const mapUrl =
  "https://www.google.com/maps/search/?api=1&query=Family+Dental+Care+Herbertpur";

export default function Contact() {
  return (
    <section id="contact" className="section-padding bg-[#f5fafb]">
      <div className="container-custom">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-label">CONTACT US</span>

          <h2 className="section-title mt-5">
            We're Here to
            <span className="block text-teal-700">Help You Smile</span>
          </h2>

          <p className="section-description mt-4">
            Get in touch with Family Dental Care for appointment
            enquiries, directions and general information.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <div className="space-y-5">
            <div className="rounded-2xl border border-slate-100 bg-white p-6">
              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <MapPin size={23} />
                </div>

                <div>
                  <h3 className="font-bold text-[#173047]">
                    Clinic Address
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-500">
                    {clinicAddress}, India
                  </p>

                  <a
                    href={mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-teal-700 hover:text-teal-900"
                  >
                    Get Directions
                    <Navigation size={16} />
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-100 bg-white p-6">
              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <Phone size={23} />
                </div>

                <div>
                  <h3 className="font-bold text-[#173047]">
                    Call the Clinic
                  </h3>
                  <p className="mt-2 text-sm text-slate-500">
                    Speak to the clinic for enquiries.
                  </p>

                  <a
                    href="tel:+918057513449"
                    className="mt-2 inline-block font-bold text-teal-700"
                  >
                    +91 80575 13449
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-100 bg-white p-6">
              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <Mail size={23} />
                </div>

                <div>
                  <h3 className="font-bold text-[#173047]">
                    Email Enquiries
                  </h3>
                  <p className="mt-2 text-sm text-slate-500">
                    Contact the clinic by email.
                  </p>

                  <a
                    href="mailto:dribu80@gmail.com"
                    className="mt-2 inline-block break-all font-bold text-teal-700"
                  >
                    dribu80@gmail.com
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-100 bg-white p-6">
              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <Clock size={23} />
                </div>

                <div>
                  <h3 className="font-bold text-[#173047]">
                    Clinic Timings
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-500">
                    Please call the clinic to confirm its current
                    opening hours before visiting.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex min-h-[420px] flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <iframe
              title="Family Dental Care location in Herbertpur"
              src="https://www.google.com/maps?q=Family%20Dental%20Care%20Herbertpur%20Uttarakhand&output=embed"
              width="100%"
              height="360"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />

            <div className="flex flex-1 flex-wrap items-center justify-between gap-4 p-6">
              <div>
                <h3 className="font-bold text-[#173047]">
                  Visit Our Clinic
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Herbertpur, Uttarakhand
                </p>
              </div>

              <a
                href="https://wa.me/918057513449"
                target="_blank"
                rel="noopener noreferrer"
                className="secondary-button"
              >
                <MessageCircle size={17} />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
