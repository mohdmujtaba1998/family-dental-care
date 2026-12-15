
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Clock3,
  HeartHandshake,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Smile,
  Stethoscope,
  Award,
  Navigation,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Family Dental Care – Implant & Orthodontic Center in Herbertpur, Uttarakhand. Meet Dr. Ibrahim (BDS, MDS) and Dr. Ishrat Jahan (BDS).",
  alternates: {
    canonical: "/about",
  },
};

const careAreas = [
  { label: "General Dentistry", id: "general-dentistry" },
  { label: "Cleaning & Preventive Care", id: "cleaning-preventive" },
  { label: "Root Canal & Restorative Care", id: "root-canal-restorative" },
  { label: "Cosmetic Dentistry", id: "cosmetic-dentistry" },
  { label: "Braces & Orthodontic Care", id: "braces-orthodontics" },
  { label: "Dental Implants", id: "dental-implants" },
  { label: "Tooth Extraction & Oral Surgery", id: "tooth-extraction-oral-surgery" },
  { label: "Children's Dentistry", id: "childrens-dentistry" },
  { label: "Gum Care", id: "gum-treatment" },
  { label: "Dentures & Artificial Teeth", id: "dentures-artificial-teeth" },
];

const doctors = [
  {
    name: "Dr. Ibrahim",
    qualification: "BDS, MDS",
    description:
      "Meet Dr. Ibrahim at Family Dental Care for dental consultation and guidance about available treatment options.",
  },
  {
    name: "Dr. Ishrat Jahan",
    qualification: "BDS",
    description:
      "Meet Dr. Ishrat Jahan at Family Dental Care for dental consultation and guidance about your oral health.",
  },
];

const values = [
  {
    icon: HeartHandshake,
    title: "Patient-Focused Care",
    description:
      "Every patient deserves respectful communication, individual attention, and the opportunity to discuss their dental concerns.",
  },
  {
    icon: ShieldCheck,
    title: "Informed Decisions",
    description:
      "Understanding your dental condition and discussing available treatment options are important parts of your visit.",
  },
  {
    icon: Smile,
    title: "Comfortable Visits",
    description:
      "We aim to make your dental visits welcoming and comfortable while helping you understand your oral health needs.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative isolate overflow-hidden bg-[#071013] text-white">
        <div
          className="absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(circle at 78% 35%, rgba(16,132,148,0.34), transparent 42%), radial-gradient(circle at 12% 82%, rgba(34,229,229,0.13), transparent 36%)",
          }}
        />

        <div className="absolute inset-y-0 right-0 hidden w-[56%] md:block">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-40"
            style={{
              backgroundImage: "url('/images/hero-clinic.jpg')",
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#071013] via-[#071013]/45 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071013]/75 via-transparent to-[#071013]/20" />
          <div className="absolute inset-0 bg-[#071013]/10" />
        </div>

        <div className="clinic-container relative grid min-h-[auto] items-center gap-10 py-14 sm:py-16 md:min-h-[650px] md:grid-cols-12 md:gap-8 md:py-20">
          <div className="relative z-10 min-w-0 md:col-span-7">
            <div className="max-w-2xl">
              <span className="eyebrow-cyan">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#22e5e5]" />
                GET TO KNOW US
              </span>

              <h1 className="mt-5 text-[clamp(2.25rem,7vw,3.875rem)] font-extrabold leading-[1.08] tracking-tight">
                Caring for Your
                <span className="block text-[#22e5e5]">
                  Smile, Every Day.
                </span>
              </h1>

              <p className="mt-5 max-w-xl break-words text-sm leading-7 text-slate-300 sm:text-base">
                Welcome to{" "}
                <strong className="font-semibold text-white">
                  Family Dental Care – Implant &amp; Orthodontic Center
                </strong>{" "}
                in Herbertpur, Uttarakhand. Explore our range of dental
                treatments and speak with our team about your dental care needs.
              </p>

              <div className="mt-8 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap">
                <Link
                  href="/appointment"
                  className="btn-cyan w-full justify-center px-6 py-3.5 text-sm min-[420px]:w-auto"
                >
                  Book an Appointment
                  <ArrowRight size={17} />
                </Link>

                <Link
                  href="/contact"
                  className="btn-dark-glass w-full justify-center px-6 py-3.5 text-sm min-[420px]:w-auto"
                >
                  Contact Us
                </Link>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-5 border-t border-white/10 pt-6 min-[420px]:grid-cols-3 min-[420px]:gap-3">
                <div className="min-w-0">
                  <Award size={20} className="mb-1.5 text-[#22e5e5]" />
                  <p className="text-xs font-bold text-white">BDS &amp; MDS</p>
                  <p className="mt-0.5 text-[11px] text-slate-400">
                    Doctor qualifications
                  </p>
                </div>

                <div className="min-w-0">
                  <Stethoscope size={20} className="mb-1.5 text-[#22e5e5]" />
                  <p className="text-xs font-bold text-white">10 Categories</p>
                  <p className="mt-0.5 text-[11px] text-slate-400">
                    44 dental treatments
                  </p>
                </div>

                <div className="min-w-0">
                  <Clock3 size={20} className="mb-1.5 text-[#22e5e5]" />
                  <p className="text-xs font-bold text-white">Open 7 Days</p>
                  <p className="mt-0.5 text-[11px] text-slate-400">
                    Monday – Sunday
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-10 hidden min-w-0 md:col-span-5 md:flex md:items-end md:justify-end">
            <div className="w-full max-w-[390px] rounded-3xl border border-cyan-300/20 bg-[#0c2026]/85 p-5 shadow-2xl shadow-black/20 backdrop-blur-xl lg:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-300/30 bg-cyan-300/10 text-[#22e5e5]">
                  <Stethoscope size={25} />
                </div>

                <span className="rounded-full border border-cyan-300/25 bg-cyan-300/10 px-3 py-1 text-[10px] font-bold tracking-wide text-[#22e5e5]">
                  HERBERTPUR · 248142
                </span>
              </div>

              <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#22e5e5]">
                Family Dental Care
              </p>

              <h2 className="mt-2 text-xl font-extrabold leading-snug text-white lg:text-2xl">
                Complete Dental Care Under One Roof
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-300">
                Explore preventive, restorative, orthodontic, cosmetic, and
                implant-related dental treatment options.
              </p>

              <div className="mt-5 space-y-4 border-t border-white/10 pt-5">
                <div className="flex min-w-0 items-start gap-3">
                  <MapPin className="mt-1 shrink-0 text-[#22e5e5]" size={18} />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-white">
                      Our Location
                    </p>
                    <p className="mt-1 break-words text-xs leading-5 text-slate-300">
                      Dehradun Road, near Punjab &amp; Sind Bank, Herbertpur,
                      Uttarakhand 248142
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock3 className="mt-1 shrink-0 text-[#22e5e5]" size={18} />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-white">
                      Clinic Hours
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-300">
                      Monday – Sunday: 9:30 AM – 5:00 PM
                      <br />
                      Lunch: 2:00 PM – 3:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="scroll-mt-24 bg-white py-14 sm:py-20">
        <div className="clinic-container grid min-w-0 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="min-w-0">
            <span className="eyebrow-teal">ABOUT OUR CLINIC</span>

            <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#0c1b22] sm:text-4xl">
              Your Dental Health{" "}
              <span className="text-[#0b8799]">Matters to Us.</span>
            </h2>

            <div className="mt-6 space-y-4 text-sm leading-7 text-[#5b6f78] sm:text-base sm:leading-8">
              <p>
                Family Dental Care – Implant &amp; Orthodontic Center is located
                on Dehradun Road in Herbertpur, Uttarakhand. Our clinic offers
                dental care across preventive, restorative, cosmetic,
                orthodontic, and implant-related treatment categories.
              </p>

              <p>
                Whether you are visiting for a routine dental checkup, a
                toothache, a braces consultation, or a missing-tooth concern,
                you can contact our clinic to discuss your dental care needs.
              </p>

              <p>
                We believe that understanding your dental condition and feeling
                comfortable asking questions are important parts of your visit.
              </p>
            </div>

            <Link
              href="/treatments"
              className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#0b8799] transition-all hover:gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0b8799]"
            >
              Explore Our Treatments
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="relative min-w-0">
            <div className="rounded-3xl border border-[#dce8ec] bg-[#f5fafb] p-5 sm:p-8 lg:p-10">
              <div className="flex min-w-0 items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#0b8799] text-white">
                  <Smile size={28} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#0b8799]">
                    Our Philosophy
                  </p>
                  <h3 className="text-lg font-extrabold text-[#0c1b22] sm:text-xl">
                    Smile, Our Priority.
                  </h3>
                </div>
              </div>

              <p className="mt-6 text-sm leading-7 text-[#5b6f78] sm:text-base">
                Every dental concern deserves attention. We encourage patients
                to discuss their concerns, understand available options, and
                make informed decisions about their dental care.
              </p>

              <div className="mt-7 rounded-2xl border border-[#e3ecee] bg-white p-4 shadow-2xs sm:p-5">
                <p className="text-sm font-bold text-[#0c1b22]">
                  Not sure which treatment you need?
                </p>
                <p className="mt-1.5 text-xs leading-6 text-[#5b6f78] sm:text-sm">
                  Explore our 10 dental categories or request an appointment
                  to discuss your dental concerns.
                </p>
                <Link
                  href="/treatments"
                  className="mt-3.5 inline-flex items-center gap-1.5 text-sm font-bold text-[#0b8799] hover:underline"
                >
                  View Treatments <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Approach / Values */}
      <section className="border-y border-[#e3ecee] bg-[#f5f9fa] py-14 sm:py-20">
        <div className="clinic-container">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow-teal">WHAT MATTERS TO US</span>
            <h2 className="mt-3 text-3xl font-extrabold text-[#0c1b22] sm:text-4xl">
              A Thoughtful Approach to{" "}
              <span className="text-[#0b8799]">Dental Care</span>
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#5b6f78] sm:text-base">
              Your comfort and understanding matter at every stage of your visit.
            </p>
          </div>

          <div className="mt-10 grid min-w-0 gap-5 sm:mt-12 md:grid-cols-3">
            {values.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="min-w-0 rounded-2xl border border-[#e3ecee] bg-white p-5 shadow-2xs transition-all duration-200 hover:-translate-y-1 hover:border-[#22b8c7] hover:shadow-lg sm:p-7"
                >
                  <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-[#e6f7f9] text-[#0b8799]">
                    <Icon size={25} />
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-[#0c1b22]">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-6 text-[#5b6f78]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dental Care Areas */}
      <section className="bg-white py-14 sm:py-20">
        <div className="clinic-container grid min-w-0 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="min-w-0">
            <span className="eyebrow-teal">OUR DENTAL SERVICES</span>

            <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#0c1b22] sm:text-4xl">
              Complete Care Across{" "}
              <span className="text-[#0b8799]">10 Categories</span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#5b6f78] sm:text-base">
              Explore our dental care categories, including preventive,
              restorative, cosmetic, orthodontic, and implant-related
              treatments.
            </p>

            <Link
              href="/treatments"
              className="btn-cyan mt-7 w-full justify-center px-6 py-3.5 text-sm sm:w-fit"
            >
              View All Treatments
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
            {careAreas.map((area, index) => (
              <Link
                key={area.id}
                href={`/treatments#${area.id}`}
                className="group flex min-w-0 items-center justify-between gap-2 rounded-xl border border-[#e3ecee] bg-[#f7fbfc] px-3 py-3.5 transition-all hover:border-[#0b8799] hover:bg-[#e6f7f9] sm:gap-3 sm:px-4"
              >
                <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#e6f7f9] text-xs font-extrabold text-[#0b8799] group-hover:bg-[#0b8799] group-hover:text-white">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 break-words text-xs font-bold leading-5 text-[#0c1b22] sm:text-sm">
                    {area.label}
                  </span>
                </div>
                <ArrowRight
                  size={15}
                  className="shrink-0 text-[#0b8799] opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:opacity-100"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Our Doctors */}
      <section className="relative overflow-hidden bg-[#071013] py-14 text-white sm:py-20">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 0%, rgba(16,132,148,0.25), transparent 55%)",
          }}
        />

        <div className="clinic-container relative">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow-cyan">MEET OUR DOCTORS</span>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              The People Behind Your{" "}
              <span className="text-[#22e5e5]">Dental Care</span>
            </h2>
            <p className="mt-3.5 text-sm leading-7 text-slate-300">
              Get to know the doctors at Family Dental Care.
            </p>
          </div>

          <div className="mx-auto mt-10 grid max-w-3xl min-w-0 gap-5 sm:grid-cols-2 sm:gap-6">
            {doctors.map((doctor) => (
              <div
                key={doctor.name}
                className="min-w-0 rounded-3xl border border-white/10 bg-white/[0.05] p-5 backdrop-blur-sm transition-colors hover:border-cyan-300/35 sm:p-8"
              >
                <div className="flex h-15 w-15 items-center justify-center rounded-2xl border border-cyan-300/25 bg-cyan-300/10 text-[#22e5e5]">
                  <Stethoscope size={28} />
                </div>

                <h3 className="mt-5 break-words text-xl font-extrabold sm:text-2xl">
                  {doctor.name}
                </h3>

                <p className="mt-2 inline-block rounded-full border border-cyan-300/25 bg-cyan-300/10 px-3 py-1 text-xs font-bold text-[#22e5e5]">
                  {doctor.qualification}
                </p>

                <p className="mt-3 text-sm leading-6 text-slate-400">
                  {doctor.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-9 text-center">
            <Link
              href="/doctors"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#22e5e5] transition-all hover:gap-3"
            >
              View Doctor Profiles
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* Clinic Information */}
      <section className="bg-white py-14 sm:py-20">
        <div className="clinic-container">
          <div className="rounded-3xl border border-[#dce8ec] bg-[#f5fafb] p-5 sm:p-8 lg:p-12">
            <div className="grid min-w-0 gap-8 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-10">
              <div className="min-w-0">
                <span className="eyebrow-teal">VISIT OUR CLINIC</span>
                <h2 className="mt-3 text-3xl font-extrabold text-[#0c1b22] sm:text-4xl">
                  We Look Forward to{" "}
                  <span className="text-[#0b8799]">Welcoming You</span>
                </h2>
                <p className="mt-4 text-sm leading-7 text-[#5b6f78] sm:text-base">
                  Find Family Dental Care on Dehradun Road in Herbertpur and
                  contact us to request an appointment.
                </p>
              </div>

              <div className="grid min-w-0 gap-4 sm:grid-cols-2">
                <div className="min-w-0 rounded-2xl border border-[#e3ecee] bg-white p-4 sm:p-5">
                  <MapPin className="text-[#0b8799]" size={22} />
                  <h3 className="mt-3 text-sm font-bold text-[#0c1b22]">
                    Clinic Address
                  </h3>
                  <p className="mt-1.5 break-words text-xs leading-6 text-[#5b6f78] sm:text-sm">
                    Dehradun Road, near Punjab &amp; Sind Bank, Herbertpur,
                    Uttarakhand 248142
                  </p>
                  <a
                    href="https://maps.app.goo.gl/FP9XAi5HY2YAALY39"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-bold text-[#0b8799] hover:underline"
                  >
                    <Navigation size={13} /> Get Directions
                  </a>
                </div>

                <div className="min-w-0 rounded-2xl border border-[#e3ecee] bg-white p-4 sm:p-5">
                  <Clock3 className="text-[#0b8799]" size={22} />
                  <h3 className="mt-3 text-sm font-bold text-[#0c1b22]">
                    Opening Hours
                  </h3>
                  <p className="mt-1.5 text-xs leading-6 text-[#5b6f78] sm:text-sm">
                    Monday – Sunday
                    <br />
                    9:30 AM – 5:00 PM
                    <br />
                    Lunch: 2:00 PM – 3:00 PM
                  </p>
                </div>

                <div className="flex min-w-0 flex-col items-start justify-between gap-4 rounded-2xl border border-[#e3ecee] bg-white p-4 sm:col-span-2 sm:flex-row sm:items-center sm:p-5">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e6f7f9] text-[#0b8799]">
                      <Phone size={20} />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-[#0c1b22]">
                        Call or WhatsApp the Clinic
                      </h3>
                      <a
                        href="tel:+918057513449"
                        className="mt-0.5 inline-block text-sm font-bold text-[#0b8799] hover:underline"
                      >
                        +91 80575 13449
                      </a>
                    </div>
                  </div>

                  <a
                    href="https://wa.me/918057513449"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-cyan w-full justify-center px-4 py-2.5 text-xs sm:w-auto"
                  >
                    <MessageCircle size={15} />
                    WhatsApp Us
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-white px-0 pb-14 sm:pb-20">
        <div className="clinic-container">
          <div className="relative overflow-hidden rounded-3xl bg-[#071013] px-5 py-12 text-center text-white sm:px-10 sm:py-16">
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 50% 0%, rgba(34,229,229,0.22), transparent 60%)",
              }}
            />

            <div className="relative">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-300/25 bg-cyan-300/10 text-[#22e5e5]">
                <CalendarDays size={26} />
              </div>

              <h2 className="mx-auto mt-5 max-w-2xl text-2xl font-extrabold sm:text-4xl">
                Ready to Take the First Step Towards a{" "}
                <span className="text-[#22e5e5]">Healthier Smile?</span>
              </h2>

              <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
                Send your appointment request online or call our Herbertpur
                clinic to schedule your visit.
              </p>

              <Link
                href="/appointment"
                className="btn-cyan mt-8 w-full justify-center px-6 py-4 text-sm sm:w-fit"
              >
                Book an Appointment
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
