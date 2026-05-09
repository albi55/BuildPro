import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { SERVICES, SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: `Our Services | ${SITE_CONFIG.companyName}`,
  description: `${SITE_CONFIG.companyName} offers comprehensive residential construction services including roofing, siding, masonry, chimney repair, home renovations, deck building, and custom patios in ${SITE_CONFIG.serviceAreas}. Every project backed by our 25-year workmanship warranty.`,
  alternates: { canonical: "/services" },
};

const ITEMS_PER_PAGE = 6;

type Props = {
  searchParams: Promise<{ page?: string }>;
};

export default async function ServicesPage({ searchParams }: Props) {
  const { page: pageParam } = await searchParams;
  const totalPages = Math.ceil(SERVICES.length / ITEMS_PER_PAGE);
  const currentPage = Math.min(Math.max(1, parseInt(pageParam ?? "1", 10) || 1), totalPages);
  const start = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedServices = SERVICES.slice(start, start + ITEMS_PER_PAGE);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `https://${SITE_CONFIG.domain}` },
      { "@type": "ListItem", position: 2, name: "Services", item: `https://${SITE_CONFIG.domain}/services` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {/* Hero */}
      <section className="bg-navy pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-40 lg:pb-28 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[140px]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-gold font-semibold text-sm uppercase tracking-wider">What We Do</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mt-4 mb-6">
            Our Services
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Full-service residential construction solutions across {SITE_CONFIG.serviceAreas}.
            Licensed, insured, and every project backed by our industry-leading 25-year
            workmanship warranty.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-14 sm:py-20 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {paginatedServices.map((service) => {
              const thumbnail = service.media.find((m) => m.type === "image");
              return (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="group block bg-off-white hover:bg-white rounded-xl overflow-hidden lift border border-slate-100 hover:border-gold/20"
                >
                  <div className="p-4 sm:p-5">
                    {thumbnail && (
                      <div className="relative w-full h-40 sm:h-48 rounded-lg overflow-hidden mb-4 bg-slate-100">
                        <Image
                          src={thumbnail.src}
                          alt={thumbnail.label}
                          fill
                          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    )}
                    <h2 className="text-lg sm:text-xl font-bold text-navy mb-2 group-hover:text-blue transition-colors">
                      {service.title}
                    </h2>
                    <p className="text-slate-500 text-sm leading-relaxed mb-4 line-clamp-3">{service.description}</p>
                    <ul className="space-y-1.5 mb-4">
                      {service.features.slice(0, 4).map((f) => (
                        <li key={f} className="flex items-center gap-2 text-xs sm:text-sm text-slate-500">
                          <span className="w-1.5 h-1.5 bg-gold/60 rounded-full shrink-0" />
                          {f}
                        </li>
                      ))}
                      {service.features.length > 4 && (
                        <li className="text-xs sm:text-sm text-gold font-medium">+{service.features.length - 4} more services</li>
                      )}
                    </ul>
                    <span className="inline-flex items-center gap-1.5 text-navy font-semibold text-sm group-hover:gap-3 transition-all">
                      Learn More <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-14">
              {/* Previous */}
              {currentPage > 1 ? (
                <Link
                  href={`/services?page=${currentPage - 1}`}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-200 text-sm font-medium text-navy hover:border-navy transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Previous
                </Link>
              ) : (
                <span className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-100 text-sm font-medium text-slate-300 cursor-not-allowed">
                  <ChevronLeft className="w-4 h-4" />
                  Previous
                </span>
              )}

              {/* Page numbers */}
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <Link
                  key={p}
                  href={`/services?page=${p}`}
                  className={`w-10 h-10 flex items-center justify-center rounded-lg text-sm font-semibold transition-colors ${
                    p === currentPage
                      ? "bg-navy text-white"
                      : "border border-slate-200 text-navy hover:border-navy"
                  }`}
                >
                  {p}
                </Link>
              ))}

              {/* Next */}
              {currentPage < totalPages ? (
                <Link
                  href={`/services?page=${currentPage + 1}`}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-200 text-sm font-medium text-navy hover:border-navy transition-colors"
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </Link>
              ) : (
                <span className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-100 text-sm font-medium text-slate-300 cursor-not-allowed">
                  Next
                  <ChevronRight className="w-4 h-4" />
                </span>
              )}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 sm:py-20 lg:py-24 bg-navy text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gold/5 rounded-full blur-[120px]" />
        <div className="relative max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-extrabold text-white mb-6">Need a Custom Solution?</h2>
          <p className="text-slate-300 mb-8">
            Contact us to discuss your project requirements and get a free estimate.
          </p>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 bg-gold hover:bg-gold-dark text-navy px-8 py-3 sm:px-10 sm:py-4 rounded-lg text-base sm:text-lg font-bold transition-all"
          >
            Get Free Estimate
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </>
  );
}
