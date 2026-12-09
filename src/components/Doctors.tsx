
import { Stethoscope, GraduationCap, CalendarDays, Phone } from "lucide-react";

export default function Doctors() {
  return (
    <section id="doctors" className="section-padding bg-[#f5fafb]">
      <div className="container-custom">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-label">OUR DENTAL CARE TEAM</span>
          <h2 className="section-title mt-5">
            Meet Your
            <span className="block text-teal-700">Dental Care Professional</span>
          </h2>
          <p className="section-description mt-4">
            Get to know the dental professional who can guide you
            through your oral healthcare journey.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-3xl overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm">
          <div className="grid md:grid-cols-2">
            <div className="flex min-h-[300px] flex-col items-center justify-center bg-[#eaf7f8] p-8 text-center">
              <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-white bg-white text-teal-700 shadow-lg">
                <Stethoscope size={52} strokeWidth={1.5} />
              </div>
              <p className="mt-5 text-sm font-semibold text-teal-800">
                FAMILY DENTAL CARE
              </p>
              <p className="mt-1 text-xs text-slate-500">
                HERBERTPUR, UTTARAKHAND
              </p>
            </div>

            <div className="flex flex-col justify-center p-8 sm:p-10">
              <span className="text-xs font-bold uppercase tracking-widest text-teal-700">
                Dental Professional
              </span>

              <h3 className="mt-3 text-2xl font-extrabold text-[#173047]">
                Our Dentist
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-500">
                Visit Family Dental Care to discuss your dental
                concerns, understand available treatment options
                and receive professional guidance.
              </p>

              <div className="mt-6 space-y-4">
                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <GraduationCap size={20} className="text-teal-700" />
                  Qualifications available from the clinic
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <Stethoscope size={20} className="text-teal-700" />
                  Dental consultation and guidance
                </div>
              </div>

              <a href="#appointment" className="primary-button mt-8 w-fit">
                <CalendarDays size={17} />
                Request Appointment
              </a>
            </div>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-slate-400">
          Doctor name, qualifications, experience and photograph
          will be added after confirmation by the clinic.
        </p>
      </div>
    </section>
  );
}
