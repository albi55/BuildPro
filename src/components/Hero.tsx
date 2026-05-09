"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Phone, ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import QuickEstimateForm from "@/components/QuickEstimateForm";

// Cross-service showcase images for the rotating hero background.
const HERO_BG_IMAGES = [
  { src: "/images/IMG_5351.jpg", alt: "Completed charcoal shingle roof" },
  { src: "/images/IMG_0790.jpg", alt: "Large deck with gazebo" },
  { src: "/images/5bab4932-84ea-4eec-bc1e-25873642bea7.jpg", alt: "New home siding installation" },
  { src: "/images/IMG_1003.JPG", alt: "Stone front entry steps" },
  { src: "/images/IMG_1433.jpg", alt: "Composite deck project" },
  { src: "/images/IMG_3319.jpg", alt: "New roof shingles being laid" },
];

function useRotatingIndex(length: number, interval: number) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (length < 2) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % length), interval);
    return () => clearInterval(id);
  }, [length, interval]);
  return index;
}

export default function Hero() {
  const bgIndex = useRotatingIndex(HERO_BG_IMAGES.length, 5000);

  return (
    <section className="relative bg-navy overflow-hidden">
      {/* Rotating background images */}
      <div className="absolute inset-0" aria-hidden="true">
        {HERO_BG_IMAGES.map((img, i) => (
          <div
            key={img.src}
            className="absolute inset-0 transition-opacity duration-[1200ms] ease-in-out"
            style={{ opacity: i === bgIndex ? 1 : 0 }}
          >
            <Image
              src={img.src}
              alt=""
              fill
              sizes="100vw"
              priority={i === 0}
              className="object-cover"
            />
          </div>
        ))}
      </div>

      {/* Dark overlay for legibility */}
      <div className="absolute inset-0 bg-navy/80" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/75 to-navy/60" />

      {/* Subtle diagonal pattern */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(255,255,255,.15) 35px, rgba(255,255,255,.15) 36px)`,
        }}
      />

      {/* Gradient glow */}
      <div className="absolute -top-32 -right-32 w-[500px] h-[500px] bg-blue/10 rounded-full blur-[140px]" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-gold/5 rounded-full blur-[100px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-28">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left content — 7 cols */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 0.61, 0.36, 1] }}
            >
              <h1 className="text-[clamp(1.75rem,5vw,3.75rem)] font-extrabold text-white leading-[1.1] tracking-tight mb-4 sm:mb-6">
                Professional
                <br />
                Residential
                <br />
                <span className="text-gold">Construction</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed mb-6 sm:mb-10">
                From roof to foundation — expert craftsmanship in roofing, masonry,
                siding, and complete home renovations across{" "}
                {SITE_CONFIG.serviceAreas}. Built right. Built to last. Backed by our
                industry-leading 25-year warranty.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-8 sm:mb-12">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-2 bg-gold hover:bg-gold-dark text-navy px-6 py-3 sm:px-8 sm:py-4 rounded-lg text-sm sm:text-base font-bold transition-all hover:shadow-xl hover:shadow-gold/20"
                >
                  Get Your Free Estimate
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <a
                  href={`tel:${SITE_CONFIG.phoneRaw}`}
                  className="inline-flex items-center justify-center gap-2 sm:gap-3 border border-white/20 hover:border-white/40 text-white px-6 py-3 sm:px-8 sm:py-4 rounded-lg text-sm sm:text-base font-semibold transition-all hover:bg-white/[0.05]"
                >
                  <Phone className="w-5 h-5 text-gold" />
                  {SITE_CONFIG.phone}
                </a>
              </div>

            </motion.div>
          </div>

          {/* Right — 5 cols — Estimate form */}
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 0.61, 0.36, 1] }}
          >
            <QuickEstimateForm serviceTitle="Home" />
          </motion.div>
        </div>
      </div>

      {/* Bottom gold accent line */}
      <div className="h-1 bg-gradient-to-r from-gold/0 via-gold to-gold/0" />
    </section>
  );
}
