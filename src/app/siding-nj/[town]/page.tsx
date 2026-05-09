import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowRight, ArrowLeft, Phone, Shield, Star, Clock, MapPin, CheckCircle, Award,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { SIDING_TOWNS, SIDING_TOWN_BY_SLUG } from "@/data/siding-towns";
import { SIDING_IMAGES } from "@/data/siding-images";
import QuickEstimateForm from "@/components/QuickEstimateForm";
import HeroBackground from "@/components/HeroBackground";
import LocationMap from "@/components/LocationMap";

type Props = { params: Promise<{ town: string }> };

export function generateStaticParams() {
  return SIDING_TOWNS.map((t) => ({ town: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { town } = await params;
  const t = SIDING_TOWN_BY_SLUG.get(town);
  if (!t) return {};
  const desc =
    t.intro.length > 155
      ? t.intro.slice(0, t.intro.lastIndexOf(" ", 155)) + "…"
      : t.intro;
  return {
    title: `Siding Replacement & Leak Repair in ${t.name}, NJ ${t.zipCode} | ${SITE_CONFIG.companyName}`,
    description: desc,
    alternates: { canonical: `https://${SITE_CONFIG.domain}/siding-nj/${t.slug}` },
    openGraph: {
      title: `Elite Siding Services in ${t.name}, NJ | ${SITE_CONFIG.companyName}`,
      description: desc,
      url: `https://${SITE_CONFIG.domain}/siding-nj/${t.slug}`,
      type: "website",
    },
  };
}

export default async function SidingTownPage({ params }: Props) {
  const { town } = await params;
  const t = SIDING_TOWN_BY_SLUG.get(town);
  if (!t) notFound();

  const baseUrl = `https://${SITE_CONFIG.domain}`;
  const pageUrl = `${baseUrl}/siding-nj/${t.slug}`;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: SITE_CONFIG.companyName,
    url: pageUrl,
    telephone: SITE_CONFIG.phone,
    description: `Elite siding replacement and precision leak repair in ${t.name}, NJ ${t.zipCode}. James Hardie® Preferred installer. 25-year warranty.`,
    areaServed: { "@type": "City", name: `${t.name}, New Jersey` },
    address: {
      "@type": "PostalAddress",
      addressLocality: t.name,
      addressRegion: "NJ",
      postalCode: t.zipCode,
      addressCountry: "US",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: String(SITE_CONFIG.googleRating),
      reviewCount: String(SITE_CONFIG.googleReviews),
    },
    priceRange: "$$",
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: baseUrl },
      { "@type": "ListItem", position: 2, name: "NJ Siding", item: `${baseUrl}/siding-nj` },
      { "@type": "ListItem", position: 3, name: `${t.name}, NJ`, item: pageUrl },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      {/* Hero */}
      <section className="bg-navy pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-36 lg:pb-24 relative overflow-hidden">
        <HeroBackground images={SIDING_IMAGES} />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[140px]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/siding-nj"
            className="inline-flex items-center gap-2 text-slate-400 hover:text-white text-sm mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> All NJ Siding Towns
          </Link>

          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 text-gold font-semibold text-xs uppercase tracking-wider mb-3">
                <MapPin className="w-3.5 h-3.5" /> {t.name}, NJ {t.zipCode}
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-4">
                Elite Siding Replacement & Precision Leak Repair in {t.name}
              </h1>
              <p className="text-base text-slate-300 leading-relaxed mb-6 max-w-2xl">
                BuildPro-NJ: The Gold Standard in Moisture Protection and Exterior Performance.
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-400">
                <span className="flex items-center gap-1.5"><Shield className="w-4 h-4 text-gold" />25-Year Warranty</span>
                <span className="flex items-center gap-1.5"><Star className="w-4 h-4 text-gold fill-gold" />{SITE_CONFIG.googleRating} Google</span>
                <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-gold" />Free Estimates</span>
                <span className="flex items-center gap-1.5"><Award className="w-4 h-4 text-gold" />James Hardie® Preferred</span>
              </div>
            </div>
            <div className="lg:col-span-5">
              <QuickEstimateForm serviceTitle={`${t.name} Siding`} />
            </div>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            {t.intro}
          </p>
        </div>
      </section>

      {/* Image grid — 4 per row */}
      <section className="pb-12 sm:pb-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {SIDING_IMAGES.slice(0, 8).map((img) => (
              <div key={img.src} className="relative aspect-[4/3] rounded-sm overflow-hidden group">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Materials */}
      <section className="py-12 sm:py-16 bg-off-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-navy mb-3">
            High-Performance Siding Systems for {t.name}
          </h2>
          <p className="text-slate-500 mb-8 max-w-2xl">
            We engineer a complete weather-shield using the industry&apos;s most resilient materials.
          </p>
          <div className="grid md:grid-cols-3 gap-5">
            {t.materials.map((m) => (
              <div key={m.label} className="bg-white rounded-sm border border-slate-200 p-5">
                <h3 className="font-bold text-navy text-base mb-2">{m.label}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leak repair */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-navy mb-3">
            Critical Siding Leak Repair & Structural Remediation
          </h2>
          <p className="text-slate-500 mb-8 max-w-2xl">
            A siding leak is often a symptom of deeper structural distress. Our specialized protocols catch it early.
          </p>
          <ul className="space-y-4">
            {t.leakRepair.map((m) => (
              <li key={m.label} className="flex items-start gap-3 bg-cream/50 rounded-sm p-4 border border-cream-dark/30">
                <CheckCircle className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-navy">{m.label}</span>
                  <span className="text-slate-600 text-sm"> — {m.text}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Project gallery */}
      <section className="py-12 sm:py-16 bg-off-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-navy mb-6 text-center">
            Siding Projects Near {t.name}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
            {SIDING_IMAGES.slice(1, 7).map((img) => (
              <div key={img.src} className="relative aspect-[4/3] rounded-sm overflow-hidden">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Trust */}
      <section className="py-12 sm:py-16 bg-navy">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-5">
            Why {t.name} Trusts BuildPro-NJ
          </h2>
          <p className="text-slate-300 leading-relaxed">
            {t.whyTrust}
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gold text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-navy mb-4">
            {t.cta || `Protect your ${t.name} home. Contact BuildPro-NJ today.`}
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-6">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-navy hover:bg-navy-light text-white px-8 py-3 rounded-sm font-semibold"
            >
              Request Free Estimate <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={`tel:${SITE_CONFIG.phoneRaw}`}
              className="inline-flex items-center gap-2 border-2 border-navy text-navy hover:bg-navy hover:text-white px-8 py-3 rounded-sm font-semibold"
            >
              <Phone className="w-4 h-4" /> {SITE_CONFIG.phone}
            </a>
          </div>
        </div>
      </section>

      <LocationMap
        location={`${t.name}, NJ ${t.zipCode}`}
        eyebrow="Service Area"
        heading={`Siding Contractors Serving ${t.name}, NJ`}
        description={`James Hardie® Preferred installers working across ${t.name} (${t.zipCode}) and the surrounding neighborhoods. Precision leak diagnostics, full-replacement, and emergency patching.`}
      />
    </>
  );
}
