
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { readdir } from "node:fs/promises";
import path from "node:path";
import {
  ArrowRight,
  ArrowUpRight,
  Camera,
  MapPin,
  Images,
} from "lucide-react";

import GalleryGrid, { type GalleryImage } from "./GalleryGrid";

const IMAGE_EXTENSIONS = new Set([
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
  ".avif",
  ".gif",
  ".bmp",
  ".tif",
  ".tiff",
  ".svg",
  ".jfif",
  ".pjpeg",
  ".pjp",
]);

function getCategory(relativePath: string) {
  const normalizedPath = relativePath.replace(/\\/g, "/").toLowerCase();

  const isBeforeAfter = normalizedPath
    .split("/")
    .some((folder) => folder === "before-after" || folder === "before_after" || folder === "beforeafter");

  return isBeforeAfter ? "Before & After" : "Clinic Images";
}

function getDisplayName(filename: string) {
  return path
    .parse(filename)
    .name.replace(/[-_]/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

async function scanGallery(
  directory: string,
  relativeDirectory = ""
): Promise<GalleryImage[]> {
  let entries;

  try {
    entries = await readdir(directory, { withFileTypes: true });
  } catch {
    return [];
  }

  const results: GalleryImage[] = [];

  for (const entry of entries) {
    const relativePath = path.join(relativeDirectory, entry.name);
    const fullPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      const nestedImages = await scanGallery(fullPath, relativePath);
      results.push(...nestedImages);
      continue;
    }

    if (!entry.isFile()) continue;

    const extension = path.extname(entry.name).toLowerCase();

    if (!IMAGE_EXTENSIONS.has(extension)) continue;

    const publicPath = relativePath
      .split(/[\\/]/)
      .map((part) => encodeURIComponent(part))
      .join("/");

    results.push({
      id: relativePath,
      src: `/images/gallery/${publicPath}`,
      name: getDisplayName(entry.name),
      category: getCategory(relativePath),
    });
  }

  return results;
}

async function GalleryContent() {
  await connection();

  const galleryDirectory = path.join(
    process.cwd(),
    "public",
    "images",
    "gallery"
  );

  const images = await scanGallery(galleryDirectory);

  images.sort((a, b) => {
    const priority = {
      "Clinic Images": 0,
      "Before & After": 1,
    };

    const categoryDifference =
      priority[a.category as keyof typeof priority] -
      priority[b.category as keyof typeof priority];

    if (categoryDifference !== 0) return categoryDifference;

    return a.id.localeCompare(b.id, undefined, {
      numeric: true,
      sensitivity: "base",
    });
  });

  return (
    <main className="overflow-x-clip bg-white">

      {/* HERO SECTION */}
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

        {/* Hero image */}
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
        <div className="clinic-container relative grid min-h-[500px] items-center gap-10 py-14 sm:min-h-[540px] sm:py-16 md:min-h-[620px] md:grid-cols-12 md:gap-8 md:py-20 lg:min-h-[650px] lg:gap-12">

          {/* Left content */}
          <div className="relative z-10 min-w-0 max-w-2xl md:col-span-7">

            <span className="eyebrow-cyan">
              <Camera size={15} />
              FAMILY DENTAL CARE · HERBERTPUR
            </span>

            <h1 className="mt-5 text-3xl font-extrabold leading-[1.12] tracking-tight sm:text-4xl md:text-5xl lg:text-[62px]">
              A Glimpse Inside{" "}
              <span className="text-[#22e5e5]">
                Our Clinic.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300 sm:text-base sm:leading-8">
              Take a closer look at Family Dental Care. Explore photographs
              of our clinic, surroundings and the spaces where we welcome
              our patients.
            </p>

            {/* Hero buttons */}
            <div className="mt-8 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap">

              <Link
                href="https://maps.app.goo.gl/FP9XAi5HY2YAALY39"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-cyan inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm sm:px-7"
              >
                <MapPin size={17} />
                Find Our Clinic
                <ArrowUpRight size={16} />
              </Link>

              <Link
                href="/contact"
                className="btn-dark-glass inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm sm:px-7"
              >
                Contact Us
                <ArrowRight size={17} />
              </Link>

            </div>

            {/* Hero highlights */}
            <div className="mt-10 grid max-w-lg grid-cols-3 gap-2 border-t border-white/10 pt-6 sm:mt-12 sm:gap-5">

              <div className="min-w-0">
                <p className="break-words text-lg font-extrabold text-[#22e5e5] sm:text-2xl">
                  Gallery
                </p>
                <p className="mt-1 text-[11px] leading-5 text-slate-400 sm:text-sm">
                  Clinic Photos
                </p>
              </div>

              <div className="min-w-0">
                <p className="break-words text-lg font-extrabold text-[#22e5e5] sm:text-2xl">
                  Explore
                </p>
                <p className="mt-1 text-[11px] leading-5 text-slate-400 sm:text-sm">
                  Our Spaces
                </p>
              </div>

              <div className="min-w-0">
                <p className="break-words text-lg font-extrabold text-[#22e5e5] sm:text-2xl">
                  Herbertpur
                </p>
                <p className="mt-1 text-[11px] leading-5 text-slate-400 sm:text-sm">
                  Uttarakhand
                </p>
              </div>

            </div>
          </div>

          {/* Desktop information card */}
          <div className="relative z-10 hidden min-w-0 md:col-span-5 md:flex md:justify-end">

            <div className="w-full max-w-sm rounded-3xl border border-white/15 bg-[#0B2024]/75 p-6 shadow-2xl shadow-black/20 backdrop-blur-xl lg:p-7">

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#22e5e5]/30 bg-[#22e5e5]/10 text-[#22e5e5]">
                <Images size={28} />
              </div>

              <h2 className="mt-6 text-2xl font-bold text-white">
                Explore Our Clinic
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-300">
                Browse the photographs available in our gallery.
                Discover our clinic surroundings and the spaces
                where we welcome our patients.
              </p>

              <div className="mt-6 space-y-4 border-t border-white/10 pt-5">

                <div className="flex items-center gap-3">
                  <Camera
                    size={19}
                    className="shrink-0 text-[#22e5e5]"
                  />
                  <p className="text-sm font-medium text-slate-200">
                    Clinic photographs
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <Images
                    size={19}
                    className="shrink-0 text-[#22e5e5]"
                  />
                  <p className="text-sm font-medium text-slate-200">
                    Browse available images
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <MapPin
                    size={19}
                    className="shrink-0 text-[#22e5e5]"
                  />
                  <p className="text-sm font-medium text-slate-200">
                    Herbertpur, Uttarakhand
                  </p>
                </div>

              </div>

              <Link
                href="https://maps.app.goo.gl/FP9XAi5HY2YAALY39"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-[#22e5e5] px-5 py-3.5 text-sm font-bold text-[#071013] transition duration-300 hover:-translate-y-1 hover:bg-white"
              >
                Find Our Clinic
                <ArrowUpRight size={17} />
              </Link>

            </div>
          </div>

        </div>
      </section>

      {/* GALLERY SECTION */}
      <section className="border-b border-[#e3ecee] bg-[#f5f9fa] py-12 sm:py-16 md:py-20">

        <div className="clinic-container">

          <div className="mx-auto max-w-2xl text-center">

            <span className="eyebrow-teal">
              <Images size={15} className="mr-2 inline-block" />
              EXPLORE FAMILY DENTAL CARE
            </span>

            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#0c1b22] sm:text-3xl md:text-4xl">
              Inside{" "}
              <span className="text-[#0b8799]">
                Our Clinic
              </span>
            </h2>

            <p className="mt-3.5 text-sm leading-7 text-[#5b6f78] sm:text-base">
              Browse the photographs available in our gallery.
              Select any image to view it in full size.
            </p>

          </div>

          <div className="mt-8 sm:mt-10 md:mt-12">
            <GalleryGrid images={images} />
          </div>

        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="bg-white px-5 py-12 sm:py-16 md:py-20">

        <div className="clinic-container">

          <div className="relative isolate overflow-hidden rounded-2xl bg-[#071013] px-5 py-10 text-center text-white sm:rounded-3xl sm:px-10 sm:py-14 md:px-12 md:py-16">

            <div
              className="absolute inset-0 -z-10"
              style={{
                background:
                  "radial-gradient(circle at 80% 20%, rgba(16,132,148,0.32), transparent 45%), radial-gradient(circle at 10% 90%, rgba(34,229,229,0.10), transparent 40%)",
              }}
            />

            <span className="eyebrow-cyan">
              PLAN YOUR VISIT
            </span>

            <h2 className="mx-auto mt-4 max-w-2xl text-2xl font-extrabold tracking-tight sm:text-3xl md:text-4xl">
              Ready to Visit{" "}
              <span className="text-[#22e5e5]">
                Our Clinic?
              </span>
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
              Get in touch with Family Dental Care for appointment enquiries,
              treatment information or directions to our Herbertpur clinic.
            </p>

            <div className="mt-7 flex flex-col justify-center gap-3 min-[420px]:flex-row min-[420px]:flex-wrap sm:mt-8">

              <Link
                href="/contact"
                className="btn-cyan inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm"
              >
                Contact Our Clinic
                <ArrowRight size={17} />
              </Link>

              <a
                href="tel:+918057513449"
                className="btn-dark-glass inline-flex items-center justify-center px-6 py-3.5 text-sm"
              >
                Call +91 80575 13449
              </a>

            </div>
          </div>
        </div>
      </section>

    </main>
  );
}

export default function GalleryPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-[60vh] items-center justify-center bg-[#f5f9fa] px-5 py-20 text-center">

          <div className="clinic-container">

            <Camera
              className="mx-auto text-[#0b8799]"
              size={34}
            />

            <p className="mt-4 text-sm font-medium text-[#5b6f78]">
              Loading clinic gallery...
            </p>

          </div>
        </main>
      }
    >
      <GalleryContent />
    </Suspense>
  );
}
