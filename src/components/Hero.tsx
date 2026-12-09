
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  MapPin,
  Phone,
  ShieldCheck,
  Smile,
} from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-[#f0f9fa]">
      <div className="container-custom grid min-h-[620px] items-center gap-12 py-16 lg:grid-cols-2 lg:py-20">
        <div className="reveal relative z-10">
          <div className="section-label mb-6">
            <Smile size={16} />
            YOUR SMILE MATTERS TO US
          </div>

          <h1 className="max-w-[650px] text-4xl font-extrabold leading-[1.15] tracking-tight text-[#173047] sm:text-5xl lg:text-[58px]">
            A Healthier Smile
            <span className="block text-[#087f8c]">
              Starts With
            </span>
            Better Dental Care.
          </h1>

          <p className="section-description mt-6 max-w-[540px]">
            Welcome to Family Dental Care, Herbertpur. Discover a
            comfortable approach to oral healthcare, explore dental
            treatments and take the next step towards a healthier smile.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="#appointment" className="primary-button">
              <CalendarDays size={18} />
              Book an Appointment
              <ArrowRight size={17} />
            </Link>

            <a href="tel:+918057513449" className="secondary-button">
              <Phone size={18} />
              Call Clinic
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-6 border-t border-teal-100 pt-7">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-teal-700">
                <MapPin size={19} />
              </div>
              <div>
                <p className="text-sm font-bold text-[#173047]">
                  Herbertpur
                </p>
                <p className="text-xs text-slate-500">
                  Uttarakhand, India
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-teal-700">
                <ShieldCheck size={19} />
              </div>
              <div>
                <p className="text-sm font-bold text-[#173047]">
                  Patient-focused
                </p>
                <p className="text-xs text-slate-500">
                  Dental care approach
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[560px] reveal">
          <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-teal-200/50 blur-3xl" />

          <div className="relative overflow-hidden rounded-[28px] border-[8px] border-white shadow-2xl shadow-teal-900/10">
            <img
              src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1200&q=85"
              alt="Dental professional providing patient care"
              className="h-[420px] w-full object-cover sm:h-[500px]"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#173047]/30 via-transparent to-transparent" />
          </div>

          <div className="absolute -bottom-5 -left-3 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl sm:-left-8">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-teal-50 text-teal-700">
              <Smile size={24} />
            </div>
            <div>
              <p className="text-sm font-bold text-[#173047]">
                Your Smile Journey
              </p>
              <p className="text-xs text-slate-500">
                Starts Here
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
