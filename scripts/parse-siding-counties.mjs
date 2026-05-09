// One-off parser — reads siding-landing.txt (from "siding landing page.pdf")
// and emits src/data/siding-counties.ts.
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const INPUT = path.join(ROOT, "siding-landing.txt");
const OUTPUT = path.join(ROOT, "src/data/siding-counties.ts");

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
  /Build Pro Construction:\s*(?:The\s+)?([A-Z][a-zA-Z]+)\s*\n?\s*County(?:'s)?\s+Standard in Siding/g;

const matches = [...raw.matchAll(pageStartRe)];
const pages = [];
for (let i = 0; i < matches.length; i++) {
  const m = matches[i];
  const start = m.index;
  const end = i + 1 < matches.length ? matches[i + 1].index : raw.length;
  pages.push({ county: m[1], chunk: raw.slice(start, end) });
}

function isLikelyHeading(line) {
  if (!line || line.startsWith(" ") || line.startsWith("\t")) return false;
  const t = line.trim();
  if (!t || t.length < 4 || t.length > 100) return false;
  if (/[.!?]$/.test(t)) return false;
  if (/^(Build Pro Construction|Call:|Visit:|Online:|Problem\b|Issue\b|Service\b|Common |How would |Since |Shall |Ready |Secure |Request |Arm |Protect|Schedule |We Solve)/i.test(t)) return false;
  if (!/^[A-Z]/.test(t)) return false;
  return true;
}

function extractBullets(chunk, startRe, stopRe) {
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
    const m = line.match(/^[ \t]+([A-Z][^:\n]{2,100}?):\s*(.*)$/);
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
  const hm = chunk.match(/We Solve Common [^:\n]*Siding Issues:?\s*\n/);
  if (!hm) return [];
  const after = chunk.slice(hm.index + hm[0].length);
  const stopMatch = after.match(/\n(Why [A-Z]|Protect Your|Ready |Request )/);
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

const counties = [];
for (const page of pages) {
  const county = page.county;
  const chunk = page.chunk;

  const tagline = `The ${county} County Standard in Siding & Exterior Armor`;

  let intro = "";
  const lines = chunk.split("\n");
  let i = 0;
  while (i < lines.length) {
    if (/Armor$/.test(lines[i].trim())) { i++; break; }
    i++;
  }
  const introLines = [];
  while (i < lines.length) {
    const t = lines[i].trim();
    if (!t) {
      if (introLines.length) break;
      i++;
      continue;
    }
    if (isLikelyHeading(lines[i])) break;
    introLines.push(t);
    i++;
  }
  intro = clean(introLines.join(" "));

  const replacementBullets = extractBullets(
    chunk,
    /(Our (?:Full-System )?(?:2026 )?(?:Coastal )?Engineering Approach):\s*\n/,
    /(Expert Siding Repair)/,
  );

  const repairTable = extractIssueTable(chunk);

  const whyBullets = extractBullets(
    chunk,
    /Why [A-Za-z ]+ Homeowners Trusts? Build Pro[^\n]*\n/,
    /(Protect Your |Ready |Request |Schedule )/,
  );

  let whyHighlight = "";
  const whyHeader = chunk.match(/Why [A-Za-z ]+ Homeowners Trusts? Build Pro[^\n]*\n/);
  if (whyHeader) {
    const afterHeader = chunk.slice(whyHeader.index + whyHeader[0].length);
    const buf = [];
    for (const pl of afterHeader.split("\n")) {
      const t = pl.trim();
      if (/^[ \t]+[A-Z][^:\n]{2,100}?:/.test(pl)) break;
      if (!t) {
        if (buf.length) break;
        continue;
      }
      buf.push(t);
    }
    whyHighlight = clean(buf.join(" "));
  }

  const ctaHeadMatch = chunk.match(/(Protect Your [^\n]*Today)/);
  const ctaHeading = ctaHeadMatch ? clean(ctaHeadMatch[1]) : `Protect Your ${county} County Investment Today`;
  const ctaButtonMatch = chunk.match(/(Request Your Free [^\n]*)/);
  const ctaButton = ctaButtonMatch ? clean(ctaButtonMatch[1]) : `Request Your Free ${county} County Siding Assessment`;

  counties.push({
    slug: slugify(`${county}-county`),
    county,
    name: `${county} County`,
    tagline,
    intro,
    replacement: {
      heading: `High-Performance Siding Replacement in ${county} County`,
      bullets: replacementBullets,
    },
    repair: {
      heading: `Expert Siding Repair: ${county} County Exterior Defense`,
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

const header = `// Auto-generated from "siding landing page.pdf" by scripts/parse-siding-counties.mjs
// ${counties.length} NJ siding county landing pages.

export interface SidingCountyBullet {
  readonly label: string;
  readonly text: string;
}

export interface SidingCountyIssueRow {
  readonly issue: string;
  readonly solution: string;
}

export interface SidingCountyPage {
  readonly slug: string;
  readonly county: string;
  readonly name: string;
  readonly tagline: string;
  readonly intro: string;
  readonly replacement: {
    readonly heading: string;
    readonly bullets: readonly SidingCountyBullet[];
  };
  readonly repair: {
    readonly heading: string;
    readonly table: readonly SidingCountyIssueRow[];
  };
  readonly whyTrust: {
    readonly heading: string;
    readonly highlight: string;
    readonly bullets: readonly SidingCountyBullet[];
  };
  readonly cta: {
    readonly heading: string;
    readonly button: string;
  };
}

export const SIDING_COUNTY_PAGES: readonly SidingCountyPage[] = ${JSON.stringify(counties, null, 2)} as const;

export const SIDING_COUNTY_BY_SLUG = new Map<string, SidingCountyPage>(
  SIDING_COUNTY_PAGES.map((c) => [c.slug, c]),
);
`;

writeFileSync(OUTPUT, header, "utf8");
console.log(`Parsed ${counties.length} siding county pages → ${OUTPUT}`);
for (const c of counties) {
  console.log(`  ${c.county}: ${c.replacement.bullets.length} bullets · ${c.repair.table.length} issues · ${c.whyTrust.bullets.length} why-bullets`);
}
