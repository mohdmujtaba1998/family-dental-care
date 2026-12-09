
import {
  Activity,
  HeartPulse,
  Sparkles,
  ShieldCheck,
  Smile,
  Stethoscope,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

const treatments = [
  {
    icon: Activity,
    title: "General Dentistry",
    description:
      "Routine dental checkups, oral examinations, fillings and preventive dental care.",
    tags: ["Dental Checkups", "Fillings"],
  },
  {
    icon: ShieldCheck,
    title: "Root Canal Treatment",
    description:
      "Treatment designed to address infection or damage inside a tooth and help preserve it.",
    tags: ["Tooth Pain", "Tooth Preservation"],
  },
  {
    icon: Sparkles,
    title: "Teeth Cleaning",
    description:
      "Professional cleaning options to help remove plaque and tartar and maintain oral hygiene.",
    tags: ["Scaling", "Oral Hygiene"],
  },
  {
    icon: Smile,
    title: "Braces & Orthodontics",
    description:
      "Dental alignment options to address crooked teeth, spacing and bite-related concerns.",
    tags: ["Teeth Alignment", "Bite Correction"],
  },
  {
    icon: HeartPulse,
    title: "Crowns & Bridges",
    description:
      "Restorative dental options for damaged teeth and certain missing-tooth situations.",
    tags: ["Tooth Restoration", "Dental Bridges"],
  },
  {
    icon: Stethoscope,
    title: "Tooth Extraction",
    description:
      "Dental assessment and removal of a tooth when extraction is clinically necessary.",
    tags: ["Dental Assessment", "Tooth Removal"],
  },
];

export default function Treatments() {
  return (
    <section id="treatments" className="section-padding bg-[#f5fafb]">
      <div className="container-custom">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-label">OUR DENTAL SERVICES</span>

          <h2 className="section-title mt-5">
            Complete Care for
            <span className="block text-teal-700">
              Your Dental Health
            </span>
          </h2>

          <p className="section-description mt-4">
            Explore common dental treatment options and learn more
            about caring for your teeth and gums.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {treatments.map((treatment) => {
            const Icon = treatment.icon;

            return (
              <article
                key={treatment.title}
                className="service-card group flex flex-col"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 transition group-hover:bg-teal-700 group-hover:text-white">
                  <Icon size={27} />
                </div>

                <h3 className="mt-6 text-xl font-bold text-[#173047]">
                  {treatment.title}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-7 text-slate-500">
                  {treatment.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {treatment.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#f0f7f8] px-3 py-1.5 text-xs font-medium text-teal-800"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href="#appointment"
                  className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-sm font-bold text-teal-700"
                >
                  Enquire About Treatment
                  <ArrowUpRight
                    size={18}
                    className="transition group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </a>
              </article>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 rounded-2xl border border-teal-100 bg-white p-6 text-center sm:flex-row">
          <CheckCircle2 className="text-teal-700" size={23} />
          <p className="text-sm text-slate-600">
            Every treatment should begin with a proper dental assessment
            by a qualified dental professional.
          </p>
        </div>
      </div>
    </section>
  );
}
