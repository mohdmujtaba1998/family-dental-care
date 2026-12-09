
import Link from "next/link";
import {
  Toothbrush,
  MapPin,
  Phone,
  ArrowUpRight,
  Heart,
} from "lucide-react";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Treatments", href: "#treatments" },
  { label: "Our Doctors", href: "#doctors" },
  { label: "Patient Reviews", href: "#reviews" },
  { label: "FAQs", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#132b3d] text-white">
      <div className="container-custom grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2">
          <Link href="#home" className="inline-flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-700">
              <Toothbrush size={27} />
            </div>

            <div>
              <p className="text-lg font-extrabold">
                Family Dental Care
              </p>
              <p className="mt-1 text-[11px] font-semibold tracking-widest text-teal-300">
                HERBERTPUR
              </p>
            </div>
          </Link>

          <p className="mt-5 max-w-sm text-sm leading-7 text-slate-300">
            Explore dental care options, learn about oral health
            and contact Family Dental Care in Herbertpur,
            Uttarakhand.
          </p>

          <a
            href="#appointment"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-teal-700 px-5 py-3 text-sm font-bold transition hover:bg-teal-600"
          >
            Request Appointment
            <ArrowUpRight size={17} />
          </a>
        </div>

        <div>
          <h3 className="text-base font-bold">Quick Links</h3>

          <ul className="mt-5 space-y-3">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-slate-300 transition hover:text-teal-300"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-base font-bold">Contact Information</h3>

          <div className="mt-5 space-y-5">
            <div className="flex items-start gap-3">
              <MapPin size={19} className="mt-1 shrink-0 text-teal-300" />
              <p className="text-sm leading-6 text-slate-300">
                Herbertpur, Uttarakhand, India
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Phone size={18} className="shrink-0 text-teal-300" />
              <a
                href="tel:+918057513449"
                className="text-sm text-slate-300 hover:text-teal-300"
              >
                +91 80575 13449
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-custom flex flex-col items-center justify-between gap-3 py-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-slate-400">
            © 2026 Family Dental Care. All rights reserved.
          </p>

          <p className="flex items-center gap-1 text-xs text-slate-400">
            Made with <Heart size={13} className="fill-current text-rose-400" /> for healthier smiles.
          </p>
        </div>
      </div>
    </footer>
  );
}

