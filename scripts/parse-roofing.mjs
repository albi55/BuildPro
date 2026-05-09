// One-off parser — reads roofing.txt (from "Roofing landing pages.pdf") and
// emits src/data/roofing-counties.ts. Run: `node scripts/parse-roofing.mjs`
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
// Prefer the newer v2 file if present.
const INPUT_V2 = path.join(ROOT, "roofing-v2.txt");
const INPUT_V1 = path.join(ROOT, "roofing.txt");
const INPUT = (await import("node:fs")).existsSync(INPUT_V2) ? INPUT_V2 : INPUT_V1;
const OUTPUT = path.join(ROOT, "src/data/roofing-counties.ts");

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
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// Split into county chunks. Each county section starts with
//   "Build Pro Construction: The {County} County {something} in Roofing"
// followed by the county body.
const pageStartRe =
  /Build Pro Construction:\s*(?:The\s+)?([A-Z][a-zA-Z]+)\s*\n?\s*County(?:'s)?\s+([^\n]+)/g;

const matches = [...raw.matchAll(pageStartRe)];
const pages = [];
for (let i = 0; i < matches.length; i++) {
  const m = matches[i];
  const start = m.index;
  const end = i + 1 < matches.length ? matches[i + 1].index : raw.length;
  const chunk = raw.slice(start, end);
  pages.push({
    county: m[1],
    headingTail: clean(m[2]),
    chunk,
  });
}

// Heading detector: non-indented short title-cased line without trailing punctuation.
function isLikelyHeading(line) {
  if (!line || line.startsWith(" ") || line.startsWith("\t")) return false;
  const t = line.trim();
  if (!t || t.length < 4 || t.length > 100) return false;
  if (/[.!?]$/.test(t)) return false;
  if (/^(Build Pro Construction|Call:|Visit:|Online:|Problem\b|Issue\b|Service\b|Common |How would |Since |Ready |Secure |Request |Arm |Protect|Schedule )/i.test(t))
    return false;
  if (!/^[A-Z]/.test(t)) return false;
  return true;
}

function extractBullets(chunk, startRe, stopRe) {
  const startMatch = chunk.match(startRe);
  if (!startMatch) return [];
  const s = startMatch.index + startMatch[0].length;
  const sliced = chunk.slice(s);
  const stopMatch = stopRe ? sliced.match(stopRe) : null;
  const body = stopMatch ? sliced.slice(0, stopMatch.index) : sliced;

  const lines = body.split("\n");
  const bullets = [];
  let current = null;
  const flush = () => {
    if (current) bullets.push({ label: clean(current.label), text: clean(current.text) });
    current = null;
  };
  for (const line of lines) {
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

// Issue table extractor. Format in pdftotext:
//   Problem   Our Forensic Solution
//   Storm Damage     Rapid tarping and structural repair after Bergen County
//                    windstorms.
//
// We collapse each multi-line row into one "issue" (left cell) + "solution" (right cell).
function extractIssueTable(chunk) {
  // Find the "Common X Roofing Solutions:" or "We Solve Common X Issues:" block,
  // then capture until the next heading ("Why ..." typically).
  const headerRe = /(Common [^:\n]*Roofing (?:Solutions|Issues):?\s*\n|We Solve Common [^:\n]*Roofing Issues:?\s*\n)/;
  const hm = chunk.match(headerRe);
  if (!hm) return [];
  const after = chunk.slice(hm.index + hm[0].length);
  const stopMatch = after.match(/\n(Why [A-Z]|The [A-Z][a-z]+ Advantage|Ready |Secure |Request |Schedule |Arm |Protect Your)/);
  const body = stopMatch ? after.slice(0, stopMatch.index) : after;

  // Skip table header row (Problem / Issue / Service ... column)
  const lines = body.split("\n").map((l) => l.trimEnd());
  const rows = [];
  let current = null;

  // Heuristic: a "new row" starts when a left-side label appears at column 0
  // and is followed by multiple spaces + a sentence fragment.
  const rowStartRe = /^([A-Z][A-Za-z&\/\s]{2,40}?)\s{2,}(\S.*)$/;
  for (let idx = 0; idx < lines.length; idx++) {
    const line = lines[idx];
    if (!line.trim()) {
      continue;
    }
    // Skip column headers like "Problem  Our Forensic Solution"
    if (/(Our Forensic Solution|Forensic Repair Strategy|Why it Matters)/i.test(line)) {
      continue;
    }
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

  const tagline = `The ${county} County ${page.headingTail.replace(/in Roofing.*$/i, "").trim()}`;

  // Intro paragraph — first paragraph after the headline.
  let intro = "";
  const lines = chunk.split("\n");
  // Skip the headline (first 1-3 lines until "County"), then take the next paragraph.
  let i = 0;
  while (i < lines.length) {
    if (/County\s*$/.test(lines[i].trim()) || /Roofing\s*$/.test(lines[i].trim())) { i++; break; }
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

  // Replacement section
  const replacementBullets = extractBullets(
    chunk,
    /(Our (?:Full-System |2026 |Coastal |Replacement )?(?:Engineering )?(?:Approach|Protocol|Standard)|The Build Pro (?:Replacement|Engineering) (?:Standard|Protocol)):\s*\n/,
    /(Expert Roof Repair|Precision Roof Repair)/,
  );

  // Repair table
  const repairTable = extractIssueTable(chunk);

  // "Why ... Trust/Choose Build Pro" bullets (indented label:text after header)
  const whyBullets = extractBullets(
    chunk,
    /Why [A-Za-z ]+ (?:Trusts?|Chooses?) Build Pro[^\n]*\n/,
    /(Ready |Secure |Request |Schedule |Arm |Protect Your)/,
  );

  // "Why" highlight paragraph — the single indented paragraph right after
  // "Why ... Trust Build Pro" (before the bullets).
  let whyHighlight = "";
  const whyHeader = chunk.match(/Why [A-Za-z ]+ (?:Trusts?|Chooses?) Build Pro[^\n]*\n/);
  if (whyHeader) {
    const afterHeader = chunk.slice(whyHeader.index + whyHeader[0].length);
    const pLines = afterHeader.split("\n");
    const buf = [];
    for (const pl of pLines) {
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

  // CTA
  const ctaMatch = chunk.match(
    /(Ready (?:to )?[^\n]*\?|Secure Your [^\n]*|Protect Your [^\n]*|Arm Your [^\n]*)\s*\n+([\s\S]*?)(?=\nCall:|\nVisit:|\nOnline:|$)/,
  );
  const ctaHeading = ctaMatch ? clean(ctaMatch[1]) : `Ready to protect your ${county} County home?`;
  const ctaLead = ctaMatch ? clean(ctaMatch[2].split("\n").slice(0, 4).join(" ")) : "";

  const freeInspection = chunk.match(/((?:Get Your Free|Request Your Free|Schedule Your Free) [^\n]*)/);
  const ctaButton = freeInspection ? clean(freeInspection[1]) : `Request Your Free ${county} County Roof Inspection`;

  counties.push({
    slug: slugify(`${county}-county`),
    county,
    name: `${county} County`,
    tagline,
    intro,
    replacement: {
      heading: `High-Performance Roof Replacement in ${county} County`,
      bullets: replacementBullets,
    },
    repair: {
      heading: `Precision Roof Repair in ${county} County`,
      table: repairTable,
    },
    whyTrust: {
      heading: `Why ${county} County Chooses Build Pro`,
      highlight: whyHighlight,
      bullets: whyBullets,
    },
    cta: {
      heading: ctaHeading,
      lead: ctaLead,
      button: ctaButton,
    },
  });
}

const header = `// Auto-generated from "Roofing landing pages.pdf" by scripts/parse-roofing.mjs
// ${counties.length} NJ roofing county landing pages.

export interface RoofingBullet {
  readonly label: string;
  readonly text: string;
}

export interface RoofingRepairRow {
  readonly issue: string;
  readonly solution: string;
}

export interface RoofingCountyPage {
  readonly slug: string;
  readonly county: string;
  readonly name: string;
  readonly tagline: string;
  readonly intro: string;
  readonly replacement: {
    readonly heading: string;
    readonly bullets: readonly RoofingBullet[];
  };
  readonly repair: {
    readonly heading: string;
    readonly table: readonly RoofingRepairRow[];
  };
  readonly whyTrust: {
    readonly heading: string;
    readonly highlight: string;
    readonly bullets: readonly RoofingBullet[];
  };
  readonly cta: {
    readonly heading: string;
    readonly lead: string;
    readonly button: string;
  };
}

export const ROOFING_COUNTY_PAGES: readonly RoofingCountyPage[] = ${JSON.stringify(
  counties,
  null,
  2,
)} as const;

export const ROOFING_COUNTY_BY_SLUG = new Map<string, RoofingCountyPage>(
  ROOFING_COUNTY_PAGES.map((c) => [c.slug, c]),
);
`;

writeFileSync(OUTPUT, header, "utf8");
console.log(
  `Parsed ${counties.length} county pages → ${OUTPUT}`,
);
for (const c of counties) {
  console.log(
    `  ${c.county}: ${c.replacement.bullets.length} bullets · ${c.repair.table.length} issues · ${c.whyTrust.bullets.length} why-bullets`,
  );
}
