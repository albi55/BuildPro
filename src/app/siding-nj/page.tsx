import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MapPin, Phone, CheckCircle } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { SIDING_TOWNS, type SidingTown } from "@/data/siding-towns";
import { SIDING_IMAGES } from "@/data/siding-images";
import QuickEstimateForm from "@/components/QuickEstimateForm";
import HeroBackground from "@/components/HeroBackground";

export const metadata: Metadata = {
  title: `NJ Siding Contractor — Replacement & Leak Repair | ${SITE_CONFIG.companyName}`,
  description: `Elite siding replacement and precision leak repair across ${SIDING_TOWNS.length}+ New Jersey towns in 6 counties. James Hardie® Preferred, CertainTeed® and Norandex™ specialists. 25-year warranty.`,
  alternates: { canonical: `https://${SITE_CONFIG.domain}/siding-nj` },
  openGraph: {
    title: `NJ Siding Contractor | ${SITE_CONFIG.companyName}`,
    description: `Serving ${SIDING_TOWNS.length}+ NJ towns across 6 counties. James Hardie® Preferred. ${SITE_CONFIG.googleRating}★ rating.`,
    url: `https://${SITE_CONFIG.domain}/siding-nj`,
    type: "website",
  },
};

// Display order for counties.
const COUNTY_ORDER = ["Bergen", "Essex", "Morris", "Monmouth", "Somerset", "Union"];

const COUNTY_BLURB: Record<string, string> = {
  Bergen:   "From Alpine and Saddle River estates to Ridgewood colonials and Fort Lee high-rise homes.",
  Essex:    "Historic Montclair brownstones, Short Hills Tudors, and Livingston family homes.",
  Morris:   "Morristown Victorians, Parsippany mid-century homes, and Chatham custom builds.",
  Monmouth: "Shore homes from Asbury Park to Spring Lake plus inland estates in Holmdel and Colts Neck.",
  Somerset: "Luxury estates in Bernardsville and Basking Ridge, colonials across Bridgewater.",
  Union:    "Westfield Craftsman bungalows, Summit estates, and Cranford historic districts.",
};

function groupByCounty(towns: readonly SidingTown[]) {
  const map = new Map<string, SidingTown[]>();
  for (const t of towns) {
    const arr = map.get(t.county) ?? [];
    arr.push(t);
    map.set(t.county, arr);
  }
  const ordered: { county: string; towns: SidingTown[] }[] = [];
  for (const c of COUNTY_ORDER) {
    const arr = map.get(c);
    if (arr) ordered.push({ county: c, towns: [...arr].sort((a, b) => a.name.localeCompare(b.name)) });
  }
  for (const [c, arr] of map) {
    if (!COUNTY_ORDER.includes(c)) {
      ordered.push({ county: c, towns: [...arr].sort((a, b) => a.name.localeCompare(b.name)) });
    }
  }
  return ordered;
}

export default function SidingHubPage() {
  const baseUrl = `https://${SITE_CONFIG.domain}`;
  const groups = groupByCounty(SIDING_TOWNS);
  const totalTowns = SIDING_TOWNS.length;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Siding Replacement & Leak Repair — New Jersey",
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
    areaServed: SIDING_TOWNS.map((t) => ({
      "@type": "City",
      name: `${t.name}, New Jersey`,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />

      {/* ── Hero ───────────────────────────────────────────────────────────── */}
      <section className="bg-navy pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-36 lg:pb-24 relative overflow-hidden">
        <HeroBackground images={SIDING_IMAGES} />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[140px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue/10 rounded-full blur-[120px]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-2 text-sm text-slate-400">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true" className="text-slate-600">/</li>
              <li className="text-gold" aria-current="page">Service Areas</li>
            </ol>
          </nav>

          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-7">
              <span className="inline-block text-gold font-semibold text-xs uppercase tracking-wider mb-4">
                Service Areas — New Jersey
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-4">
                Elite Siding Replacement &<br />
                <span className="text-gold">Precision Leak Repair</span>
              </h1>
              <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed mb-6">
                BuildPro-NJ is the Gold Standard in moisture protection and exterior performance
                across <strong className="text-white">{totalTowns} New Jersey towns</strong> in{" "}
                <strong className="text-white">{groups.length} counties</strong>. James Hardie® Fiber Cement,
                CertainTeed® Vinyl, and Norandex™ Insulated systems — engineered, installed, and guaranteed
                for the next half-century.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 mt-8">
                <Link href="#counties" className="inline-flex items-center justify-center gap-2 bg-gold hover:bg-gold-dark text-navy px-6 py-3 rounded-sm font-bold text-sm">
                  Find Your Town <ArrowRight className="w-4 h-4" />
                </Link>
                <a href={`tel:${SITE_CONFIG.phoneRaw}`} className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-sm font-semibold text-sm">
                  <Phone className="w-4 h-4" />
                  {SITE_CONFIG.phone}
                </a>
              </div>
            </div>
            <div className="lg:col-span-5">
              <QuickEstimateForm serviceTitle="NJ Siding" />
            </div>
          </div>
        </div>
      </section>

      {/* ── County quick-nav ───────────────────────────────────────────────── */}
      <section className="py-8 bg-white border-b border-slate-100 sticky top-[72px] z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <span className="text-sm font-semibold text-slate-500 mr-2">Jump to:</span>
            {groups.map((g) => (
              <a
                key={g.county}
                href={`#${g.county.toLowerCase()}`}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-navy bg-off-white hover:bg-gold hover:text-navy border border-slate-200 px-3 py-1.5 rounded-sm transition-colors"
              >
                {g.county} County
                <span className="text-slate-400 group-hover:text-navy">·</span>
                <span className="text-slate-500">{g.towns.length}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── Materials overview ─────────────────────────────────────────────── */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-gold font-semibold text-sm uppercase tracking-wider">The Materials We Trust</span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-navy mt-2">
              Armor-Grade Siding Systems
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              { title: "James Hardie® Fiber Cement", text: "Non-combustible, rot-resistant. HardiePlank®, Artisan®, and Aspyre Collection specialists. HZ5® engineered for the Northeast." },
              { title: "CertainTeed® Vinyl & Polymer", text: "Monogram® lap siding and Cedar Impressions® polymer shakes tested for 180-mph wind loads with color-clear durability." },
              { title: "Norandex™ Insulated Siding", text: "eXtreme Series and Sagebrush® systems — high-R-value thermal blanket, acoustic insulation, maintenance-free finish." },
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

      {/* ── Photo gallery ──────────────────────────────────────────────────── */}
      <section className="py-12 sm:py-16 bg-off-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-gold font-semibold text-sm uppercase tracking-wider">Recent Work</span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-navy mt-2">
              NJ Siding Projects
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {SIDING_IMAGES.map((img) => (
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

      {/* ── Counties & Towns ───────────────────────────────────────────────── */}
      <section id="counties" className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-gold font-semibold text-sm uppercase tracking-wider">Coverage Map</span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-navy mt-2 mb-3">
              New Jersey Towns We Serve
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-sm sm:text-base">
              {totalTowns} dedicated town pages across {groups.length} counties. Click your town for local
              siding systems, leak-repair protocols, and landmarks we serve.
            </p>
          </div>

          <div className="space-y-10">
            {groups.map((g) => (
              <div
                key={g.county}
                id={g.county.toLowerCase()}
                className="scroll-mt-40"
              >
                {/* County header card */}
                <div className="bg-navy rounded-sm overflow-hidden">
                  <div className="px-5 sm:px-7 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-white/10">
                    <div className="flex items-center gap-3">
                      <span className="w-11 h-11 rounded-sm bg-gold text-navy font-extrabold flex items-center justify-center text-lg">
                        {g.county[0]}
                      </span>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-extrabold text-white leading-none">
                          {g.county} County
                        </h3>
                        <p className="text-slate-400 text-xs mt-1">
                          {g.towns.length} dedicated siding pages
                        </p>
                      </div>
                    </div>
                    {COUNTY_BLURB[g.county] && (
                      <p className="text-slate-300 text-sm max-w-md sm:text-right">
                        {COUNTY_BLURB[g.county]}
                      </p>
                    )}
                  </div>

                  {/* Town grid */}
                  <div className="bg-white p-5 sm:p-6">
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-4 gap-y-1.5">
                      {g.towns.map((t) => (
                        <Link
                          key={t.slug}
                          href={`/siding-nj/${t.slug}`}
                          className="group text-sm text-slate-700 hover:text-navy py-2 px-2 -mx-2 rounded-sm hover:bg-off-white transition-colors flex items-center justify-between"
                        >
                          <span className="flex items-center gap-2 min-w-0">
                            <MapPin className="w-3.5 h-3.5 text-gold/70 shrink-0" />
                            <span className="truncate">{t.name}</span>
                            <span className="text-slate-400 text-[11px] shrink-0 hidden lg:inline">
                              {t.zipCode}
                            </span>
                          </span>
                          <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-gold shrink-0 transition-opacity" />
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ────────────────────────────────────────────────────────────── */}
      <section className="py-16 bg-gold text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-navy mb-4">
            Free NJ Siding Estimates — 48-Hour Turnaround
          </h2>
          <p className="text-navy/70 mb-8 max-w-xl mx-auto text-sm sm:text-base">
            Owned by Max — 40 years of Italian construction craftsmanship, applied to every siding panel across New Jersey.
          </p>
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
