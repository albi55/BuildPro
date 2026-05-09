"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/lib/constants";
import { FadeUp, StaggerContainer, StaggerItem } from "@/components/Motion";

export default function Services() {
  return (
    <section id="services" className="py-14 sm:py-20 lg:py-28 bg-off-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <FadeUp className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <span className="text-gold font-semibold text-sm uppercase tracking-wider">Our Services</span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-navy mt-3 mb-3 sm:mb-4">
            What We Do Best
          </h2>
          <p className="text-slate-500 text-base sm:text-lg leading-relaxed">
            Full-service residential construction backed by our{" "}
            <strong className="text-navy">25-year warranty</strong> on all labor and materials.
          </p>
        </FadeUp>

        {/* Cards */}
        <StaggerContainer className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {SERVICES.map((service) => {
            const thumbnail = service.media.find((m) => m.type === "image");
            return (
              <StaggerItem key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group relative flex flex-col items-center text-center bg-white rounded-xl p-4 sm:p-5 border border-slate-100 h-full transition-all duration-300 hover:shadow-lg hover:border-gold/30 hover:-translate-y-1"
                >
                  {thumbnail && (
                    <div className="relative w-full h-32 sm:h-40 rounded-lg overflow-hidden mb-4 bg-slate-100">
                      <Image
                        src={thumbnail.src}
                        alt={thumbnail.label}
                        fill
                        sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 22vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  )}
                  <h3 className="text-sm sm:text-base font-bold text-navy mb-2 group-hover:text-gold transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed line-clamp-3 mb-3">
                    {service.description.split(".")[0]}.
                  </p>
                  <span className="mt-auto inline-flex items-center gap-1 text-navy font-semibold text-xs sm:text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Learn More
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        <FadeUp delay={4} className="text-center mt-8 sm:mt-12">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 bg-navy hover:bg-navy-light text-white px-6 py-3 sm:px-8 sm:py-4 rounded-lg font-semibold text-sm sm:text-base transition-all hover:shadow-xl"
          >
            View All Services
            <ArrowRight className="w-5 h-5" />
          </Link>
        </FadeUp>
      </div>
    </section>
  );
}
