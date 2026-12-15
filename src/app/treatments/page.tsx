
"use client";

import { useMemo, useState, type SyntheticEvent } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Search,
  X,
  HeartPulse,
  Sparkles,
  ShieldCheck,
  Smile,
  Activity,
  CircleDot,
  Baby,
  Stethoscope,
  Clock3,
  CheckCircle2,
  ChevronRight,
  CalendarDays,
  MapPin,
} from "lucide-react";

function applyFallbackImage(
  event: SyntheticEvent<HTMLImageElement>,
  fallbackUrl: string
) {
  const img = event.currentTarget;
  if (img.dataset.fallbackApplied) return;
  img.dataset.fallbackApplied = "true";
  img.src = fallbackUrl;
}

const treatmentCategories = [
  {
    id: "general-dentistry",
    number: "01",
    title: "General Dentistry",
    description:
      "Essential dental care for maintaining healthy teeth and addressing everyday dental concerns.",
    icon: Stethoscope,
    image: "/images/treatments/general-dentistry.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=80",
    imageAlt: "General dentistry checkup and oral examination",
    treatments: [
      {
        name: "Dental Checkup",
        description: "Complete examination of teeth and gums.",
      },
      {
        name: "Dental Fillings",
        description: "Treatment of cavities and tooth decay.",
      },
      {
        name: "Toothache Treatment",
        description: "Diagnosis and treatment of dental pain.",
      },
      {
        name: "Dental X-Ray",
        description: "Dental imaging for accurate diagnosis.",
      },
      {
        name: "Emergency Dental Care",
        description: "Prompt care for urgent dental problems.",
      },
    ],
  },
  {
    id: "preventive-care",
    number: "02",
    title: "Teeth Cleaning & Preventive Care",
    description:
      "Preventive dental procedures that help maintain oral hygiene and protect your teeth.",
    icon: ShieldCheck,
    image: "/images/treatments/teeth-cleaning.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Ultrasonic scaling and preventive teeth cleaning",
    treatments: [
      {
        name: "Teeth Cleaning (Scaling)",
        description: "Removes plaque and hardened tartar.",
      },
      {
        name: "Teeth Polishing",
        description: "Helps remove surface stains and smooth teeth.",
      },
      {
        name: "Fluoride Treatment",
        description: "Helps strengthen tooth enamel.",
      },
      {
        name: "Dental Sealants",
        description: "Protects vulnerable tooth surfaces from decay.",
      },
    ],
  },
  {
    id: "root-canal-restorative",
    number: "03",
    title: "Root Canal & Restorative Dentistry",
    description:
      "Treatments to address damaged or infected teeth and restore their function.",
    icon: HeartPulse,
    image: "/images/treatments/root-canal.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Root canal therapy and restorative tooth care",
    treatments: [
      {
        name: "Root Canal Treatment (RCT)",
        description: "Treats infection inside the tooth.",
      },
      {
        name: "Re-Root Canal Treatment",
        description: "Retreatment of previously treated teeth.",
      },
      {
        name: "Dental Crowns",
        description: "Protects and restores damaged teeth.",
      },
      {
        name: "Dental Bridges",
        description: "Replaces one or more missing teeth.",
      },
      {
        name: "Tooth Restoration",
        description: "Repairs damaged or weakened teeth.",
      },
    ],
  },
  {
    id: "cosmetic-dentistry",
    number: "04",
    title: "Cosmetic Dentistry",
    description:
      "Dental treatments focused on improving the appearance of teeth and smiles.",
    icon: Sparkles,
    image: "/images/treatments/cosmetic-dentistry.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Cosmetic dentistry veneers and smile designing",
    treatments: [
      {
        name: "Teeth Whitening",
        description: "Improves the brightness of your smile.",
      },
      {
        name: "Smile Designing",
        description: "Enhances the appearance of your smile.",
      },
      {
        name: "Dental Veneers",
        description: "Improves the shape and appearance of teeth.",
      },
      {
        name: "Composite Bonding",
        description: "Repairs minor chips, gaps and imperfections.",
      },
    ],
  },
  {
    id: "braces-orthodontics",
    number: "05",
    title: "Braces & Orthodontic Treatment",
    description:
      "Orthodontic options to address crooked teeth, spacing and bite alignment.",
    icon: Smile,
    image: "/images/treatments/braces.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Braces and orthodontic teeth alignment",
    treatments: [
      {
        name: "Metal Braces",
        description: "Corrects crooked and misaligned teeth.",
      },
      {
        name: "Ceramic Braces",
        description: "Tooth-coloured braces for discreet treatment.",
      },
      {
        name: "Clear Aligners",
        description: "Transparent removable teeth aligners.",
      },
      {
        name: "Bite Correction",
        description: "Helps correct improper bite alignment.",
      },
      {
        name: "Retainers",
        description: "Helps maintain teeth alignment after treatment.",
      },
    ],
  },
  {
    id: "dental-implants",
    number: "06",
    title: "Dental Implants",
    description:
      "Implant-based options for replacing missing teeth and restoring your smile.",
    icon: CircleDot,
    image: "/images/treatments/dental-implants.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Dental implants and tooth replacement",
    treatments: [
      {
        name: "Single Tooth Implant",
        description: "Replaces one missing tooth.",
      },
      {
        name: "Multiple Dental Implants",
        description: "Replaces multiple missing teeth.",
      },
      {
        name: "Full Mouth Implants",
        description: "Restores an entire arch of missing teeth.",
      },
      {
        name: "Implant-Supported Crowns",
        description: "Provides a fixed replacement for missing teeth.",
      },
    ],
  },
  {
    id: "extraction-oral-surgery",
    number: "07",
    title: "Tooth Extraction & Oral Surgery",
    description:
      "Dental procedures for removing severely damaged, problematic or impacted teeth.",
    icon: Activity,
    image: "/images/treatments/tooth-extraction.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Oral surgery and tooth extraction care",
    treatments: [
      {
        name: "Tooth Extraction",
        description: "Removal of severely damaged teeth.",
      },
      {
        name: "Wisdom Tooth Removal",
        description: "Treatment and removal of problematic wisdom teeth.",
      },
      {
        name: "Surgical Tooth Extraction",
        description: "Surgical removal of difficult teeth.",
      },
      {
        name: "Impacted Tooth Removal",
        description: "Treatment of teeth trapped beneath the gums.",
      },
    ],
  },
  {
    id: "childrens-dentistry",
    number: "08",
    title: "Children's Dentistry",
    description:
      "Dental care focused on children's oral health and developing teeth.",
    icon: Baby,
    image: "/images/treatments/childrens-dentistry.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Children dental care and checkups",
    treatments: [
      {
        name: "Kids Dental Checkup",
        description: "Dental examination for children.",
      },
      {
        name: "Milk Tooth Treatment",
        description: "Treatment of cavities and problems in milk teeth.",
      },
      {
        name: "Fluoride Application",
        description: "Helps protect children's teeth against cavities.",
      },
      {
        name: "Space Maintainers",
        description: "Preserves space for permanent teeth.",
      },
    ],
  },
  {
    id: "gum-treatment",
    number: "09",
    title: "Gum Treatment",
    description:
      "Treatments to address common gum concerns and support healthier gums.",
    icon: HeartPulse,
    image: "/images/treatments/gum-treatment.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Gum disease treatment and periodontal care",
    treatments: [
      {
        name: "Gum Disease Treatment",
        description: "Treats common gum problems.",
      },
      {
        name: "Bleeding Gums Treatment",
        description: "Diagnoses and manages bleeding gums.",
      },
      {
        name: "Deep Teeth Cleaning",
        description: "Removes deposits below the gumline.",
      },
      {
        name: "Scaling & Root Planing",
        description: "Deep cleaning to manage gum disease.",
      },
    ],
  },
  {
    id: "dentures-artificial-teeth",
    number: "10",
    title: "Dentures & Artificial Teeth",
    description:
      "Options for replacing missing teeth and restoring everyday oral function.",
    icon: Smile,
    image: "/images/treatments/dentures.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Complete and partial dentures for tooth replacement",
    treatments: [
      {
        name: "Complete Dentures",
        description: "Replaces all missing teeth in an arch.",
      },
      {
        name: "Partial Dentures",
        description: "Replaces some missing teeth.",
      },
      {
        name: "Flexible Dentures",
        description: "Flexible removable tooth replacement.",
      },
      {
        name: "Denture Repair",
        description: "Repairs damaged or broken dentures.",
      },
      {
        name: "Full Mouth Rehabilitation",
        description: "Comprehensive restoration of oral function.",
      },
    ],
  },
];

const totalTreatments = treatmentCategories.reduce(
  (total, category) => total + category.treatments.length,
  0
);

export default function TreatmentsPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredCategories = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    if (!query) return treatmentCategories;

    return treatmentCategories
      .map((category) => ({
        ...category,
        treatments: category.treatments.filter(
          (treatment) =>
            treatment.name.toLowerCase().includes(query) ||
            treatment.description.toLowerCase().includes(query) ||
            category.title.toLowerCase().includes(query)
        ),
      }))
      .filter((category) => category.treatments.length > 0);
  }, [searchTerm]);

  const visibleCount = filteredCategories.reduce(
    (total, category) => total + category.treatments.length,
    0
  );

  return (
    <main className="overflow-hidden bg-white">
      {/* HERO SECTION - MATCHING HOME PAGE */}
      <section className="relative isolate overflow-hidden bg-[#071013] text-white">
        {/* Background gradients */}
        <div
          className="absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(circle at 78% 35%, rgba(16,132,148,0.34), transparent 40%), radial-gradient(circle at 12% 82%, rgba(34,229,229,0.12), transparent 36%)",
          }}
        />

        {/* Decorative background effects */}
        <div className="pointer-events-none absolute -right-20 -top-20 -z-10 h-72 w-72 rounded-full bg-[#22e5e5]/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-20 -z-10 h-72 w-72 rounded-full bg-[#0D838E]/20 blur-3xl" />

        {/* Right-side clinic image */}
        <div className="absolute inset-y-0 right-0 -z-10 hidden w-[56%] md:block">
          <img
            src="/images/hero-clinic.jpg"
            alt="Family Dental Care clinic"
            className="h-full w-full object-cover opacity-40"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#071013] via-[#071013]/55 to-transparent" />

          <div className="absolute inset-0 bg-gradient-to-t from-[#071013]/70 via-transparent to-[#071013]/20" />
        </div>

        {/* Hero content */}
        <div className="clinic-container relative grid min-h-[590px] items-center gap-12 py-14 md:min-h-[650px] md:grid-cols-12 md:py-22">
          <div className="relative z-10 max-w-2xl md:col-span-7">
            <span className="eyebrow-cyan">
              <Stethoscope size={15} />
              FAMILY DENTAL CARE · HERBERTPUR
            </span>

            <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-[62px]">
              Complete Dental Care{" "}
              <span className="text-[#22e5e5]">
                Under One Roof.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
              From routine checkups and preventive care to
              restorative and cosmetic treatments, explore
              the dental services available at Family Dental Care.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/appointment"
                className="btn-cyan px-7 py-3.5 text-sm"
              >
                Book an Appointment
                <ArrowRight size={17} />
              </Link>

              <a
                href="tel:+918057513449"
                className="btn-dark-glass px-7 py-3.5 text-sm"
              >
                Contact Our Clinic
                <ArrowRight size={17} />
              </a>
            </div>

            {/* Hero highlights */}
            <div className="mt-11 grid max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-6">
              <div>
                <p className="text-xl font-extrabold text-[#22e5e5] sm:text-2xl">
                  10
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-400 sm:text-sm">
                  Treatment Categories
                </p>
              </div>

              <div>
                <p className="text-xl font-extrabold text-[#22e5e5] sm:text-2xl">
                  {totalTreatments}
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-400 sm:text-sm">
                  Listed Treatments
                </p>
              </div>

              <div>
                <p className="text-xl font-extrabold text-[#22e5e5] sm:text-2xl">
                  7 Days
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-400 sm:text-sm">
                  Clinic Open
                </p>
              </div>
            </div>
          </div>

          {/* Right-side information card */}
          <div className="relative z-10 hidden md:col-span-5 md:flex md:justify-end">
            <div className="w-full max-w-sm rounded-3xl border border-white/15 bg-[#0B2024]/75 p-7 shadow-2xl shadow-black/20 backdrop-blur-xl">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#22e5e5]/30 bg-[#22e5e5]/10 text-[#22e5e5]">
                <HeartPulse size={28} />
              </div>

              <h2 className="mt-6 text-2xl font-bold text-white">
                Care for Every Smile
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-300">
                Explore our range of dental services and find
                treatment information to help you understand
                your dental care options.
              </p>

              <div className="mt-6 space-y-4 border-t border-white/10 pt-5">
                <div className="flex items-center gap-3">
                  <CheckCircle2
                    size={19}
                    className="shrink-0 text-[#22e5e5]"
                  />
                  <p className="text-sm font-medium text-slate-200">
                    General and preventive care
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <CheckCircle2
                    size={19}
                    className="shrink-0 text-[#22e5e5]"
                  />
                  <p className="text-sm font-medium text-slate-200">
                    Restorative and cosmetic treatments
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <CheckCircle2
                    size={19}
                    className="shrink-0 text-[#22e5e5]"
                  />
                  <p className="text-sm font-medium text-slate-200">
                    Individual treatment assessment
                  </p>
                </div>
              </div>

              <Link
                href="/appointment"
                className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-[#22e5e5] px-5 py-3.5 text-sm font-bold text-[#071013] transition hover:bg-white"
              >
                Explore Treatments
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="bg-white px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#0D838E]">
            Explore Our Services
          </span>

          <h2 className="mt-4 text-3xl font-bold leading-tight text-[#0F262B] sm:text-4xl">
            Find the Dental Care You Need
          </h2>

          <p className="mt-5 text-sm leading-8 text-[#52666B] sm:text-base">
            Every smile has different needs. Browse our
            treatment categories to learn about the services
            offered at Family Dental Care. Our dental team
            can help you understand suitable options after
            examining your dental condition.
          </p>
        </div>
      </section>

      {/* SEARCH AND CATEGORY NAVIGATION */}
      <section className="bg-[#F3F9FA] px-5 py-12 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-2xl font-bold text-[#0F262B] sm:text-3xl">
              Explore Our Treatment Categories
            </h2>

            <p className="mt-3 text-sm leading-7 text-[#52666B]">
              Search for a specific treatment or select a
              category to explore its services.
            </p>
          </div>

          <div className="mx-auto mt-8 max-w-2xl">
            <div className="relative">
              <Search
                size={20}
                className="absolute left-5 top-1/2 -translate-y-1/2 text-[#0D838E]"
              />

              <input
                id="treatment-search"
                type="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search treatments, e.g. Dental Implants..."
                aria-label="Search dental treatments"
                className="w-full rounded-full border border-[#D5E6E9] bg-white py-4 pl-14 pr-14 text-sm text-[#0F262B] shadow-sm outline-none transition placeholder:text-slate-400 focus:border-[#0D838E] focus:ring-2 focus:ring-[#0D838E]/10"
              />

              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm("")}
                  aria-label="Clear search"
                  className="absolute right-4 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-[#52666B] transition hover:bg-[#E3F5F5] hover:text-[#0D838E]"
                >
                  <X size={18} />
                </button>
              )}
            </div>

            <p className="mt-3 text-center text-xs text-[#71868A]">
              Showing {visibleCount} of {totalTreatments} treatments
            </p>
          </div>

          {!searchTerm && (
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              {treatmentCategories.map((category) => (
                <a
                  key={category.id}
                  href={`#${category.id}`}
                  className="rounded-full border border-[#D5E6E9] bg-white px-4 py-2.5 text-xs font-semibold text-[#38545A] transition hover:border-[#0D838E] hover:bg-[#0D838E] hover:text-white sm:text-sm"
                >
                  {category.title}
                </a>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ALL TREATMENT CATEGORIES */}
      <section className="bg-white px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          {filteredCategories.length > 0 ? (
            <div className="space-y-16 sm:space-y-20">
              {filteredCategories.map((category) => {
                const CategoryIcon = category.icon;

                return (
                  <section
                    key={category.id}
                    id={category.id}
                    className="scroll-mt-28"
                  >
                    {/* Category Heading & Visual Banner */}
                    <div className="mb-8 grid gap-6 border-b border-[#D5E6E9] pb-8 lg:grid-cols-[1.35fr_0.65fr] lg:items-center">
                      <div className="flex items-start gap-4">
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#E3F5F5] text-[#0D838E]">
                          <CategoryIcon size={26} />
                        </div>

                        <div>
                          <div className="mb-2 flex flex-wrap items-center gap-2">
                            <span className="text-xs font-bold tracking-[0.15em] text-[#0D838E]">
                              CATEGORY {category.number}
                            </span>

                            <span className="h-1 w-1 rounded-full bg-[#18A8DC]" />

                            <span className="text-xs text-[#71868A]">
                              {category.treatments.length} Treatments
                            </span>
                          </div>

                          <h2 className="text-2xl font-bold leading-tight text-[#0F262B] sm:text-3xl">
                            {category.title}
                          </h2>

                          <p className="mt-2 max-w-2xl text-sm leading-7 text-[#52666B]">
                            {category.description}
                          </p>

                          {!searchTerm && (
                            <button
                              type="button"
                              onClick={() =>
                                document
                                  .getElementById("treatment-search")
                                  ?.scrollIntoView({
                                    behavior: "smooth",
                                    block: "center",
                                  })
                              }
                              className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-[#0D838E] transition hover:text-[#074A54]"
                            >
                              Search Treatments
                              <Search size={14} />
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="overflow-hidden rounded-2xl border border-[#D5E6E9] bg-[#F3F9FA] shadow-xs">
                        <img
                          src={category.image}
                          alt={category.imageAlt}
                          loading="lazy"
                          onError={(e) =>
                            applyFallbackImage(e, category.fallbackImage)
                          }
                          className="h-44 w-full object-cover sm:h-48"
                        />
                      </div>
                    </div>

                    {/* Treatment Cards */}
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                      {category.treatments.map((treatment, index) => (
                        <article
                          key={treatment.name}
                          className="group flex h-full flex-col rounded-2xl border border-[#D5E6E9] bg-[#FBFDFD] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#56C2C4] hover:bg-white hover:shadow-xl"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E3F5F5] text-[#0D838E] transition group-hover:bg-[#0D838E] group-hover:text-white">
                              <CategoryIcon size={21} />
                            </div>

                            <span className="text-xs font-bold tracking-wider text-[#9AADB0]">
                              {category.number}.
                              {String(index + 1).padStart(2, "0")}
                            </span>
                          </div>

                          <h3 className="mt-6 text-lg font-bold text-[#0F262B] transition group-hover:text-[#0D838E]">
                            {treatment.name}
                          </h3>

                          <p className="mt-3 flex-1 text-sm leading-7 text-[#617579]">
                            {treatment.description}
                          </p>

                          <Link
                            href={`/appointment?treatment=${encodeURIComponent(
                              treatment.name
                            )}`}
                            className="mt-6 inline-flex items-center justify-between border-t border-[#E1ECEE] pt-5 text-sm font-bold text-[#0D838E] transition group-hover:text-[#074A54]"
                          >
                            Book This Treatment
                            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E3F5F5] transition group-hover:bg-[#0D838E] group-hover:text-white">
                              <ArrowRight size={16} />
                            </span>
                          </Link>
                        </article>
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>
          ) : (
            <div className="rounded-3xl border border-[#D5E6E9] bg-[#F3F9FA] px-6 py-16 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-[#0D838E]">
                <Search size={28} />
              </div>

              <h3 className="mt-6 text-xl font-bold text-[#0F262B]">
                No Treatments Found
              </h3>

              <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#52666B]">
                We couldn&apos;t find a treatment matching &ldquo;{searchTerm}&rdquo;.
                Try another search term or browse all our treatments.
              </p>

              <button
                type="button"
                onClick={() => setSearchTerm("")}
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#0D838E] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#074A54]"
              >
                Clear Search
                <X size={16} />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* IMPORTANT INFORMATION */}
      <section className="bg-[#F3F9FA] px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#0D838E]">
              Your Dental Care Journey
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight text-[#0F262B] sm:text-4xl">
              The Right Treatment Starts With the Right Assessment.
            </h2>

            <p className="mt-5 text-sm leading-8 text-[#52666B] sm:text-base">
              Every patient&apos;s dental needs are different.
              A dental examination helps determine the
              appropriate treatment options for your condition.
              Contact our clinic to discuss your concerns and
              arrange a visit.
            </p>

            <Link
              href="/doctors"
              className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#0D838E] transition hover:text-[#074A54]"
            >
              Meet Our Doctors
              <ChevronRight size={18} />
            </Link>
          </div>

          <div className="rounded-3xl border border-[#D5E6E9] bg-white p-7 shadow-sm sm:p-9">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E3F5F5] text-[#0D838E]">
                <Clock3 size={23} />
              </div>

              <div>
                <h3 className="font-bold text-[#0F262B]">
                  Clinic Opening Hours
                </h3>
                <p className="mt-1 text-xs text-[#71868A]">
                  Monday to Sunday
                </p>
              </div>
            </div>

            <div className="mt-7 space-y-4 border-t border-[#E1ECEE] pt-6">
              <div className="flex items-center justify-between gap-4 text-sm">
                <span className="text-[#52666B]">Clinic Hours</span>
                <span className="font-bold text-[#0F262B]">
                  9:30 AM – 5:00 PM
                </span>
              </div>

              <div className="flex items-center justify-between gap-4 text-sm">
                <span className="text-[#52666B]">Lunch Break</span>
                <span className="font-bold text-[#0F262B]">
                  2:00 PM – 3:00 PM
                </span>
              </div>
            </div>

            <p className="mt-6 rounded-xl bg-[#F3F9FA] p-4 text-xs leading-6 text-[#52666B]">
              The clinic is unavailable during the lunch break.
              Please plan your visit accordingly.
            </p>

            <a
              href="tel:+918057513449"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#0D838E] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#074A54]"
            >
              Contact the Clinic
              <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-white px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-[#071719] px-7 py-14 text-center text-white sm:px-12 sm:py-16">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0D838E] text-white">
            <CalendarDays size={27} />
          </div>

          <h2 className="mx-auto mt-7 max-w-3xl text-3xl font-bold leading-tight sm:text-4xl">
            Ready to Take the First Step Towards a Healthier Smile?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-slate-300 sm:text-base">
            Get in touch with Family Dental Care to discuss
            your dental concerns and request an appointment.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/appointment"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0D838E] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#18A8DC]"
            >
              Request an Appointment
              <ArrowRight size={18} />
            </Link>

            <a
              href="https://wa.me/918057513449"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-8 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-[#071719]"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
