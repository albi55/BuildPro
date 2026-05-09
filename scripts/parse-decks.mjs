// One-off parser — reads decks.txt (from build pro decks.pdf) and emits
// src/data/deck-towns.ts. Run: `node scripts/parse-decks.mjs`
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const INPUT = path.join(ROOT, "decks.txt");
const OUTPUT = path.join(ROOT, "src/data/deck-towns.ts");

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

const clean = (s) => cleanInline(s).replace(/\s+/g, " ").trim();

const slugify = (s) =>
  s
    .toLowerCase()
    .replace(/\([^)]*\)/g, " ")
    .replace(/[\/&]+/g, " ")
    .replace(/['']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const NJ_COUNTIES = [
  "Bergen", "Essex", "Morris", "Monmouth", "Somerset", "Union", "Middlesex",
  "Hudson", "Passaic", "Mercer", "Sussex", "Warren", "Ocean", "Cape May",
  "Atlantic", "Burlington", "Camden", "Cumberland", "Gloucester", "Hunterdon",
  "Salem",
];

const COUNTY_OVERRIDES = {
  "Rumson": "Monmouth", "Sea Girt": "Monmouth", "Colts Neck": "Monmouth",
  "Spring Lake": "Monmouth", "Middletown": "Monmouth", "Monmouth Beach": "Monmouth",
  "Montville": "Morris", "Kinnelon": "Morris", "Chatham": "Morris",
  "Madison": "Morris", "Mountain Lakes": "Morris", "Randolph": "Morris",
  "Denville": "Morris", "Chester": "Morris", "Boonton Township": "Morris",
  "Morris Township": "Morris", "Jefferson": "Morris", "Florham Park": "Morris",
  "Bernardsville": "Somerset", "Peapack-Gladstone": "Somerset",
  "Bedminster": "Somerset", "Far Hills": "Somerset", "Warren": "Somerset",
  "Basking Ridge": "Somerset", "Watchung": "Somerset", "Bridgewater": "Somerset",
  "Hillsborough": "Somerset", "Montgomery": "Somerset", "Branchburg": "Somerset",
  "Green Brook": "Somerset", "Franklin Township": "Somerset",
  "Rocky Hill": "Somerset", "Somerville": "Somerset",
  "Alpine": "Bergen", "Saddle River": "Bergen", "Franklin Lakes": "Bergen",
  "Wyckoff": "Bergen", "Ridgewood": "Bergen", "Ho-Ho-Kus": "Bergen",
  "Upper Saddle River": "Bergen", "Tenafly": "Bergen",
  "Englewood Cliffs": "Bergen", "Paramus": "Bergen", "Mahwah": "Bergen",
  "Woodcliff Lake": "Bergen", "Old Tappan": "Bergen", "Allendale": "Bergen",
  "Cresskill": "Bergen", "Demarest": "Bergen",
  "Wayne": "Passaic", "West Milford": "Passaic", "North Haledon": "Passaic",
  "Clifton": "Passaic", "Little Falls": "Passaic", "Totowa": "Passaic",
  "Ringwood": "Passaic", "Wanaque": "Passaic", "Hawthorne": "Passaic",
  "Pompton Lakes": "Passaic",
  "Sparta": "Sussex", "Vernon": "Sussex", "Andover": "Sussex",
  "Byram": "Sussex", "Newton": "Sussex", "Fredon": "Sussex",
  "Frankford": "Sussex", "Green Township": "Sussex", "Hopatcong": "Sussex",
  "Stanhope": "Sussex",
  "Hackettstown": "Warren", "Blairstown": "Warren", "Hope": "Warren",
  "Knowlton": "Warren", "Washington": "Warren", "Mansfield": "Warren",
  "Oxford": "Warren", "Lopatcong": "Warren", "Greenwich Township": "Warren",
  "Pohatcong": "Warren",
  "Short Hills": "Essex", "Millburn": "Essex", "Livingston": "Essex",
  "North Caldwell": "Essex", "Montclair": "Essex", "Glen Ridge": "Essex",
  "Verona": "Essex", "Cedar Grove": "Essex", "West Orange": "Essex",
  "South Orange": "Essex",
  "Westfield": "Union", "Summit": "Union", "Cranford": "Union",
  "Scotch Plains": "Union",
};

function detectCounty(name, text) {
  for (const c of NJ_COUNTIES) {
    const re = new RegExp(`\\b${c}\\s+County\\b`);
    if (re.test(text)) return c;
  }
  return COUNTY_OVERRIDES[name] ?? "Other";
}

const ADVANTAGE_HEADING_RE =
  /^(The BuildPro-NJ Advantage|Why [^\n]*BuildPro-NJ|Why [^\n]*Trusts? BuildPro-NJ)/;

// Section headings: non-indented, title-case-ish, short, no trailing punctuation,
// not a known preamble. Final check is that they're followed (within a few lines)
// by a bullet-style line, so this function is applied together with look-ahead.
function isLikelyHeading(line) {
  if (!line || line.startsWith(" ") || line.startsWith("\t")) return false;
  const t = line.trim();
  if (!t) return false;
  if (t.length < 4 || t.length > 85) return false;
  if (/[.!?:;]$/.test(t)) return false;
  if (/^(BuildPro-NJ|Protect |Contact |Progress:|Towns\s|Next up|Elite Deck|Replacement|Our next|Ok |Now |Where |Should )/i.test(t))
    return false;
  if (ADVANTAGE_HEADING_RE.test(t)) return false;
  // Must start with a capital letter or number
  if (!/^[A-Z0-9]/.test(t)) return false;
  // Reject anything that looks like a sentence (has lowercase letter followed by space then lowercase — too prose-y)
  // Heuristic: headings typically have fewer than 10 words and each word title-cased
  const words = t.split(/\s+/);
  if (words.length > 10) return false;
  return true;
}

const marker = "Elite Deck Installation & Structural";
const parts = raw.split(marker).slice(1);

const towns = [];
const seenSlugs = new Set();
const seenKeys = new Set();

for (const chunk of parts) {
  // Title line may wrap: "Replacement | {Town}, NJ {ZIP}" then possibly "/ ZIP2"
  const titleMatch = chunk.match(
    /Replacement\s*\|\s*([^\n,]+?)(?:\s*\([^)]*\))?,\s*NJ\s+([\d\/\s]+)/,
  );
  if (!titleMatch) continue;
  const name = clean(
    titleMatch[1]
      .replace(/\s*\(Lake.*$/i, "")
      .replace(/\s*\(Borough.*$/i, "")
      .trim(),
  );
  const zipCode = clean(titleMatch[2]).replace(/\s+/g, "").split("/")[0];

  const body = chunk.slice(titleMatch.index + titleMatch[0].length);

  // Tagline: the line beginning with "BuildPro-NJ:" (may span two lines)
  let tagline = "";
  const tagMatch = body.match(/BuildPro-NJ:\s*([^\n]+(?:\n[^\n]+)?)/);
  if (tagMatch) tagline = clean(tagMatch[1]);

  // Intro paragraph: after the tagline, before the first section heading or bullet.
  let intro = "";
  if (tagMatch) {
    const afterTag = body.slice(tagMatch.index + tagMatch[0].length);
    const afterLines = afterTag.split("\n");
    const introLines = [];
    for (let k = 0; k < afterLines.length; k++) {
      const line = afterLines[k];
      const trimmed = line.trim();
      // Bullet line = end of intro
      if (/^[ \t]{3,}[A-Z0-9][^:\n]{2,100}?:/.test(line)) break;
      // Section heading (non-indented heading followed shortly by a bullet)
      const nextNonEmpty = afterLines.slice(k + 1, k + 5).find((l) => l.trim());
      if (
        isLikelyHeading(line) &&
        nextNonEmpty &&
        /^[ \t]{3,}[A-Z0-9]/.test(nextNonEmpty)
      ) {
        break;
      }
      if (trimmed) introLines.push(trimmed);
    }
    intro = clean(introLines.join(" "));
  }

  // Sections: each section heading (non-indented, matches SECTION_HEADING_RE)
  // followed by indented bullets until next heading or blank line.
  const sections = [];
  const lines = body.split("\n");
  let i = 0;
  let current = null;
  let currentBullet = null;

  const flushBullet = () => {
    if (currentBullet && current) {
      current.bullets.push({
        label: clean(currentBullet.label),
        text: clean(currentBullet.text),
      });
    }
    currentBullet = null;
  };
  const flushSection = () => {
    flushBullet();
    if (current && current.bullets.length) sections.push(current);
    current = null;
  };

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (ADVANTAGE_HEADING_RE.test(trimmed)) break;

    // Section heading: non-indented, looks like a heading, next non-empty line is a bullet
    if (isLikelyHeading(line)) {
      const nextNonEmpty = lines.slice(i + 1, i + 5).find((l) => l.trim());
      if (nextNonEmpty && /^[ \t]{3,}[A-Z0-9]/.test(nextNonEmpty)) {
        flushSection();
        current = { heading: trimmed, bullets: [] };
        i++;
        continue;
      }
    }

    if (current) {
      // Bullet label: 3+ spaces, uppercase start, contains colon
      const m = line.match(/^[ \t]{3,}([A-Z0-9][^:\n]{2,100}?):\s*(.*)$/);
      if (m) {
        flushBullet();
        currentBullet = {
          label: cleanInline(m[1]).trim(),
          text: cleanInline(m[2]).trim(),
        };
      } else if (currentBullet && trimmed) {
        currentBullet.text = (currentBullet.text + " " + cleanInline(trimmed)).trim();
      } else if (!trimmed && currentBullet && currentBullet.text) {
        flushBullet();
      }
    }
    i++;
  }
  flushSection();

  // Advantage paragraph
  let advantage = "";
  const advMatch = body.match(
    /(?:The BuildPro-NJ Advantage[^\n]*|Why [^\n]*Trust(?:s)? BuildPro-NJ)[^\n]*\n([\s\S]*?)(?=\nProtect your|Contact BuildPro-NJ|Progress:|Towns\s+\d|$)/,
  );
  if (advMatch) advantage = clean(advMatch[1]);

  // CTA
  let cta = "";
  const ctaMatch = body.match(/(Protect your [\s\S]*?(?:free .*?estimate|assessment)\.)/);
  if (ctaMatch) cta = clean(ctaMatch[1]);

  // Dedup by town+zip
  const dupKey = `${name.toLowerCase()}|${zipCode}`;
  if (seenKeys.has(dupKey)) continue;
  seenKeys.add(dupKey);

  const county = detectCounty(name, `${tagline} ${intro} ${advantage}`);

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
    tagline,
    intro,
    sections,
    advantage,
    cta,
  });
}

const complete = towns.filter(
  (t) =>
    t.intro &&
    t.sections.length >= 1 &&
    t.sections.some((s) => s.bullets.length >= 2),
);

const header = `// Auto-generated from "build pro decks.pdf" by scripts/parse-decks.mjs
// ${complete.length} NJ deck-installation landing pages.

export interface DeckBullet {
  readonly label: string;
  readonly text: string;
}

export interface DeckSection {
  readonly heading: string;
  readonly bullets: readonly DeckBullet[];
}

export interface DeckTown {
  readonly slug: string;
  readonly name: string;
  readonly zipCode: string;
  readonly county: string;
  readonly tagline: string;
  readonly intro: string;
  readonly sections: readonly DeckSection[];
  readonly advantage: string;
  readonly cta: string;
}

export const DECK_TOWNS: readonly DeckTown[] = ${JSON.stringify(
  complete,
  null,
  2,
)} as const;

export const DECK_TOWN_BY_SLUG = new Map<string, DeckTown>(
  DECK_TOWNS.map((t) => [t.slug, t]),
);
`;

writeFileSync(OUTPUT, header, "utf8");
console.log(
  `Parsed ${towns.length} raw → ${complete.length} complete towns → ${OUTPUT}`,
);
if (towns.length !== complete.length) {
  const dropped = towns.filter((t) => !complete.includes(t));
  console.log("Dropped:", dropped.map((d) => `${d.slug}(${d.sections.length}s)`).join(", "));
}
