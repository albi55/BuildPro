"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { PORTFOLIO_CATEGORIES } from "@/lib/constants";
import { FadeUp } from "@/components/Motion";
import LazyVideo from "@/components/LazyVideo";

type MediaEntry =
  | { type: "image"; src: string }
  | { type: "video"; src: string; poster: string };

const PORTFOLIO_MEDIA: Record<string, MediaEntry> = {
  "Roofing":        { type: "video", src: "/videos/roofing-shingles.mp4",  poster: "/images/IMG_1304.jpg" },
  "Siding":         { type: "video", src: "/videos/siding-chimney.mp4",    poster: "/images/5bab4932-84ea-4eec-bc1e-25873642bea7.jpg" },
  "Masonry":        { type: "video", src: "/videos/masonry-steps.mp4",     poster: "/images/IMG_1003.JPG" },
  "Bathrooms":      { type: "video", src: "/videos/renovation-bathroom.mp4", poster: "/images/IMG_2423.jpg" },
  "Chimneys":       { type: "image", src: "/images/chimney-fireplace.jpg" },
  "Foundations":    { type: "video", src: "/videos/masonry-concrete.mp4",  poster: "/images/54856876-27df-4b7c-b67d-7b4e8d6c8af1.JPG" },
  "Renovations":    { type: "video", src: "/videos/renovation-stairs.mp4", poster: "/images/IMG_2423.jpg" },
  "Commercial":     { type: "video", src: "/videos/roofing-install.mp4",   poster: "/images/IMG_1304.jpg" },
  "Decks & Patios": { type: "video", src: "/videos/deck-lakefront.mp4",    poster: "/images/IMG_0790.jpg" },
  "Additions":      { type: "video", src: "/videos/deck-composite.mp4",    poster: "/images/IMG_1433.jpg" },
};

function MediaItem({ category, className, sizes }: { category: string; className?: string; sizes?: string }) {
  const media = PORTFOLIO_MEDIA[category];
  if (!media) return null;

  if (media.type === "video") {
    return <LazyVideo src={media.src} poster={media.poster} className={className} />;
  }
  return (
    <Image
      src={media.src}
      alt={category}
      fill
      sizes={sizes ?? "(max-width: 1024px) 100vw, 50vw"}
      className={className}
    />
  );
}

export default function Portfolio() {
  const categories = PORTFOLIO_CATEGORIES.filter((c) => PORTFOLIO_MEDIA[c]);
  const [active, setActive] = useState(0);

  const next = () => setActive((p) => (p + 1) % categories.length);
  const prev = () => setActive((p) => (p - 1 + categories.length) % categories.length);

  return (
    <section id="portfolio" className="py-14 sm:py-20 lg:py-32 bg-navy relative overflow-hidden">
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-gold/5 rounded-full blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header row */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8 sm:mb-12">
          <FadeUp>
            <span className="text-gold font-semibold text-sm uppercase tracking-wider">Portfolio</span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mt-2">
              Our Work Speaks<br className="hidden sm:block" /> for Itself
            </h2>
          </FadeUp>

          <div className="flex items-center gap-3">
            <button
              onClick={prev}
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-white/20 hover:border-gold hover:bg-gold/10 flex items-center justify-center text-white transition-all"
              aria-label="Previous"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={next}
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-white/20 hover:border-gold hover:bg-gold/10 flex items-center justify-center text-white transition-all"
              aria-label="Next"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Featured project */}
        <div className="grid lg:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
          <div className="relative aspect-[16/10] rounded-xl sm:rounded-2xl overflow-hidden group cursor-pointer">
            <MediaItem
              category={categories[active]}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/30 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-8">
              <span className="inline-block bg-gold text-navy text-[10px] sm:text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded mb-2">
                Featured
              </span>
              <h3 className="text-xl sm:text-3xl font-extrabold text-white mb-1 sm:mb-2">
                {categories[active]}
              </h3>
              <p className="text-slate-300 text-sm hidden sm:block max-w-md">
                Premium craftsmanship delivered on time and within budget, backed by our 25-year warranty.
              </p>
            </div>
          </div>

          {/* Side stack — 2 smaller items */}
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-4 sm:gap-6">
            {[1, 2].map((offset) => {
              const idx = (active + offset) % PORTFOLIO_CATEGORIES.length;
              return (
                <div
                  key={idx}
                  onClick={() => setActive(idx)}
                  className="relative aspect-[16/10] lg:aspect-[16/7] rounded-xl sm:rounded-2xl overflow-hidden group cursor-pointer"
                >
                  <MediaItem
                    category={categories[idx]}
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-navy/50 group-hover:bg-navy/30 transition-colors" />
                  <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-5">
                    <h3 className="text-sm sm:text-lg font-bold text-white">
                      {categories[idx]}
                    </h3>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <FadeUp className="text-center mt-8 sm:mt-12">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 bg-gold hover:bg-gold-dark text-navy px-6 py-3 sm:px-8 sm:py-4 rounded-lg font-bold text-sm sm:text-base transition-all hover:shadow-lg hover:shadow-gold/20"
          >
            View Full Portfolio
            <ArrowRight className="w-5 h-5" />
          </Link>
        </FadeUp>
      </div>
    </section>
  );
}
