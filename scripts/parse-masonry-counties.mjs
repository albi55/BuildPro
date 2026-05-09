// One-off parser — reads masonry-landing.txt (from "Masonry landing page build pro.pdf")
// and emits src/data/masonry-counties.ts.
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const INPUT = path.join(ROOT, "masonry-landing.txt");
const OUTPUT = path.join(ROOT, "src/data/masonry-counties.ts");

const raw = readFileSync(INPUT, "utf8")
  .replace(/\r\n?/g, "\n")
  .replace(/\f/g, "\n");

const cleanInline = (s) =>
  s
    .replace(/\uFFFD/g, "®")
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/--/g, "—");

const clean = (s) => cleanInline(s).replace(/\s+/g, " ").trim();
const slugify = (s) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const pageStartRe =
  /Build Pro Construction:\s*(?:The\s+)?([A-Z][a-zA-Z]+)\s*\n?\s*County(?:'s)?\s+Authority in Custom Masonry/g;

const matches = [...raw.matchAll(pageStartRe)];
const pages = [];
for (let i = 0; i < matches.length; i++) {
  const m = matches[i];
  const start = m.index;
  const end = i + 1 < matches.length ? matches[i + 1].index : raw.length;
  pages.push({ county: m[1], chunk: raw.slice(start, end) });
}

function extractBulletsBetween(chunk, startRe, stopRe) {
  const sm = chunk.match(startRe);
  if (!sm) return [];
  const sliced = chunk.slice(sm.index + sm[0].length);
  const em = stopRe ? sliced.match(stopRe) : null;
  const body = em ? sliced.slice(0, em.index) : sliced;

  const bullets = [];
  let current = null;
  const flush = () => {
    if (current) bullets.push({ label: clean(current.label), text: clean(current.text) });
    current = null;
  };
  for (const line of body.split("\n")) {
    const m = line.match(/^[ \t]+([A-Z0-9][^:\n]{2,100}?):\s*(.*)$/);
    if (m) {
      flush();
      current = { label: cleanInline(m[1]).trim(), text: cleanInline(m[2]).trim() };
    } else if (current && line.trim()) {
      current.text = (current.text + " " + cleanInline(line.trim())).trim();
    } else if (current && !line.trim() && current.text) {
      flush();
    }
  }
  flush();
  return bullets.filter((b) => b.text.length > 5);
}

function extractIssueTable(chunk) {
  const hm = chunk.match(/We Solve Common [^:\n]*Masonry Issues:?\s*\n/);
  if (!hm) return [];
  const after = chunk.slice(hm.index + hm[0].length);
  const stopMatch = after.match(/\n(Why [A-Z]|Secure Your|Protect Your|Request )/);
  const body = stopMatch ? after.slice(0, stopMatch.index) : after;

  const rows = [];
  let current = null;
  const rowStartRe = /^([A-Z][A-Za-z&\/\s]{2,40}?)\s{2,}(\S.*)$/;
  for (const rawLine of body.split("\n")) {
    const line = rawLine.trimEnd();
    if (!line.trim()) continue;
    if (/Our Forensic Solution/i.test(line) || /^Problem\b/i.test(line)) continue;
    const m = line.match(rowStartRe);
    if (m) {
      if (current) rows.push(current);
      current = { issue: cleanInline(m[1]).trim(), solution: cleanInline(m[2]).trim() };
    } else if (current) {
      current.solution = (current.solution + " " + cleanInline(line.trim())).trim();
    }
  }
  if (current) rows.push(current);

  return rows
    .map((r) => ({ issue: clean(r.issue), solution: clean(r.solution) }))
    .filter((r) => r.issue && r.solution.length > 5);
}

// Paragraph between two headings (e.g., section heading → bullets)
function paragraphBetween(chunk, startRe, stopRe) {
  const sm = chunk.match(startRe);
  if (!sm) return "";
  const after = chunk.slice(sm.index + sm[0].length);
  const em = stopRe ? after.match(stopRe) : null;
  const body = em ? after.slice(0, em.index) : after;
  const lines = body.split("\n");
  const buf = [];
  for (const l of lines) {
    const t = l.trim();
    if (/^[ \t]+[A-Z0-9][^:\n]{2,100}?:/.test(l)) break;
    if (!t) {
      if (buf.length) break;
      continue;
    }
    buf.push(t);
  }
  return clean(buf.join(" "));
}

const counties = [];
for (const page of pages) {
  const county = page.county;
  const chunk = page.chunk;

  const tagline = `The ${county} County Authority in Custom Masonry & Hardscaping`;

  // Intro
  let intro = "";
  const introMatch = chunk.match(/Hardscaping\s*\n([\s\S]*?)\n\s*High-Performance Chimney/);
  if (introMatch) intro = clean(introMatch[1]);

  // Section 1: Chimney & Structural
  const chimneyIntro = paragraphBetween(
    chunk,
    /High-Performance Chimney & Structural Masonry in[\s\S]*?County/,
    /Our 2026 Structural Protocol:/,
  );
  const chimneyBullets = extractBulletsBetween(
    chunk,
    /Our 2026 Structural Protocol:\s*\n/,
    /Precision Pavers & Custom Steps/,
  );

  // Section 2: Pavers & Steps
  const pavingIntro = paragraphBetween(
    chunk,
    /Precision Pavers & Custom Steps in[\s\S]*?County/,
    /Our 2026 Hardscaping Standards:/,
  );
  const pavingBullets = extractBulletsBetween(
    chunk,
    /Our 2026 Hardscaping Standards:\s*\n/,
    /Expert Masonry Repair/,
  );

  // Repair table
  const repairIntro = paragraphBetween(
    chunk,
    /Expert Masonry Repair:[^\n]*\n/,
    /We Solve Common/,
  );
  const repairTable = extractIssueTable(chunk);

  // Why Trust
  const whyBullets = extractBulletsBetween(
    chunk,
    /Why [A-Za-z ]+ Homeowners Trusts? Build Pro[^\n]*\n/,
    /(Secure Your |Protect Your |Request )/,
  );
  let whyHighlight = "";
  const whyHeader = chunk.match(/Why [A-Za-z ]+ Homeowners Trusts? Build Pro[^\n]*\n/);
  if (whyHeader) {
    const afterHeader = chunk.slice(whyHeader.index + whyHeader[0].length);
    const buf = [];
    for (const pl of afterHeader.split("\n")) {
      const t = pl.trim();
      if (/^[ \t]+[A-Z0-9][^:\n]{2,100}?:/.test(pl)) break;
      if (!t) {
        if (buf.length) break;
        continue;
      }
      buf.push(t);
    }
    whyHighlight = clean(buf.join(" "));
  }

  // CTA
  const ctaHeadMatch = chunk.match(/(Secure Your [^\n]*Today|Protect Your [^\n]*Today)/);
  const ctaHeading = ctaHeadMatch
    ? clean(ctaHeadMatch[1])
    : `Secure Your ${county} County Masonry Investment Today`;
  const ctaButtonMatch = chunk.match(/(Request Your Free [^\n]*)/);
  const ctaButton = ctaButtonMatch
    ? clean(ctaButtonMatch[1])
    : `Request Your Free ${county} County Masonry Assessment`;

  counties.push({
    slug: slugify(`${county}-county`),
    county,
    name: `${county} County`,
    tagline,
    intro,
    chimney: {
      heading: `High-Performance Chimney & Structural Masonry in ${county} County`,
      intro: chimneyIntro,
      bullets: chimneyBullets,
    },
    paving: {
      heading: `Precision Pavers & Custom Steps in ${county} County`,
      intro: pavingIntro,
      bullets: pavingBullets,
    },
    repair: {
      heading: `Expert Masonry Repair: ${county} County Structural Defense`,
      intro: repairIntro,
      table: repairTable,
    },
    whyTrust: {
      heading: `Why ${county} County Homeowners Trust Build Pro`,
      highlight: whyHighlight,
      bullets: whyBullets,
    },
    cta: { heading: ctaHeading, button: ctaButton },
  });
}

const header = `// Auto-generated from "Masonry landing page build pro.pdf" by scripts/parse-masonry-counties.mjs
// ${counties.length} NJ masonry county landing pages.

export interface MasonryCountyBullet {
  readonly label: string;
  readonly text: string;
}

export interface MasonryCountyIssueRow {
  readonly issue: string;
  readonly solution: string;
}

export interface MasonryCountySection {
  readonly heading: string;
  readonly intro: string;
  readonly bullets: readonly MasonryCountyBullet[];
}

export interface MasonryCountyPage {
  readonly slug: string;
  readonly county: string;
  readonly name: string;
  readonly tagline: string;
  readonly intro: string;
  readonly chimney: MasonryCountySection;
  readonly paving: MasonryCountySection;
  readonly repair: {
    readonly heading: string;
    readonly intro: string;
    readonly table: readonly MasonryCountyIssueRow[];
  };
  readonly whyTrust: {
    readonly heading: string;
    readonly highlight: string;
    readonly bullets: readonly MasonryCountyBullet[];
  };
  readonly cta: {
    readonly heading: string;
    readonly button: string;
  };
}

export const MASONRY_COUNTY_PAGES: readonly MasonryCountyPage[] = ${JSON.stringify(counties, null, 2)} as const;

export const MASONRY_COUNTY_BY_SLUG = new Map<string, MasonryCountyPage>(
  MASONRY_COUNTY_PAGES.map((c) => [c.slug, c]),
);
`;

writeFileSync(OUTPUT, header, "utf8");
console.log(`Parsed ${counties.length} masonry county pages → ${OUTPUT}`);
for (const c of counties) {
  console.log(
    `  ${c.county}: chimney ${c.chimney.bullets.length} · paving ${c.paving.bullets.length} · issues ${c.repair.table.length} · why ${c.whyTrust.bullets.length}`,
  );
}
