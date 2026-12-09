
"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Phone, Toothbrush } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Treatments", href: "#treatments" },
  { label: "Our Doctors", href: "#doctors" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur-md">
      <div className="container-custom flex h-[76px] items-center justify-between gap-4">
        <Link
          href="#home"
          className="flex items-center gap-3"
          onClick={() => setMenuOpen(false)}
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
            <Toothbrush size={27} />
          </div>
          <div>
            <p className="text-base font-extrabold leading-tight text-[#173047]">
              Family Dental Care
            </p>
            <p className="mt-1 text-[11px] font-semibold tracking-wider text-teal-700">
              HERBERTPUR
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-slate-600 transition hover:text-teal-700"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <a href="#appointment" className="primary-button text-sm">
            <Phone size={16} />
            Book Appointment
          </a>
        </div>

        <button
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 lg:hidden"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {menuOpen && (
        <nav className="border-t border-slate-100 bg-white px-5 py-4 shadow-lg lg:hidden">
          <div className="container-custom flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-teal-50 hover:text-teal-700"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#appointment"
              onClick={() => setMenuOpen(false)}
              className="primary-button mt-2"
            >
              <Phone size={16} />
              Book Appointment
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
