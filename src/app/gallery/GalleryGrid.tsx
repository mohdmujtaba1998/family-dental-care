
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  X,
  ChevronLeft,
  ChevronRight,
  ImageIcon,
} from "lucide-react";

export type GalleryImage = {
  id: string;
  src: string;
  name: string;
  category: string;
};

type GalleryGridProps = {
  images: GalleryImage[];
};

export default function GalleryGrid({ images }: GalleryGridProps) {
  const [activeCategory, setActiveCategory] = useState("All Photos");
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const categories = [
    "All Photos",
    ...Array.from(new Set(images.map((image) => image.category))),
  ];

  const filteredImages =
    activeCategory === "All Photos"
      ? images
      : images.filter((image) => image.category === activeCategory);

  const selectedPhoto =
    selectedImage !== null ? filteredImages[selectedImage] : null;

  useEffect(() => {
    if (selectedImage === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedImage(null);
      }

      if (event.key === "ArrowLeft") {
        setSelectedImage((current) =>
          current === null || filteredImages.length === 0
            ? null
            : (current - 1 + filteredImages.length) %
              filteredImages.length
        );
      }

      if (event.key === "ArrowRight") {
        setSelectedImage((current) =>
          current === null || filteredImages.length === 0
            ? null
            : (current + 1) % filteredImages.length
        );
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedImage, filteredImages.length]);

  function showPrevious() {
    setSelectedImage((current) => {
      if (current === null || filteredImages.length === 0) return null;

      return (current - 1 + filteredImages.length) % filteredImages.length;
    });
  }

  function showNext() {
    setSelectedImage((current) => {
      if (current === null || filteredImages.length === 0) return null;

      return (current + 1) % filteredImages.length;
    });
  }

  return (
    <section className="w-full">
      {/* CATEGORY FILTERS */}
      {images.length > 0 && (
        <div className="mb-9 flex flex-wrap justify-center gap-2.5">
          {categories.map((category) => {
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setActiveCategory(category);
                  setSelectedImage(null);
                }}
                aria-pressed={isActive}
                className={`rounded-full border px-5 py-2.5 text-xs font-bold transition-all duration-300 hover:-translate-y-0.5 sm:px-6 sm:py-3 sm:text-sm ${
                  isActive
                    ? "border-[#0b8799] bg-[#0b8799] text-white shadow-lg shadow-[#0b8799]/20"
                    : "border-[#dce7eb] bg-white text-[#5b6f78] hover:border-[#22b8c7] hover:bg-[#eaf8fa] hover:text-[#0b8799]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      )}

      {/* IMAGE GRID */}
      {filteredImages.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredImages.map((image, index) => (
            <button
              key={image.id}
              type="button"
              onClick={() => setSelectedImage(index)}
              aria-label={`View ${image.name}`}
              className="group relative aspect-[4/3] animate-[galleryFadeIn_0.5s_ease_both] overflow-hidden rounded-2xl border border-[#e3ecee] bg-white text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#22b8c7] hover:shadow-xl"
              style={{
                animationDelay: `${Math.min(index * 60, 600)}ms`,
              }}
            >
              <Image
                src={image.src}
                alt={image.name}
                fill
                unoptimized
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#071013]/90 via-[#071013]/10 to-transparent opacity-65 transition-opacity duration-500 group-hover:opacity-100" />

              {/* Hover overlay */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-all duration-300 group-hover:opacity-100">
                <span className="flex h-14 w-14 scale-75 items-center justify-center rounded-2xl border border-white/30 bg-[#22e5e5]/90 text-[#071013] shadow-xl backdrop-blur-md transition-transform duration-300 group-hover:scale-100">
                  <ImageIcon size={25} />
                </span>
              </div>

              {/* Image details */}
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-white">
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold">
                    {image.name}
                  </p>

                  <p className="mt-1 text-xs text-slate-300">
                    {image.category}
                  </p>
                </div>

                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-[#22e5e5] backdrop-blur-sm transition-all duration-300 group-hover:border-[#22e5e5] group-hover:bg-[#22e5e5] group-hover:text-[#071013]">
                  <ImageIcon size={18} />
                </span>
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-[#dce7eb] bg-white px-6 py-16 text-center sm:py-20">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#e6f7f9] text-[#0b8799]">
            <ImageIcon size={30} />
          </div>

          <h3 className="mt-5 text-xl font-extrabold text-[#0c1b22]">
            {images.length === 0
              ? "Clinic Photos Coming Soon"
              : "No Photos Found"}
          </h3>

          <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#5b6f78]">
            {images.length === 0
              ? "We are preparing a collection of photographs of our clinic. Please check back soon."
              : "There are no photographs available in this category yet."}
          </p>
        </div>
      )}

      {/* PHOTO COUNTER */}
      {filteredImages.length > 0 && (
        <div className="mt-8 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#e3ecee] bg-white px-4 py-2 text-xs font-semibold text-[#5b6f78]">
            <ImageIcon size={14} className="text-[#0b8799]" />
            Showing {filteredImages.length}{" "}
            {filteredImages.length === 1 ? "photo" : "photos"}
          </span>
        </div>
      )}

      {/* LIGHTBOX */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#071013]/95 p-4 backdrop-blur-md"
          onClick={() => setSelectedImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
        >
          {/* Close */}
          <button
            type="button"
            onClick={() => setSelectedImage(null)}
            aria-label="Close image viewer"
            className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white transition-all duration-300 hover:rotate-90 hover:bg-[#22e5e5] hover:text-[#071013] sm:right-7 sm:top-7"
          >
            <X size={23} />
          </button>

          {/* Navigation */}
          {filteredImages.length > 1 && (
            <>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  showPrevious();
                }}
                aria-label="Previous image"
                className="absolute left-2 z-20 flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white transition-all duration-300 hover:-translate-x-1 hover:bg-[#22e5e5] hover:text-[#071013] sm:left-6 sm:h-12 sm:w-12"
              >
                <ChevronLeft size={26} />
              </button>

              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  showNext();
                }}
                aria-label="Next image"
                className="absolute right-2 z-20 flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white transition-all duration-300 hover:translate-x-1 hover:bg-[#22e5e5] hover:text-[#071013] sm:right-6 sm:h-12 sm:w-12"
              >
                <ChevronRight size={26} />
              </button>
            </>
          )}

          {/* Full-size image */}
          <div
            className="relative flex h-[72vh] w-full max-w-5xl animate-[galleryFadeIn_0.25s_ease_both] items-center justify-center sm:h-[78vh]"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src={selectedPhoto.src}
              alt={selectedPhoto.name}
              fill
              unoptimized
              sizes="100vw"
              className="object-contain"
            />
          </div>

          {/* Image caption */}
          <div className="absolute bottom-5 left-0 right-0 px-16 text-center text-white">
            <p className="text-sm font-bold sm:text-base">
              {selectedPhoto.name}
            </p>

            <p className="mt-1 text-xs text-slate-400">
              {selectedPhoto.category} · {selectedImage! + 1} of{" "}
              {filteredImages.length}
            </p>
          </div>
        </div>
      )}

      {/* Animation */}
      <style jsx>{`
        @keyframes galleryFadeIn {
          from {
            opacity: 0;
            transform: translateY(14px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}
