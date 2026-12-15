
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CalendarDays,
  CheckCircle2,
  HeartHandshake,
  MapPin,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";

const doctors = [
  {
    name: "Dr. Ibrahim",
    qualifications: "BDS, MDS",
    role: "Dental Surgeon",
    initials: "DI",
    description:
      "Dr. Ibrahim is part of the clinical team at Family Dental Care, providing dental care with a focus on patient comfort and individual treatment needs.",
  },
  {
    name: "Dr. Ishrat Jahan",
    qualifications: "BDS",
    role: "Dental Surgeon",
    initials: "IJ",
    description:
      "Dr. Ishrat Jahan is part of the clinical team at Family Dental Care, helping patients with their dental care needs in a welcoming environment.",
  },
];

const values = [
  {
    icon: HeartHandshake,
    title: "Patient Comfort",
    description:
      "We aim to make every visit welcoming and comfortable for our patients.",
  },
  {
    icon: ShieldCheck,
    title: "Responsible Care",
    description:
      "We believe in clear communication and helping patients understand their dental care.",
  },
  {
    icon: Stethoscope,
    title: "Individual Attention",
    description:
      "Every patient deserves attention to their individual dental concerns and needs.",
  },
];

export default function DoctorsPage() {
  return (
    <main className="overflow-hidden bg-white">

      {/* HERO SECTION */}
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

        <div className="clinic-container relative grid min-h-[560px] items-center gap-12 py-16 sm:py-20 md:min-h-[650px] md:grid-cols-12">
          <div className="relative z-10 max-w-2xl md:col-span-7">

            <span className="eyebrow-cyan">
              <Stethoscope size={15} />
              FAMILY DENTAL CARE · HERBERTPUR
            </span>

            <h1 className="mt-6 text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-[62px]">
              The People Behind{" "}
              <span className="text-[#22e5e5]">
                Your Healthy Smile.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-8 text-slate-300 sm:text-base">
              Get to know the doctors at Family Dental Care.
              Our team is here to support your dental care journey
              with attention, understanding and a patient-first approach.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/appointment"
                className="btn-cyan inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm"
              >
                Request an Appointment
                <ArrowRight size={17} />
              </Link>

              <Link
                href="/contact"
                className="btn-dark-glass inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm"
              >
                <MapPin size={17} />
                Contact Our Clinic
              </Link>
            </div>

            <div className="mt-12 grid max-w-lg grid-cols-3 gap-3 border-t border-white/10 pt-7 sm:gap-5">
              <div>
                <p className="text-xl font-extrabold text-[#22e5e5] sm:text-2xl">
                  2 Doctors
                </p>
                <p className="mt-2 text-xs leading-5 text-slate-400 sm:text-sm">
                  Clinical Team
                </p>
              </div>

              <div>
                <p className="text-xl font-extrabold text-[#22e5e5] sm:text-2xl">
                  BDS, MDS
                </p>
                <p className="mt-2 text-xs leading-5 text-slate-400 sm:text-sm">
                  Qualifications
                </p>
              </div>

              <div>
                <p className="text-xl font-extrabold text-[#22e5e5] sm:text-2xl">
                  7 Days
                </p>
                <p className="mt-2 text-xs leading-5 text-slate-400 sm:text-sm">
                  Clinic Open
                </p>
              </div>
            </div>
          </div>

          <div className="relative z-10 hidden md:col-span-5 md:flex md:justify-end">
            <div className="w-full max-w-sm rounded-3xl border border-white/15 bg-[#0B2024]/75 p-7 shadow-2xl shadow-black/20 backdrop-blur-xl">

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#22e5e5]/30 bg-[#22e5e5]/10 text-[#22e5e5]">
                <HeartHandshake size={28} />
              </div>

              <h2 className="mt-6 text-2xl font-bold text-white">
                Care That Starts With You
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-300">
                We believe in listening to patients, understanding
                their concerns and helping them make informed
                decisions about their dental care.
              </p>

              <div className="mt-6 space-y-4 border-t border-white/10 pt-5">
                {[
                  "Patient-focused approach",
                  "Individual dental care",
                  "Clear communication",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2
                      size={19}
                      className="shrink-0 text-[#22e5e5]"
                    />
                    <p className="text-sm font-medium text-slate-200">
                      {item}
                    </p>
                  </div>
                ))}
              </div>

              <Link
                href="/appointment"
                className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-[#22e5e5] px-5 py-3.5 text-sm font-bold text-[#071013] transition duration-300 hover:-translate-y-1 hover:bg-white"
              >
                Meet Our Team
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="bg-[#F3F9FA] px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#0D838E]">
            Our Clinical Team
          </span>

          <h2 className="mt-4 text-3xl font-bold leading-tight text-[#0F262B] sm:text-4xl">
            Meet Your Dental Care Team
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-sm leading-8 text-[#52666B] sm:text-base">
            Choosing a dental clinic is an important decision.
            At Family Dental Care, we want every patient to feel
            informed and comfortable when discussing their dental
            health and treatment options.
          </p>
        </div>
      </section>

      {/* DOCTOR PROFILES */}
      <section className="bg-white px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-6xl">

          <div className="mb-12 text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#0D838E]">
              Our Doctors
            </span>

            <h2 className="mt-4 text-3xl font-bold text-[#0F262B] sm:text-4xl">
              Dedicated to Your Dental Wellbeing
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#71868A]">
              Meet the clinical team supporting patients at
              Family Dental Care.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-2">
            {doctors.map((doctor, index) => (
              <article
                key={doctor.name}
                className="group overflow-hidden rounded-3xl border border-[#D5E6E9] bg-[#F8FBFC] shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="relative flex min-h-[250px] items-center justify-center overflow-hidden bg-gradient-to-br from-[#074A54] via-[#0D838E] to-[#18A8DC] sm:min-h-[290px]">

                  <div className="absolute -right-12 -top-12 h-56 w-56 rounded-full border border-white/10 transition-transform duration-700 group-hover:scale-125" />

                  <div className="absolute -bottom-20 -left-12 h-64 w-64 rounded-full border border-white/10 transition-transform duration-700 group-hover:scale-125" />

                  <div className="absolute left-6 top-6 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md">
                    {index === 0 ? "01 / Clinical Team" : "02 / Clinical Team"}
                  </div>

                  <div className="relative flex h-32 w-32 items-center justify-center rounded-full border border-white/30 bg-white/10 text-4xl font-bold text-white shadow-2xl backdrop-blur-sm transition-transform duration-500 group-hover:scale-110 sm:h-36 sm:w-36">
                    {doctor.initials}
                  </div>

                  <div className="absolute bottom-5 left-6 flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md">
                    <CheckCircle2 size={15} />
                    Family Dental Care
                  </div>
                </div>

                <div className="p-6 sm:p-9">
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#0D838E]">
                    {doctor.role}
                  </span>

                  <h3 className="mt-3 text-2xl font-bold text-[#0F262B] sm:text-3xl">
                    {doctor.name}
                  </h3>

                  <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#E4F5F6] px-4 py-2 text-sm font-bold text-[#0D838E]">
                    <Award size={17} />
                    {doctor.qualifications}
                  </div>

                  <p className="mt-5 text-sm leading-8 text-[#52666B]">
                    {doctor.description}
                  </p>

                  <div className="mt-7 border-t border-[#D5E6E9] pt-6">
                    <Link
                      href={`/appointment?doctor=${encodeURIComponent(doctor.name)}`}
                      className="inline-flex items-center gap-2 text-sm font-bold text-[#0D838E] transition-all duration-300 hover:gap-4 hover:text-[#074A54]"
                    >
                      Request an Appointment
                      <ArrowRight size={17} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="bg-[#F3F9FA] px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-14 max-w-3xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#0D838E]">
              Our Approach
            </span>

            <h2 className="mt-4 text-3xl font-bold text-[#0F262B] sm:text-4xl">
              Care That Starts With You
            </h2>

            <p className="mt-5 text-sm leading-8 text-[#52666B] sm:text-base">
              We believe a positive dental care experience begins
              with listening, understanding and keeping patients
              informed throughout their visit.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <div
                  key={value.title}
                  className="group rounded-2xl border border-[#D5E6E9] bg-white p-7 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl sm:p-8"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E3F5F5] text-[#0D838E] transition-all duration-300 group-hover:rotate-6 group-hover:bg-[#0D838E] group-hover:text-white">
                    <Icon size={27} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-[#0F262B]">
                    {value.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#71868A]">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* APPOINTMENT CTA */}
      <section className="bg-white px-5 py-16 sm:px-8 sm:py-20">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-[#071719] px-6 py-12 text-center text-white sm:px-12 sm:py-16">

          <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#18A8DC]/15 blur-3xl" />

          <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#0D838E]/20 blur-3xl" />

          <div className="relative">
            <CalendarDays
              className="mx-auto text-[#35D9D6]"
              size={34}
            />

            <h2 className="mt-6 text-3xl font-bold sm:text-4xl">
              Ready to Visit Our Clinic?
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-slate-300 sm:text-base">
              Get in touch with Family Dental Care to discuss your
              dental concerns and request an appointment.
            </p>

            <Link
              href="/appointment"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-[#0D838E] px-8 py-4 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#18A8DC]"
            >
              Request an Appointment
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
