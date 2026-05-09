import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone, CheckCircle } from "lucide-react";
import { PORTFOLIO_CATEGORIES, SITE_CONFIG } from "@/lib/constants";
import PortfolioGallery from "./PortfolioGallery";

export const metadata: Metadata = {
  title: `Portfolio | ${SITE_CONFIG.companyName}`,
  description: `Browse recent projects by ${SITE_CONFIG.companyName}. View roofing, masonry, siding, renovation, deck, and residential construction work across ${SITE_CONFIG.serviceAreas}.`,
  alternates: { canonical: "/portfolio" },
};

const projectCounts: Record<string, string> = {
  "Roofing": "400+",
  "Siding": "180+",
  "Masonry": "150+",
  "Kitchen": "120+",
  "Bathrooms": "95+",
  "Chimneys": "110+",
  "Foundations": "60+",
  "Renovations": "85+",
  "Commercial": "40+",
  "Decks & Patios": "75+",
  "Additions": "35+",
  "Historic Restoration": "25+",
};

export default function PortfolioPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `https://${SITE_CONFIG.domain}` },
      { "@type": "ListItem", position: 2, name: "Portfolio", item: `https://${SITE_CONFIG.domain}/portfolio` },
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
          <span className="text-gold font-semibold text-sm uppercase tracking-wider">Portfolio</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mt-4 mb-6">
            Our Recent Work
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed mb-6">
            Quality craftsmanship showcased across every category. Browse completed
            residential construction projects across {SITE_CONFIG.serviceAreas}.
          </p>
          <div className="flex items-center justify-center gap-6 text-sm text-slate-400">
            <span className="flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-gold" />
              25-Year Warranty on All Work
            </span>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-12 sm:py-16 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl font-bold text-navy mb-3">Browse by Category</h2>
            <p className="text-slate-500">
              Each category represents dozens of successfully completed projects.
              Contact us to see detailed before-and-after photos for your specific project type.
            </p>
          </div>
          <PortfolioGallery categories={PORTFOLIO_CATEGORIES} projectCounts={projectCounts} />
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 sm:py-16 lg:py-20 bg-navy text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gold/5 rounded-full blur-[120px]" />
        <div className="relative max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-extrabold text-white mb-4">Want Results Like These?</h2>
          <p className="text-slate-300 mb-8">
            Contact us today for a free quote on your project. Free estimates,
            25-year warranty, and financing available for qualified homeowners.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-gold hover:bg-gold-dark text-navy px-8 py-3 sm:px-10 sm:py-4 rounded-lg text-base sm:text-lg font-bold transition-all group"
            >
              Get Free Estimate
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href={`tel:${SITE_CONFIG.phoneRaw}`}
              className="inline-flex items-center gap-2 border border-white/20 hover:border-white/40 text-white px-8 py-3 sm:px-10 sm:py-4 rounded-lg font-semibold transition-all"
            >
              <Phone className="w-5 h-5 text-gold" /> {SITE_CONFIG.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
