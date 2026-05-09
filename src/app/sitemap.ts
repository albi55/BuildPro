import type { MetadataRoute } from "next";
import { SERVICES, SITE_CONFIG } from "@/lib/constants";
import { ROOFING_COUNTIES, ROOFING_SERVICES } from "@/data/residential-roofing";
import { SIDING_TOWNS } from "@/data/siding-towns";
import { DECK_TOWNS } from "@/data/deck-towns";
import { MASONRY_TOWNS } from "@/data/masonry-towns";
import { ROOFING_COUNTY_PAGES } from "@/data/roofing-counties";
import { SIDING_COUNTY_PAGES } from "@/data/siding-counties";
import { MASONRY_COUNTY_PAGES } from "@/data/masonry-counties";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = `https://${SITE_CONFIG.domain}`;

  const staticPages = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 1 },
    { url: `${baseUrl}/about`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.8 },
    { url: `${baseUrl}/services`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.9 },
    { url: `${baseUrl}/portfolio`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.7 },
    { url: `${baseUrl}/areas`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.9 },
    { url: `${baseUrl}/faq`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6 },
    { url: `${baseUrl}/contact`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.8 },
  ];

  const servicePages = SERVICES.map((s) => ({
    url: `${baseUrl}/services/${s.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  // ── Residential Roofing NJ SEO pages ──────────────────────────────────────
  const roofingHub = {
    url: `${baseUrl}/residential-roofing-nj`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.9,
  };

  const countyHubs = ROOFING_COUNTIES.map((c) => ({
    url: `${baseUrl}/residential-roofing-nj/${c.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const countyServicePages = ROOFING_COUNTIES.flatMap((c) =>
    ROOFING_SERVICES.map((s) => ({
      url: `${baseUrl}/residential-roofing-nj/${c.slug}/${s.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }))
  );

  const sidingHub = {
    url: `${baseUrl}/siding-nj`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.9,
  };

  const sidingTownPages = SIDING_TOWNS.map((t) => ({
    url: `${baseUrl}/siding-nj/${t.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const decksHub = {
    url: `${baseUrl}/decks-nj`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.9,
  };

  const deckTownPages = DECK_TOWNS.map((t) => ({
    url: `${baseUrl}/decks-nj/${t.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const masonryHub = {
    url: `${baseUrl}/masonry-nj`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.9,
  };

  const masonryTownPages = MASONRY_TOWNS.map((t) => ({
    url: `${baseUrl}/masonry-nj/${t.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const roofingNjHub = {
    url: `${baseUrl}/roofing-nj`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.9,
  };

  const roofingCountyPages = ROOFING_COUNTY_PAGES.map((c) => ({
    url: `${baseUrl}/roofing-nj/${c.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const sidingCountyPages = SIDING_COUNTY_PAGES.map((c) => ({
    url: `${baseUrl}/siding-nj/counties/${c.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const masonryCountyHubPages = MASONRY_COUNTY_PAGES.map((c) => ({
    url: `${baseUrl}/masonry-nj/counties/${c.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [
    ...staticPages,
    ...servicePages,
    roofingHub,
    ...countyHubs,
    ...countyServicePages,
    sidingHub,
    ...sidingTownPages,
    ...sidingCountyPages,
    decksHub,
    ...deckTownPages,
    masonryHub,
    ...masonryTownPages,
    ...masonryCountyHubPages,
    roofingNjHub,
    ...roofingCountyPages,
  ];
}
