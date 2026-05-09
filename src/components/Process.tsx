"use client";

import { ClipboardList, Ruler, HardHat, ThumbsUp } from "lucide-react";
import { FadeUp, StaggerContainer, StaggerItem } from "@/components/Motion";

const steps = [
  {
    icon: ClipboardList,
    step: "01",
    title: "Free Consultation",
    description: "We visit your property, assess the scope of work, take precise measurements, and listen to your vision. You'll receive a detailed written estimate with line-item pricing within 48 hours — no obligation, no pressure, no hidden fees.",
  },
  {
    icon: Ruler,
    step: "02",
    title: "Detailed Planning",
    description: "Your dedicated project manager creates a comprehensive plan covering permits, material selection, crew scheduling, and a clear timeline. For renovations, we provide 3D renderings so you can visualize the finished result before we break ground.",
  },
  {
    icon: HardHat,
    step: "03",
    title: "Expert Execution",
    description: "Our licensed crews get to work using premium materials from trusted manufacturers. Daily progress updates, clean jobsites, and respect for your property are guaranteed. We never leave a project open or unfinished overnight.",
  },
  {
    icon: ThumbsUp,
    step: "04",
    title: "Final Walkthrough",
    description: "We conduct a thorough final inspection together, address any details, and hand over your 25-year warranty documentation. Our job isn't done until you're 100% satisfied — and we follow up at 30, 90, and 365 days post-completion.",
  },
];

export default function Process() {
  return (
    <section className="py-14 sm:py-20 lg:py-32 bg-navy relative overflow-hidden">
      {/* Subtle pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(255,255,255,.15) 35px, rgba(255,255,255,.15) 36px)`,
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeUp className="text-center max-w-2xl mx-auto mb-8 sm:mb-16">
          <span className="text-gold font-semibold text-sm uppercase tracking-wider">Our Process</span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mt-3 mb-3 sm:mb-4">
            How We Work
          </h2>
          <p className="text-slate-300 text-lg leading-relaxed">
            A straightforward process designed to make your construction project
            stress-free from start to finish.
          </p>
        </FadeUp>

        <StaggerContainer className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {steps.map((s, i) => (
            <StaggerItem key={s.step}>
              <div className="relative bg-white/[0.04] border border-white/[0.08] rounded-xl sm:rounded-2xl p-4 sm:p-7 h-full group hover:bg-white/[0.08] transition-colors duration-500">
                {/* Step number */}
                <span className="absolute top-5 right-5 text-[56px] font-extrabold text-white/[0.04] leading-none group-hover:text-gold/[0.1] transition-colors">
                  {s.step}
                </span>

                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-xl bg-gold/10 group-hover:bg-gold/20 flex items-center justify-center mb-5 transition-colors">
                    <s.icon className="w-6 h-6 text-gold" />
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2">
                    {s.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {s.description}
                  </p>
                </div>

                {/* Connector line */}
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-px bg-white/10 z-20" />
                )}
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
