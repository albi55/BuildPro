"use client";

import Link from "next/link";
import { Phone, ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { FadeUp } from "@/components/Motion";

export default function CTA() {
  return (
    <section className="relative py-14 sm:py-20 lg:py-32 bg-navy overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(255,255,255,.15) 35px, rgba(255,255,255,.15) 36px)`,
        }}
      />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[140px]" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <FadeUp>
          <span className="text-gold font-semibold text-sm uppercase tracking-wider">Get Started</span>
          <h2 className="text-2xl sm:text-3xl lg:text-5xl font-extrabold text-white leading-tight mt-3 mb-4 sm:mb-6">
            Ready to Start
            <br />
            Your Next Project?
          </h2>
        </FadeUp>

        <FadeUp delay={1}>
          <p className="text-base sm:text-lg text-slate-300 mb-4 sm:mb-6 max-w-2xl mx-auto leading-relaxed">
            Get a free, no-obligation estimate today. Family-owned, fully licensed and
            insured — honest pricing and expert craftsmanship on every project.
          </p>
          <p className="text-sm sm:text-base text-slate-400 mb-6 sm:mb-10 max-w-xl mx-auto">
            Every project is backed by our industry-leading 25-year warranty on all
            labor and materials. Financing available for qualified homeowners.
          </p>
        </FadeUp>

        <FadeUp delay={2}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 bg-gold hover:bg-gold-dark text-navy px-6 py-3 sm:px-10 sm:py-4 rounded-lg text-base sm:text-lg font-bold transition-all hover:shadow-xl hover:shadow-gold/20"
            >
              Get a Free Quote
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href={`tel:${SITE_CONFIG.phoneRaw}`}
              className="inline-flex items-center gap-2 sm:gap-3 border border-white/20 hover:border-white/40 text-white px-6 py-3 sm:px-10 sm:py-4 rounded-lg text-base sm:text-lg font-semibold transition-all hover:bg-white/[0.05]"
            >
              <Phone className="w-5 h-5 text-gold" />
              {SITE_CONFIG.phone}
            </a>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
