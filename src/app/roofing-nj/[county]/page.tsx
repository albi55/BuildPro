import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowLeft, Phone, Shield, Star, Clock, MapPin, CheckCircle, Award } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { ROOFING_COUNTY_PAGES, ROOFING_COUNTY_BY_SLUG } from "@/data/roofing-counties";
import { ROOFING_COUNTY_IMAGES } from "@/data/roofing-county-images";
import QuickEstimateForm from "@/components/QuickEstimateForm";
import HeroBackground from "@/components/HeroBackground";
import LocationMap from "@/components/LocationMap";

type Props = { params: Promise<{ county: string }> };

export function generateStaticParams() {
  return ROOFING_COUNTY_PAGES.map((c) => ({ county: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { county } = await params;
  const c = ROOFING_COUNTY_BY_SLUG.get(county);
  if (!c) return {};
  const desc =
    c.intro.length > 155
      ? c.intro.slice(0, c.intro.lastIndexOf(" ", 155)) + "…"
      : c.intro;
  return {
    title: `${c.name} Roofing Contractor — Replacement & Repair | ${SITE_CONFIG.companyName}`,
    description: desc,
    alternates: { canonical: `https://${SITE_CONFIG.domain}/roofing-nj/${c.slug}` },
    openGraph: {
      title: `${c.tagline} | ${SITE_CONFIG.companyName}`,
      description: desc,
      url: `https://${SITE_CONFIG.domain}/roofing-nj/${c.slug}`,
      type: "website",
    },
  };
}

export default async function RoofingCountyPage({ params }: Props) {
  const { county } = await params;
  const c = ROOFING_COUNTY_BY_SLUG.get(county);
  if (!c) notFound();

  const baseUrl = `https://${SITE_CONFIG.domain}`;
  const pageUrl = `${baseUrl}/roofing-nj/${c.slug}`;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: SITE_CONFIG.companyName,
    url: pageUrl,
    telephone: SITE_CONFIG.phone,
    description: `Roof replacement and precision repair in ${c.name}, NJ. ${c.tagline}`,
    areaServed: { "@type": "AdministrativeArea", name: `${c.name}, New Jersey` },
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
      { "@type": "ListItem", position: 2, name: "NJ Roofing", item: `${baseUrl}/roofing-nj` },
      { "@type": "ListItem", position: 3, name: c.name, item: pageUrl },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      {/* Hero */}
      <section className="bg-navy pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-36 lg:pb-24 relative overflow-hidden">
        <HeroBackground images={ROOFING_COUNTY_IMAGES} />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[140px]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/roofing-nj" className="inline-flex items-center gap-2 text-slate-400 hover:text-white text-sm mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" /> All NJ Roofing Counties
          </Link>

          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 text-gold font-semibold text-xs uppercase tracking-wider mb-3">
                <MapPin className="w-3.5 h-3.5" /> {c.name}, New Jersey
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-4">
                Build Pro Construction:<br />
                <span className="text-gold">{c.tagline}</span>
              </h1>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-400 mt-6">
                <span className="flex items-center gap-1.5"><Shield className="w-4 h-4 text-gold" />25-Year Warranty</span>
                <span className="flex items-center gap-1.5"><Star className="w-4 h-4 text-gold fill-gold" />{SITE_CONFIG.googleRating} Google</span>
                <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-gold" />Free Estimates</span>
                <span className="flex items-center gap-1.5"><Award className="w-4 h-4 text-gold" />GAF & Owens Corning Authorized</span>
              </div>
            </div>
            <div className="lg:col-span-5">
              <QuickEstimateForm serviceTitle={`${c.name} Roofing`} />
            </div>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">{c.intro}</p>
        </div>
      </section>

      {/* Image grid — 4 per row */}
      <section className="pb-12 sm:pb-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {ROOFING_COUNTY_IMAGES.slice(0, 8).map((img) => (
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

      {/* Replacement section */}
      <section className="py-12 sm:py-16 bg-off-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-navy mb-6">
            {c.replacement.heading}
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {c.replacement.bullets.map((b) => (
              <div key={b.label} className="bg-white rounded-sm border border-slate-200 p-5 flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-navy text-sm mb-1">{b.label}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{b.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Repair table */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-navy mb-6">
            {c.repair.heading}
          </h2>
          <div className="overflow-hidden rounded-sm border border-slate-200">
            <table className="w-full text-sm">
              <thead className="bg-navy text-white">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold w-1/3">Issue</th>
                  <th className="text-left px-4 py-3 font-semibold">Our Forensic Solution</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {c.repair.table.map((row) => (
                  <tr key={row.issue} className="hover:bg-off-white transition-colors">
                    <td className="px-4 py-3 font-semibold text-navy align-top">{row.issue}</td>
                    <td className="px-4 py-3 text-slate-600 align-top">{row.solution}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Why Trust */}
      <section className="py-12 sm:py-16 bg-navy">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-6">
            {c.whyTrust.heading}
          </h2>
          {c.whyTrust.highlight && (
            <div className="bg-white/[0.04] border-l-4 border-gold px-5 py-4 mb-6 rounded-sm">
              <p className="text-slate-200 text-base leading-relaxed italic">
                {c.whyTrust.highlight}
              </p>
            </div>
          )}
          <ul className="space-y-4">
            {c.whyTrust.bullets.map((b) => (
              <li key={b.label} className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white">{b.label}</span>
                  <span className="text-slate-300 text-sm"> — {b.text}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-12 sm:py-16 bg-off-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-navy mb-6 text-center">
            Recent {c.name} Roofing Projects
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {ROOFING_COUNTY_IMAGES.slice(1).map((img) => (
              <div key={img.src} className="relative aspect-square rounded-sm overflow-hidden">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gold text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-navy mb-3">
            {c.cta.heading}
          </h2>
          {c.cta.lead && (
            <p className="text-navy/70 mb-6 max-w-xl mx-auto text-sm sm:text-base">
              {c.cta.lead}
            </p>
          )}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link href="/contact" className="inline-flex items-center gap-2 bg-navy hover:bg-navy-light text-white px-8 py-3 rounded-sm font-semibold">
              {c.cta.button} <ArrowRight className="w-4 h-4" />
            </Link>
            <a href={`tel:${SITE_CONFIG.phoneRaw}`} className="inline-flex items-center gap-2 border-2 border-navy text-navy hover:bg-navy hover:text-white px-8 py-3 rounded-sm font-semibold">
              <Phone className="w-4 h-4" /> {SITE_CONFIG.phone}
            </a>
          </div>
        </div>
      </section>

      <LocationMap
        location={`${c.name} County, New Jersey`}
        eyebrow="County Coverage Area"
        heading={`Roofing Crews Serving ${c.name} County, NJ`}
        description={`Build Pro Construction dispatches GAF & Owens Corning Authorized crews throughout ${c.name} County — from emergency leak response to full tear-off and replacement. Drone inspections included with every estimate.`}
        zoom={10}
      />
    </>
  );
}
