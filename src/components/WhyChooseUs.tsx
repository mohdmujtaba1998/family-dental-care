
import {
  HeartHandshake,
  ShieldCheck,
  MessageCircleHeart,
  ClipboardCheck,
  Clock,
  Smile,
} from "lucide-react";

const benefits = [
  {
    icon: HeartHandshake,
    title: "Patient-Centred Care",
    description:
      "Every patient deserves respectful attention and a dental care experience that considers their individual needs.",
  },
  {
    icon: MessageCircleHeart,
    title: "Clear Communication",
    description:
      "Understanding your dental concerns and treatment options helps you make informed decisions.",
  },
  {
    icon: ShieldCheck,
    title: "Oral Health Awareness",
    description:
      "Learn about preventive care, healthy habits and the importance of regular dental assessments.",
  },
  {
    icon: ClipboardCheck,
    title: "Treatment Guidance",
    description:
      "Explore common dental treatments and discuss suitable options with a qualified dental professional.",
  },
  {
    icon: Clock,
    title: "Easy Appointment Enquiry",
    description:
      "Contact the clinic directly to ask questions and request an appointment.",
  },
  {
    icon: Smile,
    title: "Healthy Smile Goals",
    description:
      "We believe that informed choices and good oral hygiene are important for long-term dental health.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="section-label">WHY FAMILY DENTAL CARE</span>

            <h2 className="section-title mt-5">
              Dental Care That
              <span className="block text-teal-700">
                Starts With You
              </span>
            </h2>

            <p className="section-description mt-5 max-w-xl">
              Choosing dental care is an important decision. We want
              patients to feel informed, comfortable and confident
              when exploring their oral healthcare options.
            </p>

            <div className="mt-8 rounded-2xl bg-[#eaf7f8] p-6">
              <p className="text-lg font-bold text-[#173047]">
                Your oral health deserves attention.
              </p>

              <p className="mt-2 text-sm leading-7 text-slate-600">
                Whether you have a dental concern or simply want to
                learn about preventive care, take the first step by
                speaking with a dental professional.
              </p>

              <a
                href="#appointment"
                className="primary-button mt-5"
              >
                Contact Our Clinic
              </a>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <article
                  key={benefit.title}
                  className="rounded-2xl border border-slate-100 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-lg hover:shadow-teal-900/5"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                    <Icon size={23} />
                  </div>

                  <h3 className="mt-4 font-bold text-[#173047]">
                    {benefit.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {benefit.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
