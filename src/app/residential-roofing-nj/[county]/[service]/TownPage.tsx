import Link from "next/link";
import { Phone, MapPin, CheckCircle, ArrowLeft } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import type { TownPage } from "@/data/towns";
import LocationMap from "@/components/LocationMap";

// ─── Town SEO Landing Page ─────────────────────────────────────────────────────

interface Props {
  town: TownPage;
  baseUrl: string;
}

export default function TownPageComponent({ town, baseUrl }: Props) {
  const pageUrl = `${baseUrl}/residential-roofing-nj/${town.countySlug}/${town.slug}`;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: "Lita Construction",
    url: baseUrl,
    telephone: SITE_CONFIG.phone,
    description: `Lita Construction Since 2004 – Your Local ${town.name} Roofing Pros. GAF & Owens Corning Authorized Installer serving ${town.name}, NJ ${town.zipCode}.`,
    areaServed: {
      "@type": "City",
      name: `${town.name}, New Jersey`,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: town.name,
      addressRegion: "NJ",
      postalCode: town.zipCode,
      addressCountry: "US",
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
        name: `${town.countyName} Roofing`,
        item: `${baseUrl}/residential-roofing-nj/${town.countySlug}`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: `${town.name} Roofing`,
        item: pageUrl,
      },
    ],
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

      {/* ── Hero ───────────────────────────────────────────────────────────── */}
      <section className="bg-navy pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-40 lg:pb-28 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[140px]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-slate-400">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li aria-hidden="true" className="text-slate-600">/</li>
              <li><Link href="/residential-roofing-nj" className="hover:text-white transition-colors">Residential Roofing NJ</Link></li>
              <li aria-hidden="true" className="text-slate-600">/</li>
              <li>
                <Link href={`/residential-roofing-nj/${town.countySlug}`} className="hover:text-white transition-colors">
                  {town.countyName}
                </Link>
              </li>
              <li aria-hidden="true" className="text-slate-600">/</li>
              <li className="text-gold" aria-current="page">{town.name}</li>
            </ol>
          </nav>

          <Link
            href={`/residential-roofing-nj/${town.countySlug}`}
            className="inline-flex items-center gap-2 text-slate-400 hover:text-white text-sm mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> {town.countyName} Roofing
          </Link>

          {/* Company label */}
          <p className="text-gold font-semibold text-sm tracking-wider uppercase mb-3">
            Lita Construction Since 2004 – Your Local {town.name} Roofing Pros.
          </p>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4 max-w-4xl leading-tight">
            Lita Construction: {town.name}&apos;s #1 Choice for Roof Replacement &amp; Emergency Repair
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed mb-4">
            {town.intro}
          </p>
          <p className="text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed mb-8">
            We provide {town.warrantyPhrase} as an elite <span className="text-gold font-semibold">GAF & Owens Corning Authorized Installer</span>.
          </p>

          {/* Location pill */}
          <div className="flex items-center gap-2 mb-8">
            <MapPin className="w-4 h-4 text-gold shrink-0" />
            <p className="text-sm text-slate-400">
              Serving: <span className="text-slate-300">{town.name}, NJ {town.zipCode} &amp; surrounding areas</span>
            </p>
          </div>

          {/* CTA buttons */}
          <div className="flex flex-wrap gap-4">
            <a
              href={`tel:${SITE_CONFIG.phoneRaw}`}
              className="inline-flex items-center gap-2 bg-gold hover:bg-gold/90 text-navy font-bold px-6 py-3 rounded-lg transition-colors"
            >
              <Phone className="w-4 h-4" />
              {SITE_CONFIG.phone}
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border border-white/20 hover:border-white/40 text-white px-6 py-3 rounded-lg transition-colors"
            >
              Get a Free Quote
            </Link>
          </div>
        </div>
      </section>

      {/* ── Main Content ───────────────────────────────────────────────────── */}
      <div className="bg-white">

        {/* Expert Roof Repairs */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <h2 className="text-2xl sm:text-3xl font-bold text-navy mb-3">
            Expert Roof Repairs &amp; Precision Maintenance
          </h2>
          <p className="text-slate-600 mb-8 max-w-3xl">{town.repairHeader}</p>
          <ul className="grid sm:grid-cols-2 gap-5">
            {town.repairPoints.map((pt) => (
              <li key={pt.label} className="flex gap-3 p-5 rounded-xl border border-slate-100 bg-slate-50">
                <CheckCircle className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-navy mb-1">{pt.label}</p>
                  <p className="text-slate-600 text-sm leading-relaxed">{pt.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Divider */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <hr className="border-slate-100" />
        </div>

        {/* Premium Replacement Systems */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <h2 className="text-2xl sm:text-3xl font-bold text-navy mb-3">
            Premium Replacement Systems &amp; Materials
          </h2>
          <p className="text-slate-600 mb-8 max-w-3xl">{town.materialsHeader}</p>
          <ul className="grid sm:grid-cols-2 gap-5">
            {town.materialPoints.map((pt) => (
              <li key={pt.label} className="flex gap-3 p-5 rounded-xl border border-slate-100 bg-slate-50">
                <CheckCircle className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-navy mb-1">{pt.label}</p>
                  <p className="text-slate-600 text-sm leading-relaxed">{pt.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Divider */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <hr className="border-slate-100" />
        </div>

        {/* Specialized Services */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <h2 className="text-2xl sm:text-3xl font-bold text-navy mb-3">
            Specialized Services: Skylights &amp; Flat Roof Solutions
          </h2>
          <ul className="grid sm:grid-cols-2 gap-5 mt-8">
            {town.specializedPoints.map((pt) => (
              <li key={pt.label} className="flex gap-3 p-5 rounded-xl border border-slate-100 bg-slate-50">
                <CheckCircle className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-navy mb-1">{pt.label}</p>
                  <p className="text-slate-600 text-sm leading-relaxed">{pt.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Divider */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <hr className="border-slate-100" />
        </div>

        {/* The Lita Construction Local Guarantee */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <h2 className="text-2xl sm:text-3xl font-bold text-navy mb-8">
            The Lita Construction Local Guarantee
          </h2>
          <ul className="grid sm:grid-cols-2 gap-5">
            <li className="flex gap-3 p-5 rounded-xl border border-slate-100 bg-slate-50">
              <CheckCircle className="w-5 h-5 text-gold shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-navy mb-1">Permit Management</p>
                <p className="text-slate-600 text-sm leading-relaxed">{town.permitText}</p>
              </div>
            </li>
            <li className="flex gap-3 p-5 rounded-xl border border-slate-100 bg-slate-50">
              <CheckCircle className="w-5 h-5 text-gold shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-navy mb-1">The &ldquo;Catch-All&rdquo; System</p>
                <p className="text-slate-600 text-sm leading-relaxed">{town.catchAllText}</p>
              </div>
            </li>
            <li className="flex gap-3 p-5 rounded-xl border border-slate-100 bg-slate-50">
              <CheckCircle className="w-5 h-5 text-gold shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-navy mb-1">Spotless Cleanup</p>
                <p className="text-slate-600 text-sm leading-relaxed">{town.cleanupText}</p>
              </div>
            </li>
            <li className="flex gap-3 p-5 rounded-xl border border-slate-100 bg-slate-50">
              <CheckCircle className="w-5 h-5 text-gold shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-navy mb-1">Structural Warranty</p>
                <p className="text-slate-600 text-sm leading-relaxed">{town.warrantyText}</p>
              </div>
            </li>
          </ul>
        </section>
      </div>

      {/* ── CTA ────────────────────────────────────────────────────────────── */}
      <section className="bg-gold py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-navy mb-4">
            Get a Free Roofing, Skylight, or Leak Repair Quote Today.
          </h2>
          <p className="text-navy/80 mb-8 text-lg">
            Serving {town.servingTowns[0]}, {town.servingTowns[1]}, and {town.servingTowns[2]}.{" "}
            Lita Construction: Licensed, Insured, and Trusted Since 2004.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={`tel:${SITE_CONFIG.phoneRaw}`}
              className="inline-flex items-center gap-2 bg-navy hover:bg-navy/90 text-white font-bold px-8 py-4 rounded-lg transition-colors text-lg"
            >
              <Phone className="w-5 h-5" />
              {SITE_CONFIG.phone}
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border-2 border-navy text-navy hover:bg-navy hover:text-white font-bold px-8 py-4 rounded-lg transition-colors text-lg"
            >
              Request a Free Quote
            </Link>
          </div>
        </div>
      </section>

      <LocationMap
        location={`${town.name}, NJ ${town.zipCode}`}
        eyebrow={`${town.countyName} County Service Area`}
        heading={`Lita Construction Roofing in ${town.name}, NJ`}
        description={`Your local ${town.name} (${town.zipCode}) roofing pros — GAF & Owens Corning Authorized Installer covering ${town.servingTowns.slice(0, 3).join(", ")} and the rest of ${town.countyName} County since 2004.`}
      />
    </>
  );
}
