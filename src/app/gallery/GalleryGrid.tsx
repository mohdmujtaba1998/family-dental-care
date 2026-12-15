
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  X,
  ChevronLeft,
  ChevronRight,
  ImageIcon,
  Images,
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

const CATEGORIES = [
  "All Images",
  "Clinic Images",
  "Before & After",
] as const;

type Category = (typeof CATEGORIES)[number];

export default function GalleryGrid({ images }: GalleryGridProps) {
  const [activeCategory, setActiveCategory] =
    useState<Category>("All Images");

  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [loadedImages, setLoadedImages] = useState<string[]>([]);
  const [failedImages, setFailedImages] = useState<string[]>([]);

  // Always show Clinic Images first and Before & After second.
  const sortedImages = useMemo(() => {
    return [...images].sort((a, b) => {
      const priority = {
        "Clinic Images": 0,
        "Before & After": 1,
      };

      const aPriority =
        priority[a.category as keyof typeof priority] ?? 2;

      const bPriority =
        priority[b.category as keyof typeof priority] ?? 2;

      if (aPriority !== bPriority) {
        return aPriority - bPriority;
      }

      return a.id.localeCompare(b.id, undefined, {
        numeric: true,
        sensitivity: "base",
      });
    });
  }, [images]);

  // Apply selected filter.
  const filteredImages = useMemo(() => {
    if (activeCategory === "All Images") {
      return sortedImages;
    }

    return sortedImages.filter(
      (image) => image.category === activeCategory
    );
  }, [sortedImages, activeCategory]);

  const selectedPhoto =
    selectedImage !== null ? filteredImages[selectedImage] : null;

  const closeViewer = useCallback(() => {
    setSelectedImage(null);
  }, []);

  const showPrevious = useCallback(() => {
    setSelectedImage((current) => {
      if (current === null || filteredImages.length === 0) {
        return null;
      }

      return (
        (current - 1 + filteredImages.length) %
        filteredImages.length
      );
    });
  }, [filteredImages.length]);

  const showNext = useCallback(() => {
    setSelectedImage((current) => {
      if (current === null || filteredImages.length === 0) {
        return null;
      }

      return (current + 1) % filteredImages.length;
    });
  }, [filteredImages.length]);

  // Keyboard navigation and background scroll lock.
  useEffect(() => {
    if (selectedImage === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeViewer();
      }

      if (event.key === "ArrowLeft") {
        showPrevious();
      }

      if (event.key === "ArrowRight") {
        showNext();
      }
    };

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedImage, closeViewer, showPrevious, showNext]);

  function changeCategory(category: Category) {
    setActiveCategory(category);
    setSelectedImage(null);
  }

  function markImageLoaded(src: string) {
    setLoadedImages((current) =>
      current.includes(src) ? current : [...current, src]
    );
  }

  function markImageFailed(src: string) {
    setFailedImages((current) =>
      current.includes(src) ? current : [...current, src]
    );
  }

  return (
    <section className="w-full min-w-0">

      {/* CATEGORY FILTERS */}
      {images.length > 0 && (
        <div className="mb-8 sm:mb-10">

          <div className="flex w-full gap-2 overflow-x-auto overscroll-x-contain px-1 pb-3 sm:flex-wrap sm:justify-center sm:overflow-visible sm:pb-0">

            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => changeCategory(category)}
                  aria-pressed={isActive}
                  className={`shrink-0 rounded-full border px-4 py-2.5 text-xs font-bold transition-all duration-300 sm:px-6 sm:py-3 sm:text-sm ${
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

          <p className="mt-1 text-center text-[11px] text-[#8a9da3] sm:hidden">
            Swipe to explore categories
          </p>

        </div>
      )}

      {/* IMAGE GRID */}
      {filteredImages.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">

          {filteredImages.map((image, index) => {
            const isLoaded = loadedImages.includes(image.src);
            const hasFailed = failedImages.includes(image.src);

            return (
              <button
                key={image.id}
                type="button"
                onClick={() => setSelectedImage(index)}
                aria-label={`View ${image.name}`}
                className="group relative aspect-[4/3] min-w-0 animate-[galleryFadeIn_0.5s_ease_both] overflow-hidden rounded-2xl border border-[#e3ecee] bg-[#eaf3f5] text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#22b8c7] hover:shadow-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#22b8c7]/30"
                style={{
                  animationDelay: `${Math.min(index * 45, 450)}ms`,
                }}
              >

                {/* Loading background */}
                {!isLoaded && !hasFailed && (
                  <div className="absolute inset-0 flex animate-pulse items-center justify-center bg-gradient-to-br from-[#e8f3f5] to-[#d8e9ec]">
                    <ImageIcon
                      size={32}
                      className="text-[#8bb8bf]"
                    />
                  </div>
                )}

                {/* Broken image fallback */}
                {hasFailed ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#eaf3f5] text-[#6d9299]">
                    <ImageIcon size={34} />
                    <span className="px-4 text-center text-xs font-semibold">
                      Image unavailable
                    </span>
                  </div>
                ) : (
                  <Image
                    src={image.src}
                    alt={image.name}
                    fill
                    unoptimized
                    sizes="(max-width: 419px) 100vw, (max-width: 639px) 50vw, (max-width: 1023px) 50vw, (max-width: 1279px) 33vw, 25vw"
                    onLoad={() => markImageLoaded(image.src)}
                    onError={() => markImageFailed(image.src)}
                    className={`object-cover transition-all duration-700 ease-out group-hover:scale-110 ${
                      isLoaded ? "opacity-100" : "opacity-0"
                    }`}
                  />
                )}

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#071013]/90 via-[#071013]/10 to-transparent opacity-75 transition-opacity duration-500 group-hover:opacity-100" />

                {/* Hover icon */}
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-all duration-300 group-hover:opacity-100">
                  <span className="flex h-12 w-12 scale-75 items-center justify-center rounded-2xl border border-white/30 bg-[#22e5e5]/90 text-[#071013] shadow-xl backdrop-blur-md transition-transform duration-300 group-hover:scale-100 sm:h-14 sm:w-14">
                    <ImageIcon size={25} />
                  </span>
                </div>

                {/* Image details */}
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 text-white sm:gap-3 sm:p-4">

                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold sm:text-sm">
                      {image.name}
                    </p>

                    <p className="mt-1 truncate text-[10px] text-slate-300 sm:text-xs">
                      {image.category}
                    </p>
                  </div>

                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-[#22e5e5] backdrop-blur-sm transition-all duration-300 group-hover:border-[#22e5e5] group-hover:bg-[#22e5e5] group-hover:text-[#071013] sm:h-9 sm:w-9">
                    <ImageIcon size={17} />
                  </span>

                </div>

              </button>
            );
          })}

        </div>
      ) : (
        /* EMPTY STATE */
        <div className="rounded-3xl border border-dashed border-[#dce7eb] bg-white px-5 py-14 text-center sm:px-8 sm:py-20">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#e6f7f9] text-[#0b8799]">
            <ImageIcon size={30} />
          </div>

          <h3 className="mt-5 text-lg font-extrabold text-[#0c1b22] sm:text-xl">
            {images.length === 0
              ? "Clinic Photos Coming Soon"
              : "No Photos Found"}
          </h3>

          <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#5b6f78]">
            {images.length === 0
              ? "We are preparing a collection of photographs of our clinic. Please check back soon."
              : "There are no photographs available in this category yet. Select All Images to view the complete gallery."}
          </p>

        </div>
      )}

      {/* PHOTO COUNTER */}
      {filteredImages.length > 0 && (
        <div className="mt-7 text-center sm:mt-9">

          <span className="inline-flex items-center gap-2 rounded-full border border-[#e3ecee] bg-white px-4 py-2 text-xs font-semibold text-[#5b6f78]">
            <Images size={14} className="text-[#0b8799]" />

            Showing {filteredImages.length}{" "}
            {filteredImages.length === 1 ? "photo" : "photos"}
          </span>

        </div>
      )}

      {/* LIGHTBOX */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#071013]/95 p-3 backdrop-blur-md sm:p-6"
          onClick={closeViewer}
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
        >

          {/* Close button */}
          <button
            type="button"
            onClick={closeViewer}
            aria-label="Close image viewer"
            className="absolute right-3 top-3 z-30 flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white transition-all duration-300 hover:rotate-90 hover:bg-[#22e5e5] hover:text-[#071013] sm:right-7 sm:top-7 sm:h-12 sm:w-12"
          >
            <X size={23} />
          </button>

          {/* Navigation buttons */}
          {filteredImages.length > 1 && (
            <>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  showPrevious();
                }}
                aria-label="Previous image"
                className="absolute left-2 z-30 flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white transition-all duration-300 hover:bg-[#22e5e5] hover:text-[#071013] sm:left-6 sm:h-12 sm:w-12"
              >
                <ChevronLeft size={25} />
              </button>

              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  showNext();
                }}
                aria-label="Next image"
                className="absolute right-2 z-30 flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white transition-all duration-300 hover:bg-[#22e5e5] hover:text-[#071013] sm:right-6 sm:h-12 sm:w-12"
              >
                <ChevronRight size={25} />
              </button>
            </>
          )}

          {/* Full-size image */}
          <div
            className="relative flex h-[65vh] w-full max-w-5xl animate-[galleryFadeIn_0.25s_ease_both] items-center justify-center sm:h-[75vh] md:h-[80vh]"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src={selectedPhoto.src}
              alt={selectedPhoto.name}
              fill
              unoptimized
              sizes="100vw"
              priority
              className="object-contain"
            />
          </div>

          {/* Image caption */}
          <div className="pointer-events-none absolute bottom-4 left-0 right-0 px-14 text-center text-white sm:bottom-6">

            <p className="truncate text-sm font-bold sm:text-base">
              {selectedPhoto.name}
            </p>

            <p className="mt-1 text-[11px] text-slate-400 sm:text-xs">
              {selectedPhoto.category} · {selectedImage! + 1} of{" "}
              {filteredImages.length}
            </p>

            {filteredImages.length > 1 && (
              <p className="mt-1 hidden text-[10px] text-slate-500 sm:block">
                Use ← → arrow keys to navigate · Esc to close
              </p>
            )}

          </div>

        </div>
      )}

      {/* ANIMATIONS */}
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

        @media (prefers-reduced-motion: reduce) {
          :global(*) {
            scroll-behavior: auto !important;
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

    </section>
  );
}
