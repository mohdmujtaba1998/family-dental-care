
import {
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  ArrowRight,
} from "lucide-react";

const features = [
  {
    icon: HeartHandshake,
    title: "Patient-First Approach",
    description:
      "We believe every patient deserves attention, clear communication and a comfortable dental care experience.",
  },
  {
    icon: ShieldCheck,
    title: "Focus on Oral Health",
    description:
      "Explore dental care options designed to help maintain healthy teeth and gums.",
  },
  {
    icon: Stethoscope,
    title: "Dental Care Services",
    description:
      "Learn about different dental treatments and find the care options that suit your needs.",
  },
  {
    icon: Sparkles,
    title: "Healthy, Confident Smiles",
    description:
      "Our goal is to help patients understand their oral health and make informed care decisions.",
  },
];

export default function About() {
  return (
    <section id="about" className="section-padding bg-white">
      <div className="container-custom grid items-center gap-14 lg:grid-cols-2">
        <div className="relative">
          <div className="overflow-hidden rounded-[24px] bg-[#eaf7f8]">
            <img
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1100&q=85"
              alt="Modern dental treatment room"
              className="h-[390px] w-full object-cover sm:h-[470px]"
            />
          </div>

          <div className="absolute -bottom-6 right-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-xl sm:-right-5">
            <p className="text-3xl font-extrabold text-teal-700">
              Your Smile
            </p>
            <p className="mt-1 text-sm font-medium text-slate-500">
              Deserves thoughtful care
            </p>
          </div>
        </div>

        <div className="pt-4 lg:pt-0">
          <span className="section-label">ABOUT OUR CLINIC</span>

          <h2 className="section-title mt-5">
            Welcome to
            <span className="block text-teal-700">
              Family Dental Care
            </span>
          </h2>

          <p className="section-description mt-5">
            Located in Herbertpur, Uttarakhand, Family Dental Care is
            a dental clinic where patients can explore oral healthcare
            services and take steps towards maintaining healthy smiles.
          </p>

          <p className="section-description mt-4">
            We believe that understanding your dental health is an
            important part of making confident decisions about your
            treatment. Our website makes it easier to discover dental
            services, learn about oral health and contact the clinic.
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div key={feature.title} className="flex gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                    <Icon size={22} />
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-[#173047]">
                      {feature.title}
                    </h3>
                    <p className="mt-1 text-xs leading-6 text-slate-500">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <a
            href="#treatments"
            className="mt-9 inline-flex items-center gap-2 font-bold text-teal-700 transition hover:gap-3"
          >
            Explore Our Treatments
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
