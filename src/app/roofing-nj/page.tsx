import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MapPin, Phone, CheckCircle } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { ROOFING_COUNTY_PAGES } from "@/data/roofing-counties";
import { ROOFING_COUNTY_IMAGES } from "@/data/roofing-county-images";
import QuickEstimateForm from "@/components/QuickEstimateForm";
import HeroBackground from "@/components/HeroBackground";

export const metadata: Metadata = {
  title: `NJ Roofing Contractor — Replacement & Repair | ${SITE_CONFIG.companyName}`,
  description: `County-level roofing landing pages across ${ROOFING_COUNTY_PAGES.length} NJ counties. GAF & Owens Corning Authorized Installer. 25-year warranty.`,
  alternates: { canonical: `https://${SITE_CONFIG.domain}/roofing-nj` },
};

export default function RoofingHubPage() {
  const baseUrl = `https://${SITE_CONFIG.domain}`;
  const sorted = [...ROOFING_COUNTY_PAGES].sort((a, b) => a.county.localeCompare(b.county));

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Roofing Replacement & Repair — New Jersey",
    provider: {
      "@type": "HomeAndConstructionBusiness",
      name: SITE_CONFIG.companyName,
      url: baseUrl,
      telephone: SITE_CONFIG.phone,
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: String(SITE_CONFIG.googleRating),
        reviewCount: String(SITE_CONFIG.googleReviews),
      },
    },
    areaServed: sorted.map((c) => ({
      "@type": "AdministrativeArea",
      name: `${c.name}, New Jersey`,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />

      {/* Hero */}
      <section className="bg-navy pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-36 lg:pb-24 relative overflow-hidden">
        <HeroBackground images={ROOFING_COUNTY_IMAGES} />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[140px]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-2 text-sm text-slate-400">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true" className="text-slate-600">/</li>
              <li className="text-gold" aria-current="page">NJ Roofing</li>
            </ol>
          </nav>

          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-7">
              <span className="inline-block text-gold font-semibold text-xs uppercase tracking-wider mb-4">
                Roofing — New Jersey
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-4">
                Forensic Roof Repair &<br />
                <span className="text-gold">Full-System Replacement</span>
              </h1>
              <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed mb-6">
                County-level landing pages across <strong className="text-white">{sorted.length} New Jersey
                counties</strong>. Each page details the local climate, common problems, and our
                forensic repair protocols for that specific region.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 mt-8">
                <Link href="#counties" className="inline-flex items-center justify-center gap-2 bg-gold hover:bg-gold-dark text-navy px-6 py-3 rounded-sm font-bold text-sm">
                  Browse Counties <ArrowRight className="w-4 h-4" />
                </Link>
                <a href={`tel:${SITE_CONFIG.phoneRaw}`} className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-sm font-semibold text-sm">
                  <Phone className="w-4 h-4" />
                  {SITE_CONFIG.phone}
                </a>
              </div>
            </div>
            <div className="lg:col-span-5">
              <QuickEstimateForm serviceTitle="NJ Roofing" />
            </div>
          </div>
        </div>
      </section>

      {/* Systems overview */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-gold font-semibold text-sm uppercase tracking-wider">Our Protocols</span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-navy mt-2">
              Engineered for New Jersey Weather
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              { title: "Forensic Tear-Off", text: "Every roof stripped to the deck. Hidden rot, delamination, and ventilation failures addressed before a single new shingle lands." },
              { title: "Ice & Water Shielding", text: "Reinforced membranes in valleys and eaves. Mandatory for NJ freeze-thaw cycles and the ice damming they cause." },
              { title: "Forensic Leak Diagnostics", text: "We find water where other contractors guess. Custom copper and aluminum flashing, color-matched shingle repair, insurance-claim support." },
            ].map((m) => (
              <div key={m.title} className="bg-off-white rounded-sm border border-slate-100 p-5">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="w-4 h-4 text-gold" />
                  <h3 className="font-bold text-navy">{m.title}</h3>
                </div>
                <p className="text-slate-500 text-sm leading-relaxed">{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-12 sm:py-16 bg-off-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-gold font-semibold text-sm uppercase tracking-wider">Recent Work</span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-navy mt-2">
              NJ Roofing Projects
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {ROOFING_COUNTY_IMAGES.map((img) => (
              <div key={img.src} className="relative aspect-square rounded-sm overflow-hidden group">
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

      {/* Counties */}
      <section id="counties" className="py-14 sm:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-gold font-semibold text-sm uppercase tracking-wider">Coverage Map</span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-navy mt-2 mb-3">
              County Landing Pages
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-sm sm:text-base">
              Pick your county for local climate specifics, common repair issues, and our forensic
              protocols tuned to that region.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {sorted.map((c) => (
              <Link
                key={c.slug}
                href={`/roofing-nj/${c.slug}`}
                className="group bg-navy hover:bg-navy-light rounded-sm p-5 transition-colors"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="w-9 h-9 rounded-sm bg-gold text-navy font-extrabold flex items-center justify-center">
                    {c.county[0]}
                  </span>
                  <ArrowRight className="w-4 h-4 text-gold opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="text-lg font-extrabold text-white mb-1">{c.name}</h3>
                <p className="text-[11px] uppercase tracking-wider text-gold font-semibold">
                  {c.tagline.split(" ").slice(-4).join(" ")}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gold text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-navy mb-4">
            Free NJ Roofing Estimate — 48-Hour Turnaround
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link href="/contact" className="inline-flex items-center gap-2 bg-navy hover:bg-navy-light text-white px-8 py-3 rounded-sm font-semibold">
              Request Free Estimate <ArrowRight className="w-4 h-4" />
            </Link>
            <a href={`tel:${SITE_CONFIG.phoneRaw}`} className="inline-flex items-center gap-2 border-2 border-navy text-navy hover:bg-navy hover:text-white px-8 py-3 rounded-sm font-semibold">
              <Phone className="w-4 h-4" /> {SITE_CONFIG.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
