import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/constants";
import { SIDING_TOWNS } from "@/data/siding-towns";
import { DECK_TOWNS } from "@/data/deck-towns";
import { MASONRY_TOWNS } from "@/data/masonry-towns";
import { ROOFING_COUNTY_PAGES } from "@/data/roofing-counties";
import { SIDING_COUNTY_PAGES } from "@/data/siding-counties";
import { MASONRY_COUNTY_PAGES } from "@/data/masonry-counties";
import { ROOFING_COUNTIES, ROOFING_SERVICES } from "@/data/residential-roofing";

export const metadata: Metadata = {
  title: `Ads Links — Landing Page Index | ${SITE_CONFIG.companyName}`,
  description: `Complete index of every ad-ready landing page on ${SITE_CONFIG.domain}. Grouped by service for campaign setup.`,
  robots: { index: false, follow: false },
  alternates: { canonical: `https://${SITE_CONFIG.domain}/ads-links` },
};

type LinkRow = { href: string; label: string };

export default function AdsLinksPage() {
  const baseUrl = `https://${SITE_CONFIG.domain}`;

  const roofingCounty: LinkRow[] = [...ROOFING_COUNTY_PAGES]
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((c) => ({ href: `/roofing-nj/${c.slug}`, label: c.name }));

  const residentialRoofingHub: LinkRow[] = [
    { href: "/residential-roofing-nj", label: "Residential Roofing NJ (Main Hub)" },
  ];
  const residentialRoofingCounties: LinkRow[] = [...ROOFING_COUNTIES]
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((c) => ({
      href: `/residential-roofing-nj/${c.slug}`,
      label: `${c.name} — Residential Roofing`,
    }));
  const residentialRoofingCountyServices: LinkRow[] = ROOFING_COUNTIES.flatMap((c) =>
    ROOFING_SERVICES.map((s) => ({
      href: `/residential-roofing-nj/${c.slug}/${s.slug}`,
      label: `${c.name} — ${s.shortTitle}`,
    })),
  ).sort((a, b) => a.label.localeCompare(b.label));

  const siding: LinkRow[] = [...SIDING_TOWNS]
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((t) => ({ href: `/siding-nj/${t.slug}`, label: `${t.name}, NJ ${t.zipCode}` }));

  const sidingCounty: LinkRow[] = [...SIDING_COUNTY_PAGES]
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((c) => ({ href: `/siding-nj/counties/${c.slug}`, label: c.name }));

  const decks: LinkRow[] = [...DECK_TOWNS]
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((t) => ({ href: `/decks-nj/${t.slug}`, label: `${t.name}, NJ ${t.zipCode}` }));

  const masonry: LinkRow[] = [...MASONRY_TOWNS]
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((t) => ({ href: `/masonry-nj/${t.slug}`, label: `${t.name}, NJ ${t.zipCode}` }));

  const masonryCounty: LinkRow[] = [...MASONRY_COUNTY_PAGES]
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((c) => ({ href: `/masonry-nj/counties/${c.slug}`, label: c.name }));

  const sections: { title: string; slug: string; hub?: string; items: LinkRow[] }[] = [
    { title: "Roofing — Counties (8)", slug: "roofing", hub: "/roofing-nj", items: roofingCounty },
    {
      title: `Residential Roofing — County & Service Pages (${residentialRoofingHub.length + residentialRoofingCounties.length + residentialRoofingCountyServices.length})`,
      slug: "residential-roofing",
      hub: "/residential-roofing-nj",
      items: [...residentialRoofingHub, ...residentialRoofingCounties, ...residentialRoofingCountyServices],
    },
    { title: `Siding — Counties (${sidingCounty.length})`, slug: "siding-county", hub: "/siding-nj", items: sidingCounty },
    { title: `Siding — Towns (${siding.length})`, slug: "siding", hub: "/siding-nj", items: siding },
    { title: `Decks — Towns (${decks.length})`, slug: "decks", hub: "/decks-nj", items: decks },
    { title: `Masonry — Counties (${masonryCounty.length})`, slug: "masonry-county", hub: "/masonry-nj", items: masonryCounty },
    { title: `Masonry — Towns (${masonry.length})`, slug: "masonry", hub: "/masonry-nj", items: masonry },
  ];

  const totalLinks = sections.reduce((s, g) => s + g.items.length, 0);

  return (
    <>
      <section className="bg-white border-b border-slate-200 pt-20 pb-10 sm:pt-24 sm:pb-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.2em] text-gold mb-3">
            Internal — Campaign Index
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy tracking-tight">
            Ads Landing Page Links
          </h1>
          <p className="text-slate-500 mt-4 max-w-2xl text-sm sm:text-base leading-relaxed">
            Complete index of every ad-ready landing page on <strong className="text-navy">{SITE_CONFIG.domain}</strong>.
            Grouped by service. <strong className="text-navy">{totalLinks}</strong> links across{" "}
            <strong className="text-navy">{sections.length}</strong> services. This page is{" "}
            <code className="bg-off-white px-1.5 py-0.5 rounded text-[11px] border border-slate-200">noindex, nofollow</code>{" "}
            — safe to share internally.
          </p>

          <nav className="mt-6 flex flex-wrap gap-3 text-[13px]">
            {sections.map((s) => (
              <a
                key={s.slug}
                href={`#${s.slug}`}
                className="inline-flex items-center gap-1 text-navy font-semibold border border-slate-200 hover:border-navy hover:bg-off-white px-3 py-1.5 rounded-sm transition-colors"
              >
                {s.title}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {sections.map((section) => (
        <section
          key={section.slug}
          id={section.slug}
          className="py-12 sm:py-16 bg-white border-b border-slate-100 scroll-mt-24"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between gap-4 mb-6 pb-3 border-b-2 border-navy">
              <h2 className="text-xl sm:text-2xl font-extrabold text-navy tracking-tight">
                {section.title}
              </h2>
              {section.hub && (
                <Link
                  href={section.hub}
                  className="text-xs sm:text-sm font-semibold text-navy hover:text-gold"
                >
                  Hub →
                </Link>
              )}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-[13px]">
                <thead>
                  <tr className="text-[11px] uppercase tracking-wider text-slate-400">
                    <th className="text-left py-2 pr-4 font-semibold w-12">#</th>
                    <th className="text-left py-2 pr-4 font-semibold">Label</th>
                    <th className="text-left py-2 font-semibold">URL</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {section.items.map((row, i) => (
                    <tr key={row.href} className="hover:bg-off-white">
                      <td className="py-2 pr-4 text-slate-400 font-mono text-[12px]">{i + 1}</td>
                      <td className="py-2 pr-4 font-semibold text-navy">{row.label}</td>
                      <td className="py-2">
                        <Link
                          href={row.href}
                          className="text-slate-500 hover:text-gold font-mono text-[12px] break-all"
                        >
                          {baseUrl}
                          {row.href}
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      ))}

      <section className="py-10 bg-off-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-xs text-slate-400">
          <p>
            Total of <strong className="text-navy">{totalLinks}</strong> landing page URLs. Copy/paste-ready
            for Google Ads, Facebook Ads, or email campaigns.
          </p>
        </div>
      </section>
    </>
  );
}
