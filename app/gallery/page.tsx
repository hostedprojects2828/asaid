"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { galleryImages } from "@/data/projects";
import AnimatedSection from "@/components/AnimatedSection";

const categories = ["All", "Residential", "Cultural", "Hospitality", "Commercial", "Heritage"];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    activeCategory === "All"
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeCategory);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const prev = useCallback(() => {
    setLightboxIndex((i) => (i === null ? null : (i - 1 + filtered.length) % filtered.length));
  }, [filtered.length]);

  const next = useCallback(() => {
    setLightboxIndex((i) => (i === null ? null : (i + 1) % filtered.length));
  }, [filtered.length]);

  // Keyboard navigation
  useEffect(() => {
    if (lightboxIndex === null) return;
    const handle = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handle);
    return () => window.removeEventListener("keydown", handle);
  }, [lightboxIndex, prev, next]);

  // Prevent body scroll when lightbox open
  useEffect(() => {
    document.body.style.overflow = lightboxIndex !== null ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [lightboxIndex]);

  return (
    <div className="pt-22 md:pt-28">
      {/* Header */}
      <section className="section-padding py-20 border-b border-sand">
        <AnimatedSection>
          <p className="heading-sm text-clay mb-4">Visual Archive</p>
          <h1 className="heading-lg text-charcoal">Gallery</h1>
          <p className="body-lg mt-4 max-w-xl">
            Photography from across our projects — capturing light, space, and the materials that give each building its character.
          </p>
        </AnimatedSection>
      </section>

      {/* Filter */}
      <section className="section-padding py-8 border-b border-sand sticky top-[4.5rem] md:top-22 bg-cream/95 backdrop-blur-sm z-40">
        <div className="flex gap-6 overflow-x-auto pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-xs tracking-widest uppercase whitespace-nowrap transition-colors duration-200 pb-1 border-b ${
                activeCategory === cat
                  ? "text-charcoal border-clay"
                  : "text-warmgray border-transparent hover:text-charcoal"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Masonry-style grid */}
      <section className="section-padding py-12 md:py-20">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {filtered.map((img, i) => (
            <AnimatedSection key={img.id} delay={(i % 6) * 0.06} className="break-inside-avoid">
              <button
                onClick={() => openLightbox(i)}
                className="group block w-full overflow-hidden relative"
                aria-label={`Open ${img.alt}`}
              >
                <div className="relative w-full overflow-hidden">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={800}
                    height={600}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/30 transition-all duration-500 flex items-end p-4">
                    <span className="text-cream text-xs tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0">
                      {img.alt}
                    </span>
                  </div>
                </div>
              </button>
            </AnimatedSection>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-warmgray text-sm">No images in this category.</p>
        )}
      </section>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-charcoal/95 flex items-center justify-center"
          onClick={closeLightbox}
        >
          {/* Close button */}
          <button
            onClick={closeLightbox}
            aria-label="Close"
            className="absolute top-6 right-6 text-cream/70 hover:text-cream transition-colors duration-200 z-10"
          >
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path d="M6 6l12 12M6 18L18 6" strokeLinecap="round" />
            </svg>
          </button>

          {/* Prev */}
          <button
            onClick={(e) => { e.stopPropagation(); prev(); }}
            aria-label="Previous"
            className="absolute left-4 md:left-8 text-cream/70 hover:text-cream transition-colors duration-200 z-10"
          >
            <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          {/* Image */}
          <div
            className="relative w-full max-w-5xl max-h-[85vh] mx-16"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={filtered[lightboxIndex].src.replace("w=800", "w=1400")}
              alt={filtered[lightboxIndex].alt}
              width={1400}
              height={900}
              className="object-contain w-full h-auto max-h-[80vh]"
              priority
            />
            <p className="mt-4 text-center text-cream/50 text-xs tracking-wider">
              {filtered[lightboxIndex].alt} &nbsp;·&nbsp; {lightboxIndex + 1} / {filtered.length}
            </p>
          </div>

          {/* Next */}
          <button
            onClick={(e) => { e.stopPropagation(); next(); }}
            aria-label="Next"
            className="absolute right-4 md:right-8 text-cream/70 hover:text-cream transition-colors duration-200 z-10"
          >
            <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
