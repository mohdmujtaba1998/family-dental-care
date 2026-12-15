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
  Sparkles,
  Award,
  Navigation,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Family Dental Care – Implant & Orthodontic Center in Herbertpur, Uttarakhand. Meet Dr. Ibrahim (BDS, MDS) and Dr. Ishrat Jahan (BDS) and explore our patient-first dental philosophy.",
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
    role: "Implant & Orthodontic Specialist",
    description:
      "Provides specialist consultations in orthodontics, dental implants, bite correction, and comprehensive oral rehabilitation.",
  },
  {
    name: "Dr. Ishrat Jahan",
    qualification: "BDS",
    role: "General & Restorative Dentist",
    description:
      "Focuses on gentle general dentistry, tooth-colored fillings, root canal care, preventive scaling, and family oral health.",
  },
];

const values = [
  {
    icon: HeartHandshake,
    title: "Patient-Focused Care",
    description:
      "Every patient deserves unhurried attention, respectful communication, and a calm clinical experience.",
  },
  {
    icon: ShieldCheck,
    title: "Informed Decisions",
    description:
      "We explain your oral condition and available treatment options clearly before starting any procedure.",
  },
  {
    icon: Smile,
    title: "Gentle & Hygienic Practice",
    description:
      "Strict sterilization standards paired with a gentle approach to make dental visits reassuring for all ages.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative isolate overflow-hidden bg-[#071013] text-white">
        {/* Background gradients */}
        <div
          className="absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(circle at 78% 35%, rgba(16,132,148,0.34), transparent 42%), radial-gradient(circle at 12% 82%, rgba(34,229,229,0.13), transparent 36%)",
          }}
        />

        {/* Home page hero image */}
        <div className="absolute inset-y-0 right-0 hidden w-[56%] md:block">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-40"
            style={{
              backgroundImage: "url('/images/hero-clinic.jpg')",
            }}
          />

          {/* Image overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#071013] via-[#071013]/45 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071013]/75 via-transparent to-[#071013]/20" />
          <div className="absolute inset-0 bg-[#071013]/10" />
        </div>

        <div className="clinic-container relative grid min-h-[590px] items-center gap-12 py-14 md:min-h-[650px] md:grid-cols-12 md:py-22">
          {/* Hero Content */}
          <div className="relative z-10 md:col-span-7">
            <div className="max-w-2xl">
              <span className="eyebrow-cyan">
                <span className="h-2 w-2 rounded-full bg-[#22e5e5]" />
                GET TO KNOW US
              </span>

              <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-[62px]">
                Caring for Your
                <span className="block text-[#22e5e5]">
                  Smile, Every Day.
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
                Welcome to{" "}
                <strong className="font-semibold text-white">
                  Family Dental Care – Implant &amp; Orthodontic Center
                </strong>{" "}
                in Herbertpur, Uttarakhand. We bring modern dental treatments
                and clear, compassionate guidance together under one roof for
                families across Herbertpur, Vikasnagar, and nearby towns.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/appointment"
                  className="btn-cyan px-7 py-3.5 text-sm"
                >
                  Book an Appointment
                  <ArrowRight size={17} />
                </Link>

                <Link
                  href="/contact"
                  className="btn-dark-glass px-7 py-3.5 text-sm"
                >
                  Contact Us
                </Link>
              </div>

              {/* About page highlights */}
              <div className="mt-11 grid max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-6">
                <div>
                  <Award size={20} className="mb-1.5 text-[#22e5e5]" />
                  <p className="text-xs font-bold text-white">BDS &amp; MDS</p>
                  <p className="mt-0.5 text-[11px] text-slate-400">
                    Qualified team
                  </p>
                </div>

                <div>
                  <Sparkles size={20} className="mb-1.5 text-[#22e5e5]" />
                  <p className="text-xs font-bold text-white">10 Specialties</p>
                  <p className="mt-0.5 text-[11px] text-slate-400">
                    44+ treatments
                  </p>
                </div>

                <div>
                  <Clock3 size={20} className="mb-1.5 text-[#22e5e5]" />
                  <p className="text-xs font-bold text-white">Open 7 Days</p>
                  <p className="mt-0.5 text-[11px] text-slate-400">
                    Mon – Sun hours
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Clinic information overlay on hero image */}
          <div className="relative z-10 hidden md:col-span-5 md:flex md:items-end md:justify-end">
            <div className="w-full max-w-[390px] rounded-3xl border border-cyan-300/20 bg-[#0c2026]/85 p-6 shadow-2xl shadow-black/20 backdrop-blur-xl lg:p-7">
              <div className="flex items-center justify-between gap-3">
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
                From preventive checkups and root canals to orthodontics and
                dental implants—explore your options with clarity.
              </p>

              <div className="mt-5 space-y-4 border-t border-white/10 pt-5">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-1 shrink-0 text-[#22e5e5]"
                    size={18}
                  />
                  <div>
                    <p className="text-xs font-bold text-white">
                      Our Location
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-300">
                      Dehradun Road, near Punjab &amp; Sind Bank, Herbertpur,
                      Uttarakhand 248142
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock3
                    className="mt-1 shrink-0 text-[#22e5e5]"
                    size={18}
                  />
                  <div>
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
      <section className="bg-white py-16 sm:py-22">
        <div className="clinic-container grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <span className="eyebrow-teal">ABOUT OUR CLINIC</span>

            <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#0c1b22] sm:text-4xl">
              Your Dental Health{" "}
              <span className="text-[#0b8799]">Matters to Us.</span>
            </h2>

            <div className="mt-6 space-y-4 text-sm leading-7 text-[#5b6f78] sm:text-base sm:leading-8">
              <p>
                Family Dental Care – Implant &amp; Orthodontic Center is located
                on Dehradun Road in Herbertpur, Uttarakhand. Our clinic brings
                together a wide spectrum of preventive, restorative, cosmetic,
                orthodontic, and implant dentistry in one accessible setting.
              </p>

              <p>
                Whether you are visiting for a routine dental checkup, a
                sudden toothache, braces consultation, or missing-tooth
                replacement, we begin with an individual clinical assessment.
              </p>

              <p>
                We believe that understanding your diagnosis and feeling
                comfortable asking questions are essential parts of lasting oral
                health.
              </p>
            </div>

            <Link
              href="/treatments"
              className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#0b8799] transition-all hover:gap-3"
            >
              Explore Our Treatments
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="relative">
            <div className="rounded-3xl border border-[#dce8ec] bg-[#f5fafb] p-7 sm:p-10">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#0b8799] text-white">
                  <Smile size={28} />
                </div>
                <div>
                  <p className="text-xs font-bold tracking-wider text-[#0b8799] uppercase">
                    Our Philosophy
                  </p>
                  <h3 className="text-xl font-extrabold text-[#0c1b22]">
                    Smile, Our Priority.
                  </h3>
                </div>
              </div>

              <p className="mt-6 text-sm leading-7 text-[#5b6f78] sm:text-base">
                Every dental concern deserves careful attention. Our approach
                centers on honest clinical guidance, gentle procedures, and
                treatment plans tailored to your comfort and schedule.
              </p>

              <div className="mt-7 rounded-2xl border border-[#e3ecee] bg-white p-5 shadow-2xs">
                <p className="text-sm font-bold text-[#0c1b22]">
                  Not sure which treatment you need?
                </p>
                <p className="mt-1.5 text-xs leading-6 text-[#5b6f78] sm:text-sm">
                  Browse our 10 dental categories or book a general checkup for
                  a complete oral evaluation.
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
      <section className="border-y border-[#e3ecee] bg-[#f5f9fa] py-16 sm:py-22">
        <div className="clinic-container">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow-teal">WHAT MATTERS TO US</span>
            <h2 className="mt-3 text-3xl font-extrabold text-[#0c1b22] sm:text-4xl">
              A Thoughtful Approach to{" "}
              <span className="text-[#0b8799]">Dental Care</span>
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#5b6f78] sm:text-base">
              Your comfort and clarity come first at every stage of your visit.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {values.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#e3ecee] bg-white p-7 shadow-2xs transition-all duration-200 hover:-translate-y-1 hover:border-[#22b8c7] hover:shadow-lg"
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
      <section className="bg-white py-16 sm:py-22">
        <div className="clinic-container grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <span className="eyebrow-teal">OUR DENTAL SERVICES</span>

            <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#0c1b22] sm:text-4xl">
              Complete Care Across{" "}
              <span className="text-[#0b8799]">10 Specialties</span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#5b6f78] sm:text-base">
              We provide comprehensive dental care across preventive,
              restorative, cosmetic, orthodontic, and surgical specialties.
              Select any area to explore its procedures.
            </p>

            <Link
              href="/treatments"
              className="btn-cyan mt-7 px-6 py-3.5 text-sm"
            >
              View All Treatments
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {careAreas.map((area, index) => (
              <Link
                key={area.id}
                href={`/treatments#${area.id}`}
                className="group flex items-center justify-between gap-3 rounded-xl border border-[#e3ecee] bg-[#f7fbfc] px-4 py-3.5 transition-all hover:border-[#0b8799] hover:bg-[#e6f7f9]"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#e6f7f9] text-xs font-extrabold text-[#0b8799] group-hover:bg-[#0b8799] group-hover:text-white">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm font-bold text-[#0c1b22]">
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
      <section className="relative overflow-hidden bg-[#071013] py-16 text-white sm:py-22">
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
              Dedicated dental surgeons committed to comfortable, transparent
              patient care.
            </p>
          </div>

          <div className="mx-auto mt-10 grid max-w-3xl gap-6 sm:grid-cols-2">
            {doctors.map((doctor) => (
              <div
                key={doctor.name}
                className="rounded-3xl border border-white/10 bg-white/[0.05] p-7 backdrop-blur-sm transition-colors hover:border-cyan-300/35 sm:p-8"
              >
                <div className="flex h-15 w-15 items-center justify-center rounded-2xl border border-cyan-300/25 bg-cyan-300/10 text-[#22e5e5]">
                  <Stethoscope size={28} />
                </div>

                <h3 className="mt-5 text-2xl font-extrabold">{doctor.name}</h3>

                <p className="mt-1.5 inline-block rounded-full border border-cyan-300/25 bg-cyan-300/10 px-3 py-0.5 text-xs font-bold text-[#22e5e5]">
                  {doctor.qualification}
                </p>

                <p className="mt-2 text-xs font-semibold text-slate-300">
                  {doctor.role}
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
      <section className="bg-white py-16 sm:py-20">
        <div className="clinic-container">
          <div className="rounded-3xl border border-[#dce8ec] bg-[#f5fafb] p-7 sm:p-10 lg:p-12">
            <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:items-center">
              <div>
                <span className="eyebrow-teal">VISIT OUR CLINIC</span>
                <h2 className="mt-3 text-3xl font-extrabold text-[#0c1b22] sm:text-4xl">
                  We Look Forward to{" "}
                  <span className="text-[#0b8799]">Welcoming You</span>
                </h2>
                <p className="mt-4 text-sm leading-7 text-[#5b6f78] sm:text-base">
                  Find Family Dental Care on Dehradun Road in Herbertpur and
                  reach out to book your consultation.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#e3ecee] bg-white p-5">
                  <MapPin className="text-[#0b8799]" size={22} />
                  <h3 className="mt-3 text-sm font-bold text-[#0c1b22]">
                    Clinic Address
                  </h3>
                  <p className="mt-1.5 text-xs leading-6 text-[#5b6f78] sm:text-sm">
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

                <div className="rounded-2xl border border-[#e3ecee] bg-white p-5">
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

                <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#e3ecee] bg-white p-5 sm:col-span-2">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e6f7f9] text-[#0b8799]">
                      <Phone size={20} />
                    </div>
                    <div>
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
                    className="btn-cyan px-4 py-2.5 text-xs"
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
      <section className="bg-white pb-20">
        <div className="clinic-container">
          <div className="relative overflow-hidden rounded-3xl bg-[#071013] px-7 py-14 text-center text-white sm:px-12 sm:py-16">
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

              <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-extrabold sm:text-4xl">
                Ready to Take the First Step Towards a{" "}
                <span className="text-[#22e5e5]">Healthier Smile?</span>
              </h2>

              <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
                Send your appointment request online or call our Herbertpur
                clinic to schedule your visit.
              </p>

              <Link
                href="/appointment"
                className="btn-cyan mt-8 px-8 py-4 text-sm"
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