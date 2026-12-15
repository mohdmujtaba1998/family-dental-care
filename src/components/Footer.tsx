
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  ArrowUpRight,
  Clock,
  MessageCircle,
} from "lucide-react";
import FamilyDentalCareLogo from "@/components/FamilyDentalCareLogo";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Treatments", href: "/treatments" },
  { label: "Our Doctors", href: "/doctors" },
  { label: "Gallery", href: "/gallery" },
  { label: "Book Appointment", href: "/appointment" },
  { label: "Contact", href: "/contact" },
  { label: "Patient Reviews", href: "/#reviews" },
  { label: "FAQs", href: "/#faq" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#071013] text-white">
      <div className="clinic-container grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">

        {/* Clinic Information */}
        <div>
          <Link
            href="/"
            className="inline-flex items-center"
            aria-label="Family Dental Care Home"
          >
            <FamilyDentalCareLogo className="h-[130px] w-auto max-w-[500px]" />
          </Link>

          <p className="mt-5 max-w-sm text-sm leading-7 text-slate-300">
            Family Dental Care – Implant &amp; Orthodontic Center. Modern,
            gentle dental care for individuals and families in Herbertpur,
            Uttarakhand.
          </p>

          <div className="mt-6 flex flex-wrap gap-2.5">
            <Link
              href="/appointment"
              className="btn-cyan px-5 py-2.5 text-xs"
            >
              Book Appointment
              <ArrowUpRight size={15} />
            </Link>

            <a
              href="https://wa.me/918057513449"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-dark-glass px-4 py-2.5 text-xs"
            >
              <MessageCircle size={15} className="text-[#25D366]" />
              WhatsApp
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-base font-bold text-white">
            Quick Links
          </h3>

          <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-1">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-slate-300 transition-colors hover:text-[#22e5e5]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Information */}
        <div>
          <h3 className="text-base font-bold text-white">
            Contact Information
          </h3>

          <div className="mt-5 space-y-4">

            <div className="flex items-start gap-3">
              <MapPin
                size={18}
                className="mt-1 shrink-0 text-[#22e5e5]"
              />

              <div>
                <p className="text-sm leading-6 text-slate-300">
                  Dehradun Road, near Punjab &amp; Sind Bank, Herbertpur,
                  Uttarakhand 248142, India
                </p>

                <a
                  href="https://maps.app.goo.gl/FP9XAi5HY2YAALY39"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 inline-flex items-center gap-1 text-xs font-bold text-[#22e5e5] hover:underline"
                >
                  Get Directions
                  <ArrowUpRight size={13} />
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Phone size={17} className="shrink-0 text-[#22e5e5]" />

              <a
                href="tel:+918057513449"
                className="text-sm font-medium text-slate-300 transition-colors hover:text-[#22e5e5]"
              >
                +91 80575 13449
              </a>
            </div>

            <div className="flex items-center gap-3">
              <Mail size={17} className="shrink-0 text-[#22e5e5]" />

              <a
                href="mailto:dribu80@gmail.com"
                className="break-all text-sm text-slate-300 transition-colors hover:text-[#22e5e5]"
              >
                dribu80@gmail.com
              </a>
            </div>

            <div className="pt-1">
              <a
                href="https://www.facebook.com/FDCUK/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-300 transition-colors hover:text-[#22e5e5]"
              >
                Follow us on Facebook
                <ArrowUpRight size={14} />
              </a>
            </div>

          </div>
        </div>

        {/* Opening Hours */}
        <div>
          <h3 className="text-base font-bold text-white">
            Opening Hours
          </h3>

          <div className="mt-5 flex items-start gap-3">
            <Clock
              size={18}
              className="mt-1 shrink-0 text-[#22e5e5]"
            />

            <div className="text-sm leading-7 text-slate-300">
              <p className="font-bold text-white">
                Monday – Sunday
              </p>

              <p>9:30 AM – 5:00 PM</p>

              <div className="mt-3 border-t border-white/10 pt-3">
                <p className="font-bold text-white">
                  Lunch Break
                </p>

                <p>2:00 PM – 3:00 PM</p>
              </div>

              <p className="mt-3 inline-block rounded-full border border-cyan-300/25 bg-cyan-300/10 px-3 py-0.5 text-xs font-bold text-[#22e5e5]">
                Open all seven days
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* Bottom Copyright */}
      <div className="border-t border-white/10">
        <div className="clinic-container flex flex-col items-center justify-between gap-3 py-6 text-center sm:flex-row sm:text-left">

          <p className="text-xs text-slate-400">
            © 2026 Family Dental Care – Implant &amp; Orthodontic Center,
            Herbertpur. All rights reserved.
          </p>

          <p className="text-xs text-slate-400">
            Dehradun Road, Herbertpur, Uttarakhand
          </p>

        </div>
      </div>
    </footer>
  );
}
