import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle, ArrowLeft, Phone, Star, Shield, Clock, Users } from "lucide-react";
import { SERVICES, SITE_CONFIG } from "@/lib/constants";
import ServiceMediaGallery from "@/components/ServiceMediaGallery";
import QuickEstimateForm from "@/components/QuickEstimateForm";
import HeroBackground from "@/components/HeroBackground";
import { SIDING_IMAGES } from "@/data/siding-images";
import { DECK_IMAGES } from "@/data/deck-images";
import { MASONRY_IMAGES } from "@/data/masonry-images";
import { ROOFING_COUNTY_IMAGES } from "@/data/roofing-county-images";
import { getServiceSEO } from "@/data/service-seo";
import LocationMap from "@/components/LocationMap";

// Pick an image pool matching the service.
function heroImagesFor(slug: string) {
  switch (slug) {
    case "roofing": return ROOFING_COUNTY_IMAGES;
    case "siding": return SIDING_IMAGES;
    case "decks": return DECK_IMAGES;
    case "masonry":
    case "chimneys":
    case "patios":
      return MASONRY_IMAGES;
    default:
      return [...ROOFING_COUNTY_IMAGES, ...SIDING_IMAGES, ...DECK_IMAGES, ...MASONRY_IMAGES].slice(0, 10);
  }
}

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return {};
  const seo = getServiceSEO(slug);
  const description =
    seo?.metaDescription ??
    `${service.longDescription.slice(0, 150)}... Professional ${service.title.toLowerCase()} services by ${SITE_CONFIG.companyName} in ${SITE_CONFIG.serviceAreas}.`;
  const title = `${service.title} Contractor in NJ — ${SITE_CONFIG.companyName} | 25-Year Warranty`;
  const url = `https://${SITE_CONFIG.domain}/services/${slug}`;

  return {
    title,
    description,
    keywords: seo?.keywords as string[] | undefined,
    alternates: { canonical: `/services/${slug}` },
    openGraph: {
      title: `${service.title} Contractor in New Jersey | ${SITE_CONFIG.companyName}`,
      description,
      url,
      type: "website",
      siteName: SITE_CONFIG.companyName,
    },
    twitter: {
      card: "summary_large_image",
      title: `${service.title} in NJ | ${SITE_CONFIG.companyName}`,
      description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();
  const seo = getServiceSEO(slug);

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${service.title} Services`,
    description: service.longDescription,
    serviceType: service.title,
    keywords: seo?.keywords.join(", "),
    provider: {
      "@type": "HomeAndConstructionBusiness",
      name: SITE_CONFIG.companyName,
      url: `https://${SITE_CONFIG.domain}`,
      telephone: SITE_CONFIG.phone,
      priceRange: "$$",
      address: {
        "@type": "PostalAddress",
        addressLocality: SITE_CONFIG.city,
        addressRegion: SITE_CONFIG.state,
        postalCode: SITE_CONFIG.zip,
        addressCountry: "US",
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: String(SITE_CONFIG.googleRating),
        reviewCount: String(SITE_CONFIG.googleReviews),
      },
    },
    areaServed: [
      { "@type": "State", name: "New Jersey" },
      { "@type": "AdministrativeArea", name: "Bergen County, NJ" },
      { "@type": "AdministrativeArea", name: "Essex County, NJ" },
      { "@type": "AdministrativeArea", name: "Morris County, NJ" },
      { "@type": "AdministrativeArea", name: "Monmouth County, NJ" },
      { "@type": "AdministrativeArea", name: "Somerset County, NJ" },
      { "@type": "AdministrativeArea", name: "Union County, NJ" },
      { "@type": "AdministrativeArea", name: "Passaic County, NJ" },
      { "@type": "AdministrativeArea", name: "Middlesex County, NJ" },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${service.title} Services`,
      itemListElement: service.features.map((f) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: f },
      })),
    },
  };

  const faqJsonLd = seo?.faqs && seo.faqs.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: seo.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  } : null;

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `https://${SITE_CONFIG.domain}` },
      { "@type": "ListItem", position: 2, name: "Services", item: `https://${SITE_CONFIG.domain}/services` },
      { "@type": "ListItem", position: 3, name: service.title, item: `https://${SITE_CONFIG.domain}/services/${slug}` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}
      {/* Hero */}
      <section className="bg-navy pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-40 lg:pb-28 relative overflow-hidden">
        <HeroBackground images={heroImagesFor(slug)} />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[140px]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-slate-400 hover:text-white text-sm mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> All Services
          </Link>
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-7">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4">
                {service.title} Services
              </h1>
              <p className="text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed mb-6">
                {service.description}
              </p>
              <div className="flex flex-wrap items-center gap-6 text-sm text-slate-400">
                <span className="flex items-center gap-1.5">
                  <Shield className="w-4 h-4 text-gold" /> 25-Year Warranty
                </span>
                <span className="flex items-center gap-1.5">
                  <Star className="w-4 h-4 text-gold fill-gold" /> {SITE_CONFIG.googleRating} Rating
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-gold" /> Free Estimates
                </span>
              </div>
            </div>
            <div className="lg:col-span-5">
              <QuickEstimateForm serviceTitle={service.title} />
            </div>
          </div>
        </div>
      </section>

      {/* Media Gallery */}
      {"media" in service && service.media.length > 0 && (
        <ServiceMediaGallery media={service.media} />
      )}

      {/* Content */}
      <section className="py-12 sm:py-16 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-12">
            {/* Main content */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-navy mb-6">
                Professional {service.title} Services in {SITE_CONFIG.serviceAreas}
              </h2>
              <p className="text-slate-600 leading-relaxed mb-6">
                {service.longDescription}
              </p>
              <p className="text-slate-600 leading-relaxed mb-8">
                Every {service.title.toLowerCase()} project we complete comes backed by our
                comprehensive 25-year workmanship warranty and uses only premium
                materials from trusted manufacturers. Our licensed
                {" "}{service.title.toLowerCase()} specialists bring years of hands-on
                experience to every job.
              </p>

              <h3 className="text-xl font-bold text-navy mb-4">Complete {service.title} Services</h3>
              <div className="grid sm:grid-cols-2 gap-4 mb-10">
                {service.features.map((f) => (
                  <div
                    key={f}
                    className="flex items-center gap-3 bg-off-white rounded-xl p-4"
                  >
                    <CheckCircle className="w-5 h-5 text-gold shrink-0" />
                    <span className="text-sm font-medium text-slate-700">{f}</span>
                  </div>
                ))}
              </div>

              <h3 className="text-xl font-bold text-navy mb-4">Why Choose Build Pro for {service.title}?</h3>
              <div className="space-y-4 mb-10">
                {service.benefits.map((b) => (
                  <div key={b} className="flex items-start gap-3 bg-cream/50 rounded-xl p-4 border border-cream-dark/30">
                    <Star className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-700">{b}</span>
                  </div>
                ))}
              </div>

              <h3 className="text-xl font-bold text-navy mb-4">Our {service.title} Process</h3>
              <div className="space-y-4 mb-8">
                {[
                  { step: "1", title: "Free Inspection & Estimate", desc: `We visit your property, assess the scope of ${service.title.toLowerCase()} work needed, and provide a detailed written estimate with line-item pricing within 48 hours.` },
                  { step: "2", title: "Material Selection & Planning", desc: `Your project manager helps you select the best materials for your budget and goals, handles all permits, and creates a detailed project timeline.` },
                  { step: "3", title: "Expert Installation", desc: `Our licensed ${service.title.toLowerCase()} crews complete the work using premium materials, maintaining clean jobsites and providing daily progress updates.` },
                  { step: "4", title: "Final Walkthrough & Warranty", desc: `We conduct a thorough final inspection together, address any details, and provide your 25-year warranty documentation and maintenance guide.` },
                ].map((s) => (
                  <div key={s.step} className="flex gap-4">
                    <div className="w-10 h-10 bg-navy rounded-xl flex items-center justify-center shrink-0">
                      <span className="text-gold font-bold text-sm">{s.step}</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-navy mb-1">{s.title}</h4>
                      <p className="text-sm text-slate-500 leading-relaxed">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <h3 className="text-xl font-bold text-navy mb-4">The Build Pro Difference</h3>
              <ul className="space-y-3 mb-8">
                {[
                  "Licensed and fully insured with $2M liability coverage",
                  `${SITE_CONFIG.yearsInBusiness}+ years of dedicated ${service.title.toLowerCase()} experience`,
                  "Premium materials with manufacturer-backed extended warranties",
                  "Free estimates with detailed written proposals — no hidden fees",
                  "Clean, respectful, and OSHA-certified professional crews",
                  "On-time project completion guaranteed in writing",
                  "Dedicated project manager as your single point of contact",
                  "Follow-up inspections at 30, 90, and 365 days post-completion",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-slate-600">
                    <CheckCircle className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-navy rounded-xl sm:rounded-2xl p-5 sm:p-8 text-white sticky top-28">
                <h3 className="text-xl font-bold mb-2">Get a Free Quote</h3>
                <p className="text-slate-300 text-sm mb-6 leading-relaxed">
                  Ready to start your {service.title.toLowerCase()} project?
                  Contact us for a free, no-obligation estimate. Most quotes
                  delivered within 48 hours.
                </p>
                <Link
                  href="/contact"
                  className="flex items-center justify-center gap-2 bg-gold hover:bg-gold-dark text-navy w-full py-3 rounded-lg font-bold transition-colors mb-4"
                >
                  Request Estimate
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={`tel:${SITE_CONFIG.phoneRaw}`}
                  className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white w-full py-3 rounded-lg font-semibold transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  {SITE_CONFIG.phone}
                </a>

                {/* Quick facts */}
                <div className="mt-8 pt-6 border-t border-white/10 space-y-4">
                  <h4 className="font-semibold text-sm text-gold">Quick Facts</h4>
                  {[
                    { icon: Shield, text: "25-Year Workmanship Warranty" },
                    { icon: Users, text: "Licensed & Insured in NJ" },
                    { icon: Clock, text: "2-Hour Emergency Response" },
                  ].map((f) => (
                    <div key={f.text} className="flex items-center gap-3 text-sm">
                      <f.icon className="w-4 h-4 text-gold shrink-0" />
                      <span className="text-slate-300">{f.text}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t border-white/10 space-y-3">
                  <h4 className="font-semibold text-sm">Other Services</h4>
                  {SERVICES.filter((s) => s.slug !== slug).map((s) => (
                    <Link
                      key={s.slug}
                      href={`/services/${s.slug}`}
                      className="block text-sm text-slate-400 hover:text-white transition-colors"
                    >
                      {s.title}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ — SEO-rich visible Q&A matched to the FAQPage schema */}
      {seo?.faqs && seo.faqs.length > 0 && (
        <section className="py-14 sm:py-20 bg-off-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-10">
              <span className="text-gold font-semibold text-xs uppercase tracking-[0.15em]">
                Frequently Asked
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-navy mt-2">
                {service.title} FAQ — New Jersey Homeowners
              </h2>
            </div>
            <div className="space-y-3">
              {seo.faqs.map((f, i) => (
                <details
                  key={f.question}
                  className="group bg-white border border-slate-200 rounded-sm overflow-hidden"
                  open={i === 0}
                >
                  <summary className="flex items-center justify-between gap-4 cursor-pointer px-5 py-4 text-navy font-bold text-[15px] hover:bg-off-white transition-colors">
                    {f.question}
                    <span className="w-6 h-6 rounded-sm bg-gold text-navy font-extrabold flex items-center justify-center shrink-0 text-sm group-open:rotate-45 transition-transform">+</span>
                  </summary>
                  <div className="px-5 pb-5 pt-1 text-[14px] text-slate-600 leading-relaxed">
                    {f.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Keyword-rich long-tail paragraph for search engines */}
      {seo?.keywords && seo.keywords.length > 0 && (
        <section className="py-10 bg-white border-t border-slate-100">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="sr-only">{service.title} Keywords &amp; Service Terms</h2>
            <p className="text-[12px] text-slate-400 leading-relaxed">
              <strong className="text-slate-500">Also serving:</strong>{" "}
              {seo.keywords.slice(0, 20).join(" · ")}. {SITE_CONFIG.companyName} is a
              family-owned {service.title.toLowerCase()} contractor serving Bergen,
              Essex, Morris, Monmouth, Somerset, Union, Passaic, Middlesex, Hunterdon,
              Sussex, and Warren Counties in New Jersey.
            </p>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-16 bg-gold text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-2xl font-extrabold text-navy mb-4">
            Start Your {service.title} Project Today
          </h2>
          <p className="text-navy/70 mb-6">
            Get a free estimate and experience the {SITE_CONFIG.companyName} difference.
            25-year workmanship warranty. Financing available.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-navy hover:bg-navy-light text-white px-8 py-3 sm:px-10 sm:py-4 rounded-lg font-semibold transition-all"
            >
              Contact Us <ArrowRight className="w-5 h-5" />
            </Link>
            <a
              href={`tel:${SITE_CONFIG.phoneRaw}`}
              className="inline-flex items-center gap-2 border-2 border-navy text-navy hover:bg-navy hover:text-white px-8 py-3 sm:px-10 sm:py-4 rounded-lg font-semibold transition-all"
            >
              <Phone className="w-5 h-5" /> {SITE_CONFIG.phone}
            </a>
          </div>
        </div>
      </section>

      <LocationMap
        location={`${SITE_CONFIG.city}, ${SITE_CONFIG.state} ${SITE_CONFIG.zip}`}
        eyebrow="New Jersey Coverage"
        heading={`${service.title} Contractors Serving All of NJ`}
        description={`Based in ${SITE_CONFIG.city}, ${SITE_CONFIG.state}, we dispatch ${service.title.toLowerCase()} crews across ${SITE_CONFIG.serviceAreasDetailed}. Free on-site estimates, 48-hour written proposals.`}
        zoom={9}
      />
    </>
  );
}
