"use client";

import { Award } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { FadeUp, SlideLeft, SlideRight } from "@/components/Motion";
import LazyVideo from "@/components/LazyVideo";

export default function About() {
  return (
    <section id="about" className="py-14 sm:py-20 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-24 items-center">
          {/* Left visual */}
          <SlideRight>
            <div className="relative">
              <div className="bg-cream rounded-2xl aspect-[4/3] overflow-hidden relative">
                <LazyVideo
                  src="/videos/deck-lakefront.mp4"
                  poster="/images/IMG_0790.jpg"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-navy/70 to-navy-light/50 flex items-center justify-center">
                  <div className="text-center px-6">
                    <p className="text-white text-2xl sm:text-3xl font-extrabold drop-shadow">Built Right.</p>
                    <p className="text-gold text-2xl sm:text-3xl font-extrabold drop-shadow mt-1">Built to Last.</p>
                  </div>
                </div>
              </div>
              {/* Floating warranty card */}
              <div className="absolute -bottom-8 -right-4 sm:right-8 bg-white rounded-xl shadow-xl p-5 border border-slate-100 max-w-[220px]">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-gold/10 rounded-lg flex items-center justify-center">
                    <Award className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <p className="font-bold text-navy text-2xl leading-none">25</p>
                    <p className="text-xs text-slate-500">Year Warranty</p>
                  </div>
                </div>
                <p className="text-xs text-slate-400">On all labor &amp; materials</p>
              </div>
              {/* Gold accent */}
              <div className="absolute top-6 -left-4 w-1 h-24 bg-gold rounded-full hidden lg:block" />
            </div>
          </SlideRight>

          {/* Right content */}
          <div>
            <FadeUp>
              <span className="text-gold font-semibold text-sm uppercase tracking-wider">About Us</span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-navy leading-tight mt-3 mb-4 sm:mb-6">
                Honest Work. <br />Expert Craftsmanship.
              </h2>
            </FadeUp>

            <FadeUp delay={1}>
              <p className="text-slate-600 leading-relaxed mb-4">
                {SITE_CONFIG.companyName} is a family-owned <strong>New Jersey residential
                construction</strong> company. Our licensed crews specialize in{" "}
                <strong>roof replacement and leak repair</strong>,{" "}
                <strong>fiber cement and vinyl siding installation</strong>,{" "}
                <strong>chimney restoration and rebuilding</strong>,{" "}
                <strong>brick and paver masonry</strong>, <strong>custom composite decks</strong>,
                foundation waterproofing, and complete home renovations — serving homeowners
                across Bergen, Essex, Morris, Monmouth, Somerset, Union, Passaic, Middlesex,
                Hunterdon, Sussex, and Warren Counties in {SITE_CONFIG.serviceAreas}.
              </p>
            </FadeUp>

            <FadeUp delay={2}>
              <p className="text-slate-600 leading-relaxed mb-4">
                Whether it&apos;s a complete <strong>GAF &amp; Owens Corning authorized roof replacement</strong>,
                a <strong>James Hardie® fiber cement siding</strong> upgrade, a{" "}
                <strong>Trex® or TimberTech® composite deck</strong> build, a{" "}
                <strong>Techo-Bloc paver patio and driveway</strong>, or restoring a
                century-old chimney with CSIA-certified technique, we complete every project
                affordably, expertly, and on schedule. Our crews are trained in both modern
                structural science and traditional craftsmanship, and we use only premium
                materials from the industry&apos;s most trusted manufacturers.
              </p>
            </FadeUp>

            <FadeUp delay={3}>
              <p className="text-slate-600 leading-relaxed mb-6 sm:mb-10">
                Every project is backed by our industry-leading <strong>25-year workmanship
                warranty</strong> on labor and materials, full <strong>NJ licensing</strong>,
                and <strong>$2M liability insurance</strong>. It&apos;s our promise that the
                work we do will stand the test of time — storm after storm, winter after
                winter, across the entire Garden State.
              </p>
            </FadeUp>

          </div>
        </div>
      </div>
    </section>
  );
}
