import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight, Phone, Shield, Star, Clock, MapPin, CheckCircle, Users,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { ROOFING_COUNTIES, ROOFING_SERVICES, ROOF_IMAGES } from "@/data/residential-roofing";

// ─── Metadata ─────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: `Residential Roofing Contractors in New Jersey | ${SITE_CONFIG.companyName}`,
  description: `Professional residential roofing services across all of New Jersey. Roof replacement, repair, emergency roofing, gutters & inspections. GAF & Owens Corning Authorized Installer. 25-year warranty. Free estimates. Call ${SITE_CONFIG.phone}.`,
  alternates: {
    canonical: `https://${SITE_CONFIG.domain}/residential-roofing-nj`,
  },
  openGraph: {
    title: `NJ Residential Roofing Contractors | ${SITE_CONFIG.companyName}`,
    description: `Serving Essex, Bergen, Morris, Hudson & all NJ counties. GAF & Owens Corning Authorized Installer. ${SITE_CONFIG.googleRating}★ rating. 25-year warranty. Free estimates.`,
    url: `https://${SITE_CONFIG.domain}/residential-roofing-nj`,
    type: "website",
  },
};

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ResidentialRoofingNJPage() {
  const baseUrl = `https://${SITE_CONFIG.domain}`;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Residential Roofing Services — New Jersey",
    description:
      "Professional residential roofing contractor serving all of New Jersey. Roof replacement, repair, emergency roofing, gutters, and inspections.",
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
    areaServed: ROOFING_COUNTIES.map((c) => ({
      "@type": "AdministrativeArea",
      name: `${c.name}, New Jersey`,
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Residential Roofing Services",
      itemListElement: ROOFING_SERVICES.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title },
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
            <ol className="flex items-center gap-2 text-sm text-slate-400">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="text-slate-600">/</li>
              <li className="text-gold" aria-current="page">
                Residential Roofing NJ
              </li>
            </ol>
          </nav>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4 max-w-4xl leading-tight">
            Residential Roofing Contractors in New Jersey
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed mb-8">
            Build Pro Solutions is New Jersey&apos;s trusted residential roofing contractor —
            GAF &amp; Owens Corning Authorized Installer, fully licensed and insured, with over{" "}
            {SITE_CONFIG.yearsInBusiness} years serving homeowners across{" "}
            {ROOFING_COUNTIES.length} counties. Free estimates, 25-year warranty, and
            same-day emergency response.
          </p>

          {/* Trust badges */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-400 mb-10">
            <span className="flex items-center gap-1.5">
              <Shield className="w-4 h-4 text-gold" />
              25-Year Workmanship Warranty
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-gold" />
              24/7 Emergency Response
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-gold" />
              Serving All of New Jersey
            </span>
            <span className="flex items-center gap-1.5">
              <Users className="w-4 h-4 text-gold" />
              GAF &amp; Owens Corning Authorized
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-gold hover:bg-gold-dark text-navy px-8 py-4 rounded-lg font-bold transition-colors"
            >
              Get a Free Roofing Estimate <ArrowRight className="w-5 h-5" />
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

      {/* ── Roofing Services ───────────────────────────────────────────────── */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-navy mb-4">
              Our Residential Roofing Services
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-sm sm:text-base">
              From complete tear-off replacements to 24/7 emergency response, our certified
              crews handle every aspect of residential roofing across New Jersey.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {ROOFING_SERVICES.map((service) => (
              <div
                key={service.slug}
                className="bg-off-white rounded-2xl p-6 flex flex-col hover:shadow-lg transition-shadow"
              >
                <h3 className="text-lg font-bold text-navy mb-3">{service.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-5 flex-1">
                  {service.description}
                </p>
                <div className="mt-auto pt-4 border-t border-slate-200">
                  <p className="text-xs text-slate-400 mb-2">Available in:</p>
                  <div className="flex flex-wrap gap-1.5">
                    {ROOFING_COUNTIES.slice(0, 4).map((c) => (
                      <Link
                        key={c.slug}
                        href={`/residential-roofing-nj/${c.slug}/${service.slug}`}
                        className="text-xs text-gold hover:text-gold-dark font-medium transition-colors"
                      >
                        {c.name.replace(" County", "")}
                      </Link>
                    ))}
                    <span className="text-xs text-slate-400">& more →</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── County Grid ────────────────────────────────────────────────────── */}
      <section id="counties" className="py-14 sm:py-20 bg-off-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-navy mb-4">
              Roofing Services by County
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-sm sm:text-base">
              Select your county to see local roofing services, towns we serve, and
              county-specific pricing and project examples.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ROOFING_COUNTIES.map((county) => (
              <Link
                key={county.slug}
                href={`/residential-roofing-nj/${county.slug}`}
                className="group bg-white rounded-2xl p-6 border border-transparent hover:border-gold hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-2 mb-3">
                  <MapPin className="w-4 h-4 text-gold shrink-0" />
                  <h3 className="font-bold text-navy group-hover:text-gold transition-colors">
                    {county.name}
                  </h3>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed mb-4">
                  {county.towns.slice(0, 4).join(", ")}
                  {county.towns.length > 4 ? " & more" : ""}
                </p>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-gold">
                  View Services <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Build Pro ──────────────────────────────────────────────────── */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-navy mb-6">
                Why New Jersey Homeowners Choose Build Pro Solutions
              </h2>
              <ul className="space-y-5">
                {[
                  {
                    title: "GAF & Owens Corning Authorized Installer",
                    desc: "Direct manufacturer partnerships with the two largest shingle brands in North America — which means factory-trained installation, premium product access, and extended system warranties.",
                  },
                  {
                    title: "25-Year Workmanship Warranty",
                    desc: "We back every roof installation with our industry-leading 25-year workmanship warranty, fully transferable to new homeowners when you sell.",
                  },
                  {
                    title: "Full Licensing & $2M Liability Insurance",
                    desc: "NJ HIC licensed, $2 million general liability, and full workers' compensation on every crew member. Certificates available upon request.",
                  },
                  {
                    title: "24/7 Emergency Response",
                    desc: "Active leak or storm damage? Our emergency crew is on standby and typically on-site within 2 hours, every day of the year.",
                  },
                  {
                    title: "Decades of NJ Roofing Experience",
                    desc: "Hands-on experience installing every roof type across New Jersey's diverse housing stock — from Colonial tear-offs to modern low-slope systems.",
                  },
                  {
                    title: "Transparent, Line-Item Pricing",
                    desc: "No surprises. Detailed written proposals with all costs itemized. No change orders without your explicit written approval.",
                  },
                ].map((item) => (
                  <li key={item.title} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-navy">{item.title} — </span>
                      <span className="text-slate-600 text-sm">{item.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Photo quad */}
            <div className="grid grid-cols-2 gap-3">
              {ROOF_IMAGES.slice(0, 4).map((img) => (
                <div
                  key={img.src}
                  className="relative aspect-square rounded-xl overflow-hidden"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Photo Gallery ──────────────────────────────────────────────────── */}
      <section className="py-14 sm:py-20 bg-off-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-navy mb-8 text-center">
            Recent Roofing Projects Across New Jersey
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

      {/* ── CTA ────────────────────────────────────────────────────────────── */}
      <section className="py-16 bg-gold text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-navy mb-4">
            Ready for a New Roof? Let&apos;s Talk.
          </h2>
          <p className="text-navy/70 mb-8 max-w-xl mx-auto text-sm sm:text-base">
            Get your free, no-obligation estimate. Most quotes delivered within 48 hours.
            25-year warranty. Financing available.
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
    </>
  );
}
