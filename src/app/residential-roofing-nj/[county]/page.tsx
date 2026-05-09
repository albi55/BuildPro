import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowRight, ArrowLeft, Phone, Shield, Star, Clock, MapPin, CheckCircle,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { ROOFING_COUNTIES, ROOFING_SERVICES, ROOF_IMAGES } from "@/data/residential-roofing";
import LocationMap from "@/components/LocationMap";

// ─── Static Params ────────────────────────────────────────────────────────────

export function generateStaticParams() {
  return ROOFING_COUNTIES.map((c) => ({ county: c.slug }));
}

// ─── Metadata ─────────────────────────────────────────────────────────────────

type Props = { params: Promise<{ county: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { county: countySlug } = await params;
  const county = ROOFING_COUNTIES.find((c) => c.slug === countySlug);
  if (!county) return {};

  return {
    title: `${county.name} Roofing Contractors | ${SITE_CONFIG.companyName}`,
    description: `Professional residential roofing in ${county.name}, NJ — serving ${county.towns.slice(0, 4).join(", ")} & more. Roof replacement, repair, emergency roofing. GAF & Owens Corning Authorized Installer. 25-year warranty. Free estimates. Call ${SITE_CONFIG.phone}.`,
    alternates: {
      canonical: `https://${SITE_CONFIG.domain}/residential-roofing-nj/${county.slug}`,
    },
    openGraph: {
      title: `${county.name} Roofing Contractors NJ | ${SITE_CONFIG.companyName}`,
      description: `Serving ${county.towns.slice(0, 4).join(", ")} and all of ${county.name}. GAF & Owens Corning Authorized Installer. ${SITE_CONFIG.googleRating}★ rated. Free estimates.`,
      url: `https://${SITE_CONFIG.domain}/residential-roofing-nj/${county.slug}`,
      type: "website",
    },
  };
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function CountyHubPage({ params }: Props) {
  const { county: countySlug } = await params;

  // Validate slug against the static allow-list — returns 404 for any unknown value
  const county = ROOFING_COUNTIES.find((c) => c.slug === countySlug);
  if (!county) notFound();

  const baseUrl = `https://${SITE_CONFIG.domain}`;
  const pageUrl = `${baseUrl}/residential-roofing-nj/${county.slug}`;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Residential Roofing Services — ${county.name}, NJ`,
    description: `Professional residential roofing contractor serving ${county.name}, New Jersey. Roof replacement, repair, emergency roofing, gutters, and inspections.`,
    provider: {
      "@type": "HomeAndConstructionBusiness",
      name: SITE_CONFIG.companyName,
      url: baseUrl,
      telephone: SITE_CONFIG.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: SITE_CONFIG.address,
        addressLocality: SITE_CONFIG.city,
        addressRegion: SITE_CONFIG.state,
        postalCode: SITE_CONFIG.zip,
        addressCountry: "US",
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: SITE_CONFIG.googleRating,
        reviewCount: SITE_CONFIG.googleReviews,
      },
    },
    areaServed: county.towns.map((town) => ({
      "@type": "City",
      name: `${town}, New Jersey`,
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `Roofing Services in ${county.name}`,
      itemListElement: ROOFING_SERVICES.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title },
        url: `${baseUrl}/residential-roofing-nj/${county.slug}/${s.slug}`,
      })),
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: baseUrl },
      {
        "@type": "ListItem",
        position: 2,
        name: "Residential Roofing NJ",
        item: `${baseUrl}/residential-roofing-nj`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: `${county.name} Roofing`,
        item: pageUrl,
      },
    ],
  };

  const reviewSchema = {
    "@context": "https://schema.org",
    "@type": "Review",
    reviewBody: county.testimonial.text,
    author: {
      "@type": "Person",
      name: county.testimonial.name,
    },
    itemReviewed: {
      "@type": "HomeAndConstructionBusiness",
      name: SITE_CONFIG.companyName,
      url: baseUrl,
    },
    reviewRating: {
      "@type": "Rating",
      ratingValue: 5,
      bestRating: 5,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewSchema) }}
      />

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="bg-navy pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-40 lg:pb-28 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[140px]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-2 text-sm text-slate-400">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="text-slate-600">/</li>
              <li>
                <Link
                  href="/residential-roofing-nj"
                  className="hover:text-white transition-colors"
                >
                  Residential Roofing NJ
                </Link>
              </li>
              <li aria-hidden="true" className="text-slate-600">/</li>
              <li className="text-gold" aria-current="page">
                {county.name}
              </li>
            </ol>
          </nav>

          <Link
            href="/residential-roofing-nj"
            className="inline-flex items-center gap-2 text-slate-400 hover:text-white text-sm mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> All NJ Counties
          </Link>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4 max-w-4xl leading-tight">
            Roofing Contractors in {county.name}, NJ
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed mb-6">
            {county.bodySentence}
          </p>

          {/* Towns served */}
          <div className="flex items-start gap-2 mb-8">
            <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
            <p className="text-sm text-slate-400">
              Serving:{" "}
              <span className="text-slate-300">
                {county.towns.join(", ")}
              </span>
            </p>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-400 mb-10">
            <span className="flex items-center gap-1.5">
              <Star className="w-4 h-4 text-gold fill-gold" />
              {SITE_CONFIG.googleRating} Google Rating
            </span>
            <span className="flex items-center gap-1.5">
              <Shield className="w-4 h-4 text-gold" />
              25-Year Warranty
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-gold" />
              24/7 Emergency Response
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-gold hover:bg-gold-dark text-navy px-8 py-4 rounded-lg font-bold transition-colors"
            >
              Get a Free Estimate <ArrowRight className="w-5 h-5" />
            </Link>
            <a
              href={`tel:${SITE_CONFIG.phoneRaw}`}
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-lg font-semibold transition-colors"
            >
              <Phone className="w-5 h-5" />
              {SITE_CONFIG.phone}
            </a>
          </div>
        </div>
      </section>

      {/* ── Services in this County ──────────────────────────────────────── */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-navy mb-4">
              Roofing Services in {county.name}
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-sm sm:text-base">
              Every service is performed by licensed, GAF-certified crews and backed by our
              25-year workmanship warranty.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {ROOFING_SERVICES.map((service) => (
              <Link
                key={service.slug}
                href={`/residential-roofing-nj/${county.slug}/${service.slug}`}
                className="group bg-off-white rounded-2xl p-6 flex flex-col hover:shadow-lg hover:border-gold border border-transparent transition-all"
              >
                <h3 className="text-lg font-bold text-navy group-hover:text-gold mb-3 transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-5 flex-1">
                  {service.description}
                </p>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold mt-auto">
                  Learn More <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Service Areas ─────────────────────────────────────────────────── */}
      <section className="py-14 sm:py-20 bg-off-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-navy mb-6">
                {county.name} Towns We Serve
              </h2>
              <p className="text-slate-600 mb-6 text-sm sm:text-base leading-relaxed">
                Build Pro Solutions serves homeowners throughout {county.name}. Whether
                you&apos;re in a dense urban neighborhood or a more rural township, our crews
                mobilize quickly and arrive prepared for any roofing challenge.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {county.towns.map((town) => (
                  <div
                    key={town}
                    className="flex items-center gap-2 bg-white rounded-xl px-4 py-3"
                  >
                    <MapPin className="w-4 h-4 text-gold shrink-0" />
                    <span className="text-sm font-medium text-slate-700">{town}</span>
                  </div>
                ))}
              </div>
              <p className="text-sm text-slate-400 mt-4">
                Don&apos;t see your town? Call us — we likely serve your area.{" "}
                <a
                  href={`tel:${SITE_CONFIG.phoneRaw}`}
                  className="text-gold hover:underline font-medium"
                >
                  {SITE_CONFIG.phone}
                </a>
              </p>
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-navy mb-6">
                Why {county.name} Homeowners Choose Us
              </h2>
              <ul className="space-y-4">
                {[
                  "GAF & Owens Corning Authorized Installer — premium manufacturer partnerships",
                  `${SITE_CONFIG.yearsInBusiness}+ years of experience in ${county.name}`,
                  "25-year transferable workmanship warranty on every installation",
                  "Licensed, bonded & $2M liability insured — verified certificates available",
                  "Free drone roof inspection with every estimate",
                  "Clean jobsite guarantee — magnetic nail sweep on every project",
                  "Same-day emergency response, 24/7/365",
                  "Transparent pricing — no hidden fees, no change orders without approval",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                    <span className="text-slate-600 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── Photo Gallery ─────────────────────────────────────────────────── */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-navy mb-8 text-center">
            Roofing Projects Near {county.name}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {ROOF_IMAGES.map((img) => (
              <div
                key={img.src}
                className="relative aspect-square rounded-xl overflow-hidden group"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonial ───────────────────────────────────────────────────── */}
      <section className="py-14 sm:py-20 bg-navy">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <div className="flex justify-center gap-1 mb-6">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="w-5 h-5 text-gold fill-gold" />
            ))}
          </div>
          <blockquote className="text-lg sm:text-xl text-slate-200 leading-relaxed italic mb-8">
            &ldquo;{county.testimonial.text}&rdquo;
          </blockquote>
          <div>
            <p className="font-bold text-white">{county.testimonial.name}</p>
            <p className="text-sm text-slate-400">
              {county.testimonial.town} — {county.testimonial.project}
            </p>
          </div>
        </div>
      </section>

      {/* ── Other Counties ────────────────────────────────────────────────── */}
      <section className="py-10 sm:py-14 bg-off-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-lg font-bold text-navy mb-5">
            Also Serving These NJ Counties
          </h2>
          <div className="flex flex-wrap gap-3">
            {ROOFING_COUNTIES.filter((c) => c.slug !== county.slug).map((c) => (
              <Link
                key={c.slug}
                href={`/residential-roofing-nj/${c.slug}`}
                className="text-sm font-medium text-slate-600 hover:text-gold bg-white rounded-lg px-4 py-2 border border-slate-200 hover:border-gold transition-all"
              >
                {c.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────────────── */}
      <section className="py-16 bg-gold text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-navy mb-4">
            Start Your {county.name} Roofing Project Today
          </h2>
          <p className="text-navy/70 mb-8 max-w-xl mx-auto text-sm sm:text-base">
            Free estimate, detailed written proposal, and honest advice — delivered within
            48 hours of your site visit. No pressure, no obligation.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-navy hover:bg-navy-light text-white px-10 py-4 rounded-lg font-semibold transition-all"
            >
              Request Free Estimate <ArrowRight className="w-5 h-5" />
            </Link>
            <a
              href={`tel:${SITE_CONFIG.phoneRaw}`}
              className="inline-flex items-center gap-2 border-2 border-navy text-navy hover:bg-navy hover:text-white px-10 py-4 rounded-lg font-semibold transition-all"
            >
              <Phone className="w-5 h-5" />
              {SITE_CONFIG.phone}
            </a>
          </div>
        </div>
      </section>

      <LocationMap
        location={`${county.name}, New Jersey`}
        eyebrow="County Coverage Area"
        heading={`Roofing Contractors Serving ${county.name}, NJ`}
        description={`Build Pro Solutions runs daily service routes through ${county.name} — ${county.towns.slice(0, 4).join(", ")} and every surrounding township. GAF & Owens Corning Authorized Installer, 24/7 emergency dispatch.`}
        zoom={10}
      />
    </>
  );
}
