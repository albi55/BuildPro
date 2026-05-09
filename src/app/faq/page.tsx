import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone, Shield, Star, HelpCircle } from "lucide-react";
import { FAQ_ITEMS, SITE_CONFIG, SERVICES } from "@/lib/constants";
import FAQClient from "@/components/FAQClient";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: `Find answers to common questions about ${SITE_CONFIG.companyName}'s residential construction services, licensing, warranties, pricing, and process. Serving ${SITE_CONFIG.serviceAreas} since ${SITE_CONFIG.foundedYear}.`,
  alternates: { canonical: "/faq" },
};

function FAQJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

function BreadcrumbJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `https://${SITE_CONFIG.domain}` },
      { "@type": "ListItem", position: 2, name: "FAQ", item: `https://${SITE_CONFIG.domain}/faq` },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export default function FAQPage() {
  return (
    <>
      <FAQJsonLd />
      <BreadcrumbJsonLd />

      {/* Hero */}
      <section className="bg-navy pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-40 lg:pb-28 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[140px]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-gold font-semibold text-sm uppercase tracking-wider">FAQ</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mt-4 mb-6">
            Frequently Asked Questions
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed mb-6">
            Find answers to common questions about our services, process, and
            company. We believe transparency builds trust — so we&apos;ve answered
            the most common questions our customers ask before, during, and after
            their projects.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-400">
            <span className="flex items-center gap-1.5">
              <HelpCircle className="w-4 h-4 text-gold" /> {FAQ_ITEMS.length} Questions Answered
            </span>
            <span className="flex items-center gap-1.5">
              <Star className="w-4 h-4 text-gold fill-gold" /> {SITE_CONFIG.googleRating}★ Google Rating
            </span>
            <span className="flex items-center gap-1.5">
              <Shield className="w-4 h-4 text-gold" /> {SITE_CONFIG.yearsInBusiness}+ Years Experience
            </span>
          </div>
        </div>
      </section>

      {/* Search + FAQ List */}
      <section className="py-12 sm:py-16 lg:py-28 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FAQClient items={FAQ_ITEMS} />
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-16 bg-cream/60">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold text-navy text-center mb-10">
            Explore Our Services
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SERVICES.slice(0, 8).map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="flex items-center gap-3 bg-white rounded-xl px-5 py-4 border border-cream-dark/30 hover:border-gold hover:shadow-md transition-all group"
              >
                <span className="text-2xl">{s.icon}</span>
                <span className="text-sm font-semibold text-navy group-hover:text-gold transition-colors">
                  {s.title}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 sm:py-16 lg:py-20 bg-navy">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-extrabold text-white mb-4">
            Still Have Questions?
          </h2>
          <p className="text-slate-300 mb-3">
            Don&apos;t hesitate to reach out. Our team is here to help with any
            questions about your project — from initial planning and budget guidance
            to timeline expectations and material recommendations.
          </p>
          <p className="text-sm text-slate-400 mb-8">
            Average response time: under 4 hours during business days.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-gold hover:bg-gold-dark text-navy px-6 py-3 sm:px-8 sm:py-4 rounded-lg font-bold transition-all group hover:shadow-lg hover:shadow-gold/20"
            >
              Contact Us
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href={`tel:${SITE_CONFIG.phoneRaw}`}
              className="inline-flex items-center gap-2 border-2 border-white/20 text-white hover:bg-white/10 px-6 py-3 sm:px-8 sm:py-4 rounded-lg font-bold transition-all"
            >
              <Phone className="w-5 h-5" />
              {SITE_CONFIG.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
