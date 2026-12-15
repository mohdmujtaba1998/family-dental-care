"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Phone,
  ChevronDown,
  Clock,
  MapPin,
  CalendarCheck,
} from "lucide-react";
import FamilyDentalCareLogo from "@/components/FamilyDentalCareLogo";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Our Doctors", href: "/doctors" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

const treatmentCategories = [
  { label: "General Dentistry", id: "general-dentistry" },
  { label: "Cleaning & Preventive", id: "cleaning-preventive" },
  { label: "Root Canal & Restorative", id: "root-canal-restorative" },
  { label: "Cosmetic Dentistry", id: "cosmetic-dentistry" },
  { label: "Braces & Orthodontics", id: "braces-orthodontics" },
  { label: "Dental Implants", id: "dental-implants" },
  {
    label: "Tooth Extraction & Oral Surgery",
    id: "tooth-extraction-oral-surgery",
  },
  { label: "Children's Dentistry", id: "childrens-dentistry" },
  { label: "Gum Treatment", id: "gum-treatment" },
  { label: "Dentures & Artificial Teeth", id: "dentures-artificial-teeth" },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [treatmentsOpen, setTreatmentsOpen] = useState(false);

  const closeMenus = () => {
    setMenuOpen(false);
    setTreatmentsOpen(false);
  };

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return false;
    return pathname.startsWith(href);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 w-full border-b border-slate-200/80 bg-white/95 shadow-sm backdrop-blur-md">
      {/* Desktop Top Clinical Bar (32px) */}
      <div className="hidden border-b border-slate-100 bg-[#071013] text-xs text-slate-300 lg:block">
        <div className="clinic-container flex h-8 items-center justify-between gap-4">
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={13} className="text-[#22e5e5]" />
              Dehradun Road, near Punjab &amp; Sind Bank, Herbertpur
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock size={13} className="text-[#22e5e5]" />
              Mon–Sun: 9:30 AM – 5:00 PM (Lunch 2–3 PM)
            </span>
          </div>

          <a
            href="tel:+918057513449"
            className="inline-flex items-center gap-1.5 font-semibold text-[#22e5e5] transition-colors hover:text-white"
          >
            <Phone size={13} />
            Call: +91 80575 13449
          </a>
        </div>
      </div>

      {/* Main Header (88px) */}
      <div className="clinic-container flex h-[88px] items-center justify-between gap-4">
       {/* Logo */}
          <Link
            href="/"
            onClick={closeMenus}
            className="flex shrink-0 items-center"
            aria-label="Family Dental Care Home"
          >
            <FamilyDentalCareLogo className="h-[76px] w-auto max-w-[280px] sm:h-[82px] sm:max-w-[320px] lg:h-[86px] lg:max-w-[340px]" />
          </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-5 xl:gap-7 lg:flex"
        >
          {navLinks.slice(0, 2).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`whitespace-nowrap text-sm font-semibold transition-colors duration-200 ${
                isActive(link.href)
                  ? "text-[#0b8799]"
                  : "text-slate-700 hover:text-[#0b8799]"
              }`}
            >
              {link.label}
            </Link>
          ))}

          {/* Treatments Hover Dropdown */}
          <div className="group relative">
            <Link
              href="/treatments"
              className={`flex items-center gap-1 whitespace-nowrap py-2 text-sm font-semibold transition-colors duration-200 ${
                pathname.startsWith("/treatments")
                  ? "text-[#0b8799]"
                  : "text-slate-700 hover:text-[#0b8799]"
              }`}
            >
              Treatments
              <ChevronDown
                size={16}
                className="transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180"
              />
            </Link>

            {/* Dropdown Categories */}
            <div className="invisible absolute left-1/2 top-full z-50 w-[400px] -translate-x-1/2 translate-y-2 rounded-2xl border border-slate-200 bg-white p-3.5 opacity-0 shadow-2xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
              <div className="mb-2 border-b border-slate-100 px-3 pb-2.5">
                <p className="text-sm font-extrabold text-[#0c1b22]">
                  Explore Our Treatments
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  44+ specialized dental services across 10 categories
                </p>
              </div>

              <div className="grid grid-cols-2 gap-1">
                {treatmentCategories.map((category) => (
                  <Link
                    key={category.id}
                    href={`/treatments#${category.id}`}
                    className="rounded-lg px-3 py-2 text-xs font-semibold leading-5 text-slate-700 transition-colors hover:bg-teal-50 hover:text-[#0b8799]"
                  >
                    {category.label}
                  </Link>
                ))}
              </div>

              <div className="mt-2.5 border-t border-slate-100 pt-2">
                <Link
                  href="/treatments"
                  className="flex items-center justify-between rounded-lg bg-[#f5fafb] px-3 py-2.5 text-xs font-bold text-[#0b8799] transition-colors hover:bg-teal-50"
                >
                  <span>View All Treatments</span>
                  <span>→</span>
                </Link>
              </div>
            </div>
          </div>

          {navLinks.slice(2).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`whitespace-nowrap text-sm font-semibold transition-colors duration-200 ${
                isActive(link.href)
                  ? "text-[#0b8799]"
                  : "text-slate-700 hover:text-[#0b8799]"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Appointment Button */}
        <Link
          href="/appointment"
          className="hidden shrink-0 items-center justify-center gap-2 rounded-full bg-[#0b8799] px-5 py-3 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#097282] lg:inline-flex"
        >
          <CalendarCheck size={17} />
          Book Appointment
        </Link>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-700 transition-colors hover:border-[#0b8799] hover:bg-teal-50 hover:text-[#0b8799] lg:hidden"
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="max-h-[calc(100dvh-88px)] overflow-y-auto border-t border-slate-200 bg-white px-5 py-4 shadow-xl lg:hidden"
        >
          <div className="clinic-container flex flex-col gap-1">
            {navLinks.slice(0, 2).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenus}
                className={`rounded-lg px-3 py-3 text-sm font-semibold transition-colors ${
                  isActive(link.href)
                    ? "bg-teal-50 text-[#0b8799]"
                    : "text-slate-700 hover:bg-teal-50 hover:text-[#0b8799]"
                }`}
              >
                {link.label}
              </Link>
            ))}

            {/* Mobile Treatments Accordion */}
            <div>
              <div className="flex items-center rounded-lg transition-colors hover:bg-teal-50">
                <Link
                  href="/treatments"
                  className="flex-1 px-3 py-3 text-sm font-semibold text-slate-700 hover:text-[#0b8799]"
                  onClick={closeMenus}
                >
                  Treatments
                </Link>

                <button
                  type="button"
                  aria-label="Show treatment categories"
                  aria-expanded={treatmentsOpen}
                  onClick={() => setTreatmentsOpen(!treatmentsOpen)}
                  className="flex h-11 w-12 items-center justify-center text-slate-600 hover:text-[#0b8799]"
                >
                  <ChevronDown
                    size={18}
                    className={`transition-transform duration-200 ${
                      treatmentsOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </div>

              {treatmentsOpen && (
                <div className="ml-3 mt-1 border-l-2 border-teal-100 pl-3">
                  {treatmentCategories.map((category) => (
                    <Link
                      key={category.id}
                      href={`/treatments#${category.id}`}
                      onClick={closeMenus}
                      className="block rounded-lg px-3 py-2 text-sm text-slate-600 transition-colors hover:bg-teal-50 hover:text-[#0b8799]"
                    >
                      {category.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {navLinks.slice(2).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenus}
                className={`rounded-lg px-3 py-3 text-sm font-semibold transition-colors ${
                  isActive(link.href)
                    ? "bg-teal-50 text-[#0b8799]"
                    : "text-slate-700 hover:bg-teal-50 hover:text-[#0b8799]"
                }`}
              >
                {link.label}
              </Link>
            ))}

            {/* Mobile Drawer CTAs */}
            <div className="mt-3 grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-4">
              <a
                href="tel:+918057513449"
                onClick={closeMenus}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-slate-50 px-4 py-3 text-sm font-bold text-slate-800"
              >
                <Phone size={16} className="text-[#0b8799]" />
                Call Clinic
              </a>

              <Link
                href="/appointment"
                onClick={closeMenus}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0b8799] px-4 py-3 text-sm font-bold text-white"
              >
                <CalendarCheck size={16} />
                Book Visit
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}