// One-off parser — reads siding.txt (from the Build Pro Siding PDF) and emits
// src/data/siding-towns.ts. Run: `node scripts/parse-siding.mjs`
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const INPUT = path.join(ROOT, "siding.txt");
const OUTPUT = path.join(ROOT, "src/data/siding-towns.ts");

// Normalize line endings and strip PDF page-break (form-feed) chars.
const raw = readFileSync(INPUT, "utf8")
  .replace(/\r\n?/g, "\n")
  .replace(/\f/g, "\n");

const cleanInline = (s) =>
  s
    .replace(/\uFFFD/g, "®")
    .replace(/\u0001/g, "®")
    .replace(/TM/g, "™")
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/--/g, "—");

// Collapse whitespace — for single-paragraph fields
const clean = (s) => cleanInline(s).replace(/\s+/g, " ").trim();

const slugify = (s) =>
  s
    .toLowerCase()
    .replace(/\([^)]*\)/g, " ")
    .replace(/[\/&]+/g, " ")
    .replace(/['']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// Grab a paragraph that starts after a heading line and ends at a blank line
// OR at the next known heading.
function paragraphAfter(body, headingRegex, stopHeadings) {
  const m = body.match(headingRegex);
  if (!m) return "";
  const after = body.slice(m.index + m[0].length);
  let endIdx = after.length;
  for (const h of stopHeadings) {
    const i = after.search(h);
    if (i !== -1 && i < endIdx) endIdx = i;
  }
  return clean(after.slice(0, endIdx));
}

// Extract bullets between two headings. Bullets look like:
//   "     LabelName: sentence continued on\n      next line..."
// Continuation lines are indented further.
function extractBullets(body, startHeadingRegex, stopHeadingRegex) {
  const s = body.search(startHeadingRegex);
  if (s === -1) return [];
  const afterStart = body.slice(s).replace(startHeadingRegex, "");
  let endIdx = afterStart.length;
  if (stopHeadingRegex) {
    const e = afterStart.search(stopHeadingRegex);
    if (e !== -1) endIdx = e;
  }
  const chunk = afterStart.slice(0, endIdx);

  // Split into lines, detect bullet-label starts.
  const lines = chunk.split("\n");
  const bullets = [];
  let current = null;

  for (const line of lines) {
    // A bullet label line: starts with ≥3 leading spaces, then ProductName: text
    // Labels usually < 70 chars before the colon.
    const m = line.match(/^[ \t]{3,}([A-Z][^:\n]{2,80}?):\s*(.*)$/);
    if (m) {
      if (current) bullets.push(current);
      current = { label: cleanInline(m[1]).trim(), text: cleanInline(m[2]).trim() };
    } else if (current) {
      const t = line.trim();
      if (t) current.text = (current.text + " " + cleanInline(t)).trim();
      // Blank line after a populated bullet ends it
      else if (current.text) {
        bullets.push(current);
        current = null;
      }
    }
  }
  if (current) bullets.push(current);

  // Clean each
  return bullets
    .map((b) => ({ label: clean(b.label), text: clean(b.text) }))
    .filter((b) => b.text.length > 5);
}

// Split input into per-town chunks. Each section begins with
//   "Elite Siding Replacement & Precision Leak"
const marker = "Elite Siding Replacement & Precision Leak";
const parts = raw.split(marker).slice(1);

const NJ_COUNTIES = [
  "Bergen", "Essex", "Morris", "Monmouth", "Somerset", "Union", "Middlesex",
  "Hudson", "Passaic", "Mercer", "Sussex", "Warren", "Ocean", "Cape May",
  "Atlantic", "Burlington", "Camden", "Cumberland", "Gloucester", "Hunterdon",
  "Salem",
];

// Town-name → county overrides for cases where the text doesn't mention a county.
const COUNTY_OVERRIDES = {
  "Alpine": "Bergen", "Closter": "Bergen", "Demarest": "Bergen",
  "Glen Rock": "Bergen", "Harrington Park": "Bergen", "Hillsdale": "Bergen",
  "Midland Park": "Bergen", "Montvale": "Bergen", "Northvale": "Bergen",
  "Oakland": "Bergen", "Old Tappan": "Bergen", "Oradell": "Bergen",
  "Park Ridge": "Bergen", "Ramsey": "Bergen", "River Vale": "Bergen",
  "Rockleigh": "Bergen", "Saddle River": "Bergen",
  "Upper Saddle River": "Bergen", "Waldwick": "Bergen",
  "Washington Township": "Bergen",
  "Boonton": "Morris", "Butler": "Morris", "East Hanover": "Morris",
  "Lincoln Park": "Morris", "Madison": "Morris", "Mine Hill": "Morris",
  "Morris Plains": "Morris", "Mount Arlington": "Morris",
  "Mountain Lakes": "Morris",
  "Bergenfield": "Bergen", "Carlstadt": "Bergen", "Dumont": "Bergen",
  "East Rutherford": "Bergen", "Edgewater": "Bergen", "Englewood": "Bergen",
  "Englewood Cliffs": "Bergen", "Fair Lawn": "Bergen", "Fort Lee": "Bergen",
  "Hasbrouck Heights": "Bergen", "Leonia": "Bergen", "Little Ferry": "Bergen",
  "Lyndhurst": "Bergen", "Maywood": "Bergen", "New Milford": "Bergen",
  "North Arlington": "Bergen", "Palisades Park": "Bergen", "Paramus": "Bergen",
  "Ridgefield": "Bergen", "Ridgefield Park": "Bergen", "River Edge": "Bergen",
  "Rochelle Park": "Bergen", "South Hackensack": "Bergen", "Teaneck": "Bergen",
  "Teterboro": "Bergen", "Wallington": "Bergen", "Westwood": "Bergen",
  "Wood-Ridge": "Bergen", "Cliffside Park": "Bergen",
  "Belleville": "Essex", "Bloomfield": "Essex", "Caldwell": "Essex",
  "Cedar Grove": "Essex", "Short Hills": "Essex", "Millburn": "Essex",
  "Livingston": "Essex", "Montclair": "Essex", "Glen Ridge": "Essex",
  "Essex Fells": "Essex",
  "Chatham": "Morris", "Chester": "Morris", "Dover": "Morris",
  "Jefferson": "Morris", "Long Hill": "Morris", "Mendham": "Morris",
  "Mount Olive": "Morris", "Netcong": "Morris", "Parsippany-Troy Hills": "Morris",
  "Pequannock": "Morris", "Rockaway": "Morris", "Victory Gardens": "Morris",
  "Wharton": "Morris",
  "Aberdeen": "Monmouth", "Asbury Park": "Monmouth", "Atlantic Highlands": "Monmouth",
  "Avon-by-the-Sea": "Monmouth", "Belmar": "Monmouth", "Bradley Beach": "Monmouth",
  "Brielle": "Monmouth", "Colts Neck": "Monmouth", "Deal": "Monmouth",
  "Eatontown": "Monmouth", "Englishtown": "Monmouth", "Fair Haven": "Monmouth",
  "Holmdel": "Monmouth", "Marlboro": "Monmouth", "Rumson": "Monmouth",
  "Spring Lake": "Monmouth", "Manalapan": "Monmouth", "Freehold": "Monmouth",
  "Bernardsville": "Somerset", "Bedminster": "Somerset", "Basking Ridge": "Somerset",
  "Far Hills": "Somerset", "Peapack-Gladstone": "Somerset", "Warren": "Somerset",
  "Watchung": "Somerset", "Bridgewater": "Somerset", "Raritan": "Somerset",
  "Skillman": "Somerset",
  "Summit": "Union", "Westfield": "Union", "New Providence": "Union",
  "Berkeley Heights": "Union", "Mountainside": "Union", "Cranford": "Union",
  "Scotch Plains": "Union", "Springfield": "Union",
};

function detectCounty(name, intro, why) {
  const text = `${why} ${intro}`;
  for (const c of NJ_COUNTIES) {
    const re = new RegExp(`\\b${c}\\s+County\\b`);
    if (re.test(text)) return c;
  }
  return COUNTY_OVERRIDES[name] ?? "Other";
}

const towns = [];
const seenSlugs = new Set();
const seenKeys = new Set();

for (const chunk of parts) {
  // Title: "Repair | {Town}, NJ {ZIP}"  (may wrap — zip on next line)
  const titleMatch = chunk.match(
    /Repair\s*\|\s*([^\n,]+?)(?:\s*\([^)]*\))?,\s*NJ\s+([\d\/\s]+)/,
  );
  if (!titleMatch) continue;
  const name = clean(titleMatch[1]);
  const zipCode = clean(titleMatch[2]).replace(/\s+/g, "").split("/")[0];

  const body = chunk.slice(titleMatch.index + titleMatch[0].length);

  // Intro: paragraph after "Gold Standard...Performance" subhead, before "High-Performance Siding Systems"
  const introHeadRe = /The Gold Standard in Moisture Protection and Exterior\s*\n?\s*Performance\s*/;
  const intro = paragraphAfter(body, introHeadRe, [
    /\nHigh-Performance Siding Systems/,
  ]);

  const materials = extractBullets(
    body,
    /High-Performance Siding Systems[^\n]*\n/,
    /\nCritical Siding Leak Repair/,
  );

  const leakRepair = extractBullets(
    body,
    /Critical Siding Leak Repair & Structural Remediation[^\n]*\n/,
    /\nWhy\s/,
  );

  // Why trusts paragraph
  const why = paragraphAfter(
    body,
    /Why[^\n]*Trusts? BuildPro-NJ[^\n]*\n/,
    [/\nProtect your/, /\nContact BuildPro-NJ/],
  );

  // CTA is the final "Protect ... siding estimate." sentence. Start the match
  // after the "Why ... Trusts BuildPro-NJ" section so we don't grab
  // "Moisture Protection" earlier in the body.
  let cta = "";
  const ctaAnchor = body.search(/Why[^\n]*Trusts? BuildPro-NJ/);
  if (ctaAnchor !== -1) {
    const tail = body.slice(ctaAnchor);
    const m = tail.match(/\n\s*(Protect your [\s\S]*?siding estimate\.)/);
    if (m) cta = clean(m[1]);
  }

  // Dedupe: same town+zip = keep first occurrence only.
  const dupKey = `${name.toLowerCase()}|${zipCode}`;
  if (seenKeys.has(dupKey)) continue;
  seenKeys.add(dupKey);

  const county = detectCounty(name, intro, why);

  let slug = slugify(name);
  let unique = slug;
  let n = 2;
  while (seenSlugs.has(unique)) unique = `${slug}-${n++}`;
  seenSlugs.add(unique);

  towns.push({
    slug: unique,
    name,
    zipCode,
    county,
    intro,
    materials,
    leakRepair,
    whyTrust: why,
    cta,
  });
}

// Basic sanity: drop any "towns" missing intro or materials.
const complete = towns.filter(
  (t) => t.intro && t.materials.length >= 2 && t.leakRepair.length >= 2,
);

const header = `// Auto-generated from "build pro siding.pdf" by scripts/parse-siding.mjs
// ${complete.length} NJ town siding landing pages.

export interface SidingBullet {
  readonly label: string;
  readonly text: string;
}

export interface SidingTown {
  readonly slug: string;
  readonly name: string;
  readonly zipCode: string;
  readonly county: string;
  readonly intro: string;
  readonly materials: readonly SidingBullet[];
  readonly leakRepair: readonly SidingBullet[];
  readonly whyTrust: string;
  readonly cta: string;
}

export const SIDING_TOWNS: readonly SidingTown[] = ${JSON.stringify(
  complete,
  null,
  2,
)} as const;

export const SIDING_TOWN_BY_SLUG = new Map<string, SidingTown>(
  SIDING_TOWNS.map((t) => [t.slug, t]),
);
`;

writeFileSync(OUTPUT, header, "utf8");
console.log(
  `Parsed ${towns.length} raw → ${complete.length} complete towns → ${OUTPUT}`,
);
if (towns.length !== complete.length) {
  const dropped = towns.filter((t) => !complete.includes(t));
  console.log("Dropped (incomplete):", dropped.map((d) => d.slug).join(", "));
}
