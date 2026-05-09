import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone, MapPin } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { SIDING_TOWNS, type SidingTown } from "@/data/siding-towns";
import { DECK_TOWNS, type DeckTown } from "@/data/deck-towns";
import { MASONRY_TOWNS, type MasonryTown } from "@/data/masonry-towns";
import { ROOFING_COUNTY_PAGES } from "@/data/roofing-counties";
import { SIDING_COUNTY_PAGES } from "@/data/siding-counties";
import { MASONRY_COUNTY_PAGES } from "@/data/masonry-counties";

export const metadata: Metadata = {
  title: `Service Areas — Siding & Decks Across NJ | ${SITE_CONFIG.companyName}`,
  description: `Siding replacement and deck installation local pages across every town we serve in New Jersey, organized by service.`,
  alternates: { canonical: `https://${SITE_CONFIG.domain}/areas` },
};

const COUNTY_ORDER = [
  "Bergen", "Essex", "Morris", "Monmouth", "Somerset", "Union",
  "Passaic", "Sussex", "Warren",
];

type BasicTown = { slug: string; name: string; zipCode: string; county: string };

function groupByCounty<T extends BasicTown>(towns: readonly T[]) {
  const map = new Map<string, T[]>();
  for (const t of towns) {
    const arr = map.get(t.county) ?? [];
    arr.push(t);
    map.set(t.county, arr);
  }
  for (const arr of map.values()) arr.sort((a, b) => a.name.localeCompare(b.name));
  const ordered: { county: string; towns: T[] }[] = [];
  for (const c of COUNTY_ORDER) {
    const arr = map.get(c);
    if (arr) ordered.push({ county: c, towns: arr });
  }
  for (const [c, arr] of map) {
    if (!COUNTY_ORDER.includes(c)) ordered.push({ county: c, towns: arr });
  }
  return ordered;
}

type ServiceBlockProps = {
  anchor: string;
  eyebrow: string;
  title: string;
  tagline: string;
  hubHref: string;
  townPathPrefix: string;
  accent: "gold" | "navy";
  groups: { county: string; towns: BasicTown[] }[];
};

function ServiceBlock({
  anchor,
  eyebrow,
  title,
  tagline,
  hubHref,
  townPathPrefix,
  accent,
  groups,
}: ServiceBlockProps) {
  const total = groups.reduce((s, g) => s + g.towns.length, 0);
  const badge = accent === "gold" ? "bg-gold text-navy" : "bg-navy text-white";

  return (
    <section id={anchor} className="py-16 sm:py-24 scroll-mt-40 border-b border-slate-100 last:border-0">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Service header */}
        <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10 pb-6 border-b-2 border-navy">
          <div>
            <span className={`inline-block text-[11px] font-bold uppercase tracking-[0.2em] ${badge} px-2 py-1 rounded-sm mb-3`}>
              {eyebrow}
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy tracking-tight leading-none">
              {title}
            </h2>
            <p className="text-slate-500 mt-3 max-w-xl text-sm sm:text-base leading-relaxed">
              {tagline}
            </p>
          </div>
          <div className="flex flex-col items-start sm:items-end gap-2 text-sm">
            <div className="flex gap-4">
              <div className="text-right">
                <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">Towns</p>
                <p className="text-2xl font-extrabold text-navy">{total}</p>
              </div>
              <div className="text-right">
                <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">Counties</p>
                <p className="text-2xl font-extrabold text-navy">{groups.length}</p>
              </div>
            </div>
            <Link
              href={hubHref}
              className="text-sm font-semibold text-navy hover:text-gold inline-flex items-center gap-1.5"
            >
              View full {title.toLowerCase()} hub <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </header>

        {/* Counties */}
        <div className="space-y-10">
          {groups.map((g) => (
            <div key={g.county}>
              <div className="flex items-baseline justify-between gap-4 mb-4">
                <h3 className="text-lg sm:text-xl font-extrabold text-navy tracking-tight">
                  {g.county} <span className="text-slate-300 font-semibold text-sm">County</span>
                </h3>
                <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
                  {g.towns.length} {g.towns.length === 1 ? "town" : "towns"}
                </span>
              </div>
              <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-1">
                {g.towns.map((t) => (
                  <Link
                    key={t.slug}
                    href={`${townPathPrefix}/${t.slug}`}
                    className="group flex items-center justify-between gap-2 py-2 border-b border-slate-100 text-sm text-slate-700 hover:text-navy transition-colors"
                  >
                    <span className="flex items-center gap-1.5 min-w-0">
                      <MapPin className="w-3 h-3 text-gold/60 shrink-0" />
                      <span className="truncate font-medium">{t.name}</span>
                      <span className="text-slate-300 text-[11px] font-mono shrink-0 hidden lg:inline">
                        {t.zipCode}
                      </span>
                    </span>
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 text-gold shrink-0 transition-opacity" />
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function AreasPage() {
  const baseUrl = `https://${SITE_CONFIG.domain}`;
  const sidingGroups = groupByCounty(SIDING_TOWNS as readonly SidingTown[]);
  const deckGroups = groupByCounty(DECK_TOWNS as readonly DeckTown[]);
  const masonryGroups = groupByCounty(MASONRY_TOWNS as readonly MasonryTown[]);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: SITE_CONFIG.companyName,
    url: `${baseUrl}/areas`,
    telephone: SITE_CONFIG.phone,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />

      {/* ── Hero ───────────────────────────────────────────────────────── */}
      <section className="bg-white border-b border-slate-200 pt-20 pb-14 sm:pt-28 sm:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 text-xs text-slate-400 uppercase tracking-wider">
              <li><Link href="/" className="hover:text-navy">Home</Link></li>
              <li aria-hidden="true" className="text-slate-300">/</li>
              <li className="text-navy font-semibold" aria-current="page">Service Areas</li>
            </ol>
          </nav>

          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center gap-2 text-gold font-semibold text-xs uppercase tracking-[0.15em] mb-5">
                <span className="w-8 h-[2px] bg-gold" />
                Coverage Map
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-navy leading-[1.05] tracking-tight">
                New Jersey<br />
                Service Areas
              </h1>
              <p className="text-base sm:text-lg text-slate-500 leading-relaxed mt-6 max-w-xl">
                Local landing pages organized by service. Pick the service you need,
                then your town.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
              {[
                { anchor: "roofing", label: "Roofing" },
                { anchor: "siding", label: "Siding" },
                { anchor: "decks", label: "Decks" },
                { anchor: "masonry", label: "Masonry" },
              ].map((s) => (
                <a
                  key={s.anchor}
                  href={`#${s.anchor}`}
                  className="group flex items-center justify-between gap-3 bg-navy hover:bg-navy-light text-white px-5 py-3 rounded-sm transition-colors"
                >
                  <span>
                    <span className="block text-[11px] uppercase tracking-wider text-gold font-semibold">Service</span>
                    <span className="block text-base font-extrabold">{s.label}</span>
                  </span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Roofing block (county-level, unlike the others) ────────────── */}
      <section id="roofing" className="py-16 sm:py-24 scroll-mt-40 border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10 pb-6 border-b-2 border-navy">
            <div>
              <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] bg-gold text-navy px-2 py-1 rounded-sm mb-3">
                Roofing
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy tracking-tight leading-none">
                NJ Roofing Service Areas
              </h2>
              <p className="text-slate-500 mt-3 max-w-xl text-sm sm:text-base leading-relaxed">
                GAF &amp; Owens Corning Authorized Installer. County-level landing pages tailored to the local climate and
                common failures of each region.
              </p>
            </div>
            <div className="flex flex-col items-start sm:items-end gap-2 text-sm">
              <div className="flex gap-4">
                <div className="text-right">
                  <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">Counties</p>
                  <p className="text-2xl font-extrabold text-navy">{ROOFING_COUNTY_PAGES.length}</p>
                </div>
              </div>
              <Link href="/roofing-nj" className="text-sm font-semibold text-navy hover:text-gold inline-flex items-center gap-1.5">
                View full roofing hub <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </header>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[...ROOFING_COUNTY_PAGES]
              .sort((a, b) => a.county.localeCompare(b.county))
              .map((c) => (
                <Link
                  key={c.slug}
                  href={`/roofing-nj/${c.slug}`}
                  className="group flex items-center justify-between gap-3 border border-slate-200 hover:border-navy hover:bg-off-white px-4 py-3 rounded-sm transition-colors"
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <MapPin className="w-3.5 h-3.5 text-gold shrink-0" />
                    <span className="font-semibold text-navy text-sm truncate">{c.name}</span>
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-gold shrink-0 transition-colors" />
                </Link>
              ))}
          </div>
        </div>
      </section>

      {/* ── Siding counties ─────────────────────────────────────────────── */}
      <section id="siding-counties" className="py-16 sm:py-24 scroll-mt-40 border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10 pb-6 border-b-2 border-navy">
            <div>
              <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] bg-gold text-navy px-2 py-1 rounded-sm mb-3">
                Siding · Counties
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy tracking-tight leading-none">
                NJ Siding County Landing Pages
              </h2>
              <p className="text-slate-500 mt-3 max-w-xl text-sm sm:text-base leading-relaxed">
                Climate-specific county pages. Forensic repair tables, local zoning awareness, and 2026-code
                engineering per county.
              </p>
            </div>
            <div className="flex flex-col items-start sm:items-end gap-2 text-sm">
              <div className="text-right">
                <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">Counties</p>
                <p className="text-2xl font-extrabold text-navy">{SIDING_COUNTY_PAGES.length}</p>
              </div>
              <Link href="/siding-nj" className="text-sm font-semibold text-navy hover:text-gold inline-flex items-center gap-1.5">
                View full siding hub <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </header>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[...SIDING_COUNTY_PAGES]
              .sort((a, b) => a.county.localeCompare(b.county))
              .map((c) => (
                <Link
                  key={c.slug}
                  href={`/siding-nj/counties/${c.slug}`}
                  className="group flex items-center justify-between gap-3 border border-slate-200 hover:border-navy hover:bg-off-white px-4 py-3 rounded-sm transition-colors"
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <MapPin className="w-3.5 h-3.5 text-gold shrink-0" />
                    <span className="font-semibold text-navy text-sm truncate">{c.name}</span>
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-gold shrink-0 transition-colors" />
                </Link>
              ))}
          </div>
        </div>
      </section>

      {/* ── Siding towns block ─────────────────────────────────────────── */}
      <ServiceBlock
        anchor="siding"
        eyebrow="Siding · Towns"
        title="NJ Siding Town Pages"
        tagline="James Hardie® Preferred installer. Every town below has a dedicated siding replacement and leak-repair landing page."
        hubHref="/siding-nj"
        townPathPrefix="/siding-nj"
        accent="gold"
        groups={sidingGroups}
      />

      {/* ── Decks block ────────────────────────────────────────────────── */}
      <ServiceBlock
        anchor="decks"
        eyebrow="Decks"
        title="NJ Deck Service Areas"
        tagline="Trex TrexPro® Platinum. Every town below has a dedicated deck-installation and structural-replacement landing page."
        hubHref="/decks-nj"
        townPathPrefix="/decks-nj"
        accent="navy"
        groups={deckGroups}
      />

      {/* ── Masonry counties ────────────────────────────────────────────── */}
      <section id="masonry-counties" className="py-16 sm:py-24 scroll-mt-40 border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10 pb-6 border-b-2 border-navy">
            <div>
              <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] bg-gold text-navy px-2 py-1 rounded-sm mb-3">
                Masonry · Counties
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy tracking-tight leading-none">
                NJ Masonry County Landing Pages
              </h2>
              <p className="text-slate-500 mt-3 max-w-xl text-sm sm:text-base leading-relaxed">
                Chimney &amp; structural masonry + paver driveways &amp; custom steps — engineered county
                by county with 2026 protocols.
              </p>
            </div>
            <div className="flex flex-col items-start sm:items-end gap-2 text-sm">
              <div className="text-right">
                <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">Counties</p>
                <p className="text-2xl font-extrabold text-navy">{MASONRY_COUNTY_PAGES.length}</p>
              </div>
              <Link href="/masonry-nj" className="text-sm font-semibold text-navy hover:text-gold inline-flex items-center gap-1.5">
                View full masonry hub <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </header>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[...MASONRY_COUNTY_PAGES]
              .sort((a, b) => a.county.localeCompare(b.county))
              .map((c) => (
                <Link
                  key={c.slug}
                  href={`/masonry-nj/counties/${c.slug}`}
                  className="group flex items-center justify-between gap-3 border border-slate-200 hover:border-navy hover:bg-off-white px-4 py-3 rounded-sm transition-colors"
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <MapPin className="w-3.5 h-3.5 text-gold shrink-0" />
                    <span className="font-semibold text-navy text-sm truncate">{c.name}</span>
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-gold shrink-0 transition-colors" />
                </Link>
              ))}
          </div>
        </div>
      </section>

      {/* ── Masonry towns block ────────────────────────────────────────── */}
      <ServiceBlock
        anchor="masonry"
        eyebrow="Masonry · Towns"
        title="NJ Masonry Town Pages"
        tagline="CSIA-certified chimney restoration, Techo-Bloc, Cambridge & Belgard paver installation. Every town below has its own masonry landing page."
        hubHref="/masonry-nj"
        townPathPrefix="/masonry-nj"
        accent="gold"
        groups={masonryGroups}
      />

      {/* ── CTA ────────────────────────────────────────────────────────── */}
      <section className="py-14 sm:py-20 bg-navy">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
            Don&apos;t see your town?
          </h2>
          <p className="text-slate-300 mb-8 max-w-xl mx-auto text-sm sm:text-base">
            We serve across New Jersey. Call for a free estimate — coverage extends
            beyond the listed towns.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-gold hover:bg-gold-dark text-navy px-8 py-3 rounded-sm font-bold"
            >
              Request Free Estimate <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={`tel:${SITE_CONFIG.phoneRaw}`}
              className="inline-flex items-center gap-2 border border-white/20 hover:border-white text-white px-8 py-3 rounded-sm font-semibold"
            >
              <Phone className="w-4 h-4" /> {SITE_CONFIG.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
