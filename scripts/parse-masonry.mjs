// One-off parser — reads masonry.txt (from build pro masonry.pdf) and emits
// src/data/masonry-towns.ts. Run: `node scripts/parse-masonry.mjs`
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const INPUT = path.join(ROOT, "masonry.txt");
const OUTPUT = path.join(ROOT, "src/data/masonry-towns.ts");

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
  "Hudson", "Passaic", "Mercer", "Sussex", "Warren",
];

// Town-name → county overrides (most towns listed in this PDF).
const COUNTY_OVERRIDES = {
  "Franklin Lakes": "Bergen", "Wyckoff": "Bergen", "Ridgewood": "Bergen",
  "Ho-Ho-Kus": "Bergen", "Saddle River": "Bergen", "Upper Saddle River": "Bergen",
  "Tenafly": "Bergen", "Englewood Cliffs": "Bergen", "Alpine": "Bergen",
  "Demarest": "Bergen", "Paramus": "Bergen", "Mahwah": "Bergen",
  "Woodcliff Lake": "Bergen", "Old Tappan": "Bergen", "Allendale": "Bergen",
  "Cresskill": "Bergen", "Ramsey": "Bergen", "Montvale": "Bergen",
  "Haworth": "Bergen", "Harrington Park": "Bergen", "Closter": "Bergen",
  "Norwood": "Bergen", "Northvale": "Bergen", "Glen Rock": "Bergen",
  "Oradell": "Bergen", "Park Ridge": "Bergen", "River Vale": "Bergen",
  "Fair Lawn": "Bergen", "Hillsdale": "Bergen", "Teaneck": "Bergen",
  "Rutherford": "Bergen",
  "Rumson": "Monmouth", "Holmdel": "Monmouth", "Colts Neck": "Monmouth",
  "Spring Lake": "Monmouth", "Deal": "Monmouth", "Middletown": "Monmouth",
  "Marlboro": "Monmouth", "Manalapan": "Monmouth", "Sea Girt": "Monmouth",
  "Freehold Township": "Monmouth",
  "Short Hills": "Essex", "Millburn": "Essex", "Livingston": "Essex",
  "Montclair": "Essex", "North Caldwell": "Essex", "Essex Fells": "Essex",
  "Glen Ridge": "Essex", "Verona": "Essex", "West Orange": "Essex",
  "Cedar Grove": "Essex", "Caldwell": "Essex", "Roseland": "Essex",
  "Maplewood": "Essex", "South Orange": "Essex", "West Caldwell": "Essex",
  "Fairfield": "Essex", "Nutley": "Essex", "Belleville": "Essex",
  "Summit": "Union", "Westfield": "Union", "Mountainside": "Union",
  "New Providence": "Union", "Berkeley Heights": "Union",
  "Scotch Plains": "Union", "Cranford": "Union", "Fanwood": "Union",
  "Hillside": "Union", "Kenilworth": "Union",
  "Chatham": "Morris", "Madison": "Morris", "Mendham": "Morris",
  "Chester": "Morris", "Morristown": "Morris", "Morris Township": "Morris",
  "Mountain Lakes": "Morris", "Boonton Township": "Morris",
  "Kinnelon": "Morris", "Montville": "Morris", "Randolph": "Morris",
  "Long Valley": "Morris", "Denville": "Morris", "Florham Park": "Morris",
  "Bernardsville": "Somerset", "Far Hills": "Somerset", "Bedminster": "Somerset",
  "Warren": "Somerset", "Basking Ridge": "Somerset", "Bridgewater": "Somerset",
  "Hillsborough": "Somerset", "Branchburg": "Somerset",
  "Hackettstown": "Warren", "Mansfield": "Warren", "Washington Township": "Warren",
  "Wayne": "Passaic", "Little Falls": "Passaic", "North Haledon": "Passaic",
  "Clifton": "Passaic", "Hawthorne": "Passaic", "Totowa": "Passaic",
  "Pompton Lakes": "Passaic", "Wanaque": "Passaic",
  "Plainsboro": "Middlesex", "South Brunswick": "Middlesex",
  "Monroe Township": "Middlesex", "Old Bridge": "Middlesex",
  "Piscataway": "Middlesex", "Woodbridge": "Middlesex",
  "Millburn & Short Hills": "Essex",
};

function detectCounty(name, text) {
  for (const c of NJ_COUNTIES) {
    const re = new RegExp(`\\b${c}\\s+County\\b`);
    if (re.test(text)) return c;
  }
  return COUNTY_OVERRIDES[name] ?? "Other";
}

// Generic heading detector (same heuristic as decks parser).
function isLikelyHeading(line) {
  if (!line || line.startsWith(" ") || line.startsWith("\t")) return false;
  const t = line.trim();
  if (!t) return false;
  if (t.length < 4 || t.length > 90) return false;
  if (/[.!?:;]$/.test(t)) return false;
  if (/^(BuildPro-NJ|Protect |Contact |Progress:|Towns\s|Next up|Masonry Installation|Restoration|Our next|Ok |Now |Where |Should )/i.test(t))
    return false;
  if (!/^[A-Z0-9]/.test(t)) return false;
  const words = t.split(/\s+/);
  if (words.length > 10) return false;
  return true;
}

// Each section = leading heading followed by optional intro + bullets.
const marker = "Masonry Installation & Structural";
const parts = raw.split(marker).slice(1);

const towns = [];
const seenSlugs = new Set();
const seenKeys = new Set();

for (const chunk of parts) {
  const titleMatch = chunk.match(
    /Restoration\s*\|\s*([^\n,]+?)(?:\s*\([^)]*\))?,\s*NJ\s+([\d\/\s]+)/,
  );
  if (!titleMatch) continue;
  const name = clean(
    titleMatch[1]
      .replace(/\s*\(Borough.*$/i, "")
      .trim(),
  );
  const zipCode = clean(titleMatch[2]).replace(/\s+/g, "").split("/")[0];

  const body = chunk.slice(titleMatch.index + titleMatch[0].length);

  // Tagline
  let tagline = "";
  const tagMatch = body.match(/BuildPro-NJ:\s*([^\n]+(?:\n[^\n]+)?)/);
  if (tagMatch) tagline = clean(tagMatch[1]);

  // Intro: after tagline until first bullet or heading
  let intro = "";
  if (tagMatch) {
    const afterTag = body.slice(tagMatch.index + tagMatch[0].length);
    const afterLines = afterTag.split("\n");
    const introLines = [];
    for (let k = 0; k < afterLines.length; k++) {
      const line = afterLines[k];
      const trimmed = line.trim();
      if (/^[ \t]{3,}[A-Z0-9][^:\n]{2,100}?:/.test(line)) break;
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

  // Parse sections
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

    if (isLikelyHeading(line)) {
      // Look ahead up to 15 lines for a bullet line — the section may start with
      // a short intro paragraph before the first bullet.
      const nextBullet = lines
        .slice(i + 1, i + 16)
        .find((l) => /^[ \t]{3,}[A-Z0-9][^:\n]{2,100}?:/.test(l));
      if (nextBullet) {
        flushSection();
        current = { heading: trimmed, bullets: [], intro: "" };
        i++;
        // Capture optional intro paragraph between heading and first bullet
        const introLines = [];
        while (i < lines.length) {
          const l = lines[i];
          const t = l.trim();
          if (!t) {
            if (introLines.length) break;
            i++;
            continue;
          }
          if (/^[ \t]{3,}[A-Z0-9][^:\n]{2,100}?:/.test(l)) break;
          if (isLikelyHeading(l)) break;
          introLines.push(t);
          i++;
        }
        if (introLines.length) current.intro = clean(introLines.join(" "));
        continue;
      }
    }

    if (current) {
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

  const dupKey = `${name.toLowerCase()}|${zipCode}`;
  if (seenKeys.has(dupKey)) continue;
  seenKeys.add(dupKey);

  const county = detectCounty(name, `${tagline} ${intro}`);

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
  });
}

const complete = towns.filter(
  (t) =>
    t.intro &&
    t.sections.length >= 1 &&
    t.sections.some((s) => s.bullets.length >= 2),
);

const header = `// Auto-generated from "build pro masonry.pdf" by scripts/parse-masonry.mjs
// ${complete.length} NJ masonry & chimney restoration landing pages.

export interface MasonryBullet {
  readonly label: string;
  readonly text: string;
}

export interface MasonrySection {
  readonly heading: string;
  readonly intro: string;
  readonly bullets: readonly MasonryBullet[];
}

export interface MasonryTown {
  readonly slug: string;
  readonly name: string;
  readonly zipCode: string;
  readonly county: string;
  readonly tagline: string;
  readonly intro: string;
  readonly sections: readonly MasonrySection[];
}

export const MASONRY_TOWNS: readonly MasonryTown[] = ${JSON.stringify(
  complete,
  null,
  2,
)} as const;

export const MASONRY_TOWN_BY_SLUG = new Map<string, MasonryTown>(
  MASONRY_TOWNS.map((t) => [t.slug, t]),
);
`;

writeFileSync(OUTPUT, header, "utf8");
console.log(
  `Parsed ${towns.length} raw → ${complete.length} complete towns → ${OUTPUT}`,
);
if (towns.length !== complete.length) {
  const dropped = towns.filter((t) => !complete.includes(t));
  console.log(
    "Dropped:",
    dropped.map((d) => `${d.slug}(sect=${d.sections.length})`).join(", "),
  );
}
