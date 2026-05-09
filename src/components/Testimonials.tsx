   "use client";

import { Star, Quote } from "lucide-react";
import { TESTIMONIALS, SITE_CONFIG } from "@/lib/constants";
import { FadeUp, StaggerContainer, StaggerItem } from "@/components/Motion";

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-14 sm:py-20 lg:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeUp className="text-center max-w-2xl mx-auto mb-8 sm:mb-16">
          <span className="text-gold font-semibold text-sm uppercase tracking-wider">Testimonials</span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-navy mt-3 mb-3 sm:mb-4">
            Trusted by Homeowners
          </h2>
          <p className="text-slate-500 text-base sm:text-lg leading-relaxed">
            Real reviews from real clients. Our reputation is built on
            consistent quality and honest work.
          </p>
        </FadeUp>

        {/* Google rating banner */}
        <FadeUp delay={1} className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 mb-8 sm:mb-12">
          <div className="flex gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="w-6 h-6 fill-gold text-gold" />
            ))}
          </div>
          <span className="text-navy font-bold text-lg">{SITE_CONFIG.googleRating}</span>
          <span className="text-slate-400 text-sm">Google-rated by NJ homeowners</span>
        </FadeUp>

        {/* Cards */}
        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {TESTIMONIALS.map((t, i) => (
            <StaggerItem key={i}>
              <div className="bg-white rounded-xl sm:rounded-2xl p-5 sm:p-8 border border-cream-dark lift relative h-full flex flex-col">
                <Quote className="absolute top-6 right-6 w-10 h-10 text-cream-dark" />

                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-[18px] h-[18px] fill-gold text-gold" />
                  ))}
                </div>

                <p className="text-xs text-gold font-semibold uppercase tracking-wider mb-3">
                  {t.project}
                </p>

                <p className="text-slate-600 leading-relaxed mb-6 relative z-10 flex-1">
                  &ldquo;{t.text}&rdquo;
                </p>

                <div className="flex items-center gap-4 pt-5 border-t border-slate-100">
                  <div className="w-11 h-11 rounded-full bg-navy flex items-center justify-center shrink-0">
                    <span className="text-white font-bold text-sm">
                      {t.name.split(" ").map((n) => n[0]).join("")}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-navy text-[15px]">{t.name}</p>
                    <p className="text-sm text-slate-400">{t.role} &bull; Google Review</p>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
