// Per-service SEO data — keyword arrays + FAQ sets.
// Used by /services/[slug]/page.tsx for metadata, JSON-LD, and visible content.

export interface ServiceFAQ {
  readonly question: string;
  readonly answer: string;
}

export interface ServiceSEO {
  readonly keywords: readonly string[];
  readonly metaDescription: string;
  readonly faqs: readonly ServiceFAQ[];
}

const NJ_COUNTIES = "Bergen, Essex, Morris, Monmouth, Somerset, Union, Passaic, Middlesex, Hunterdon, Sussex, and Warren counties";

export const SERVICE_SEO: Record<string, ServiceSEO> = {
  roofing: {
    keywords: [
      "roofing contractor NJ", "roof replacement New Jersey", "roof repair NJ",
      "emergency roof repair NJ", "roof leak repair", "GAF authorized roofing contractor",
      "asphalt shingle roof", "architectural shingles NJ", "flat roof installation",
      "TPO roofing", "EPDM roofing", "modified bitumen", "metal roofing NJ",
      "slate roof installation", "storm damage roof repair", "ice dam repair",
      "roof inspection NJ", "roof drone inspection", "insurance claim roofing",
      "residential roofing Bergen County", "roof replacement Morris County",
      "GAF Timberline HDZ", "CertainTeed shingles", "Owens Corning Duration",
      "ridge vent installation", "ice and water shield", "roof flashing repair",
      "chimney flashing", "gutter installation", "drip edge",
      "25-year roofing warranty", "licensed roofer NJ",
    ],
    metaDescription:
      "Professional roof replacement and repair in New Jersey. GAF & Owens Corning Authorized Installer serving Bergen, Essex, Morris, Monmouth, Somerset, Union, Passaic, Middlesex, Hunterdon, Sussex and Warren counties. Asphalt shingles, flat roofs (TPO/EPDM), metal roofing, emergency leak repair, storm damage restoration. 25-year workmanship warranty. Free estimates, same-day emergency response.",
    faqs: [
      {
        question: "How much does a new roof cost in New Jersey?",
        answer:
          "A full GAF or Owens Corning asphalt-shingle roof replacement in NJ typically ranges from $9,000–$25,000 depending on square footage, pitch, layers to remove, and ventilation upgrades. Flat roofs (TPO/EPDM/modified bitumen) and architectural upgrades like synthetic slate or metal run higher. We provide line-item written estimates at no cost so you see every material and labor line clearly.",
      },
      {
        question: "How long does a roof replacement take?",
        answer:
          "Most standard residential roof replacements (up to 2,500 sq ft) are completed in 1–3 days. Larger or more complex projects — multiple dormers, steep pitches, architectural features — may take 3–5 days. We never leave a roof open overnight. Our GAF & Owens Corning authorized crews follow a complete forensic tear-off protocol, including sheathing inspection and ice-and-water shield installation.",
      },
      {
        question: "Do you handle insurance claims for storm and hail damage?",
        answer:
          "Yes — storm-damage insurance claims are a core specialty. We document damage with drone photography, meet your adjuster on-site, and provide contractor-grade scope-of-work reports. We've recovered hundreds of thousands of dollars in legitimate claims for homeowners across New Jersey. No additional charge for claims assistance.",
      },
      {
        question: "What's included in your 25-year workmanship warranty?",
        answer:
          "Our 25-year workmanship warranty covers all labor and installation defects — it's fully transferable to new homeowners when you sell. Manufacturer material warranties (GAF Golden Pledge, CertainTeed SureStart, Owens Corning System Protection) extend up to 50 years for products like GAF Timberline HDZ shingles.",
      },
    ],
  },
  siding: {
    keywords: [
      "siding contractor NJ", "siding installation New Jersey", "siding replacement NJ",
      "vinyl siding installation", "fiber cement siding", "James Hardie siding",
      "HardiePlank installation", "HardieShingle", "James Hardie Preferred contractor",
      "CertainTeed siding", "Monogram vinyl siding", "Cedar Impressions shakes",
      "insulated siding NJ", "Norandex siding", "engineered wood siding",
      "LP SmartSide", "cedar siding installation", "siding repair NJ",
      "storm damage siding", "siding color matching", "soffit and fascia",
      "house wrap installation", "Tyvek HomeWrap", "HydroGap drainable wrap",
      "siding leak repair", "exterior moisture barrier", "window flashing",
      "siding Bergen County NJ", "siding Morris County", "licensed siding contractor",
    ],
    metaDescription:
      "Premium siding replacement and leak repair across New Jersey. James Hardie® Preferred installer specializing in fiber cement, vinyl, and insulated systems. HardiePlank®, CertainTeed® Monogram®, Norandex™ eXtreme. Forensic moisture management, house-wrap installation, and precision flashing. 25-year warranty. Free estimates.",
    faqs: [
      {
        question: "Which siding material lasts longest in New Jersey weather?",
        answer:
          "James Hardie® fiber cement is the top performer for NJ's freeze-thaw cycles — it's non-combustible, rot-resistant, and carries a 30-year non-prorated warranty. CertainTeed® Cedar Impressions® polymer shakes are tested for 180-mph winds. Norandex™ eXtreme insulated vinyl offers the best energy performance. All three are backed by our 25-year workmanship warranty.",
      },
      {
        question: "How much does siding replacement cost?",
        answer:
          "Vinyl siding runs $8–$14 per square foot installed in NJ; insulated vinyl $11–$18; James Hardie® fiber cement $14–$22; cedar or LP SmartSide $12–$20. Total project cost depends on square footage, trim complexity, and whether sheathing repairs are needed. Line-item written estimates are always free.",
      },
      {
        question: "What causes siding leaks and how do you fix them?",
        answer:
          "Siding leaks are typically caused by failed window flashing, improper overlap, or degraded house wrap — not the siding itself. Our forensic repair protocol strips back compromised sections, inspects OSB/plywood sheathing for hidden rot, installs HydroGap® drainable wrap, and re-flashes every penetration with custom-bent metal. The original siding pattern is color-matched during reinstall.",
      },
      {
        question: "Do you match siding colors for repairs?",
        answer:
          "Yes. We stock or source exact-match profiles from CertainTeed, James Hardie, Norandex, Mastic, and all major manufacturers. For legacy products, we custom-match using manufacturer archives. Your repair will blend seamlessly with the existing exterior.",
      },
    ],
  },
  masonry: {
    keywords: [
      "masonry contractor NJ", "brick masonry New Jersey", "stone masonry NJ",
      "masonry repair", "tuckpointing NJ", "repointing brick", "brick restoration",
      "stone veneer installation", "Techo-Bloc installer", "Cambridge Pavers",
      "Nicolock pavers", "Belgard hardscaping", "paver patio NJ",
      "paver driveway installation", "travertine patio", "blue stone steps",
      "retaining wall contractor", "stucco installation NJ", "brick rebuilding",
      "masonry foundation repair", "foundation waterproofing NJ", "French drain installation",
      "hydrostatic pressure relief", "efflorescence repair", "spalling brick repair",
      "historic masonry restoration", "concrete steps repair", "walkway pavers",
      "Italian porcelain pavers", "permeable paver systems",
    ],
    metaDescription:
      "Elite masonry and hardscaping contractor in New Jersey. Brick and stone restoration, tuckpointing, paver patios and driveways (Techo-Bloc, Cambridge, Nicolock, Belgard), retaining walls, foundation waterproofing, and historic repointing. CSIA-certified chimney division. Serving Bergen, Essex, Morris, Somerset, Union, Passaic, Middlesex and more. 25-year warranty.",
    faqs: [
      {
        question: "When does brick mortar need repointing?",
        answer:
          "Repointing (or tuckpointing) is needed when mortar joints have eroded ¼ inch or more, are crumbling to the touch, or show vertical cracks. Our forensic masonry inspection uses internal drone cameras for chimneys and a grind-out test on walls. We use custom-blended, color-matched, high-strength breathable mortar that restores structural integrity while preserving historic aesthetics.",
      },
      {
        question: "How much does a paver patio cost in NJ?",
        answer:
          "Quality paver patios in NJ run $22–$45 per square foot installed — Techo-Bloc, Cambridge Pavers (ArmorTec®), and Nicolock are mid-to-upper range; Italian porcelain and natural travertine reach the premium tier. Every patio we install sits on a laser-leveled, geotextile-stabilized multi-layer compacted aggregate base to prevent shifting through NJ freeze-thaw cycles.",
      },
      {
        question: "Can you repair foundation water leaks?",
        answer:
          "Yes — we perform forensic foundation crack repair, bituminous membrane application, and interior/exterior French drain installation to neutralize hydrostatic pressure. For masonry foundations with spalling or efflorescence, we perform full-depth restorations and exterior waterproofing. All foundation work carries a lifetime structural warranty.",
      },
      {
        question: "What paver brands do you install?",
        answer:
          "We're authorized elite installers for Techo-Bloc (Klever, Blu, Aberdeen), Cambridge Pavers with ArmorTec®, Nicolock, Belgard, and EP Henry. We also specialize in natural materials: honed travertine, thermal blue stone, wet-laid flagstone, and granite cobble edging.",
      },
    ],
  },
  chimneys: {
    keywords: [
      "chimney repair NJ", "chimney rebuild New Jersey", "chimney contractor NJ",
      "CSIA certified chimney", "chimney inspection", "chimney flashing repair",
      "chimney crown replacement", "chimney cap installation", "chimney liner installation",
      "stainless steel chimney liner", "HeatShield chimney", "chimney rebuilding NJ",
      "chimney leak repair", "chimney tuckpointing", "chimney waterproofing",
      "firebox rebuilding", "smoke chamber parging", "chimney cricket",
      "copper chimney flashing", "lead chimney flashing", "efflorescence chimney",
      "chimney spalling brick", "masonry chimney repair", "prefab chimney chase",
      "top-sealing damper", "multi-flue chimney cap", "chimney insurance claim",
    ],
    metaDescription:
      "CSIA-certified chimney restoration and rebuilding across New Jersey. Structural repointing, custom concrete crowns, copper and lead flashing, stainless steel liners (UL-listed), cricket installation, firebox parging, and emergency leak repair. Historic and modern chimneys. 25-year workmanship warranty. Serving Bergen, Essex, Morris, Somerset, Union, Passaic, Middlesex and more.",
    faqs: [
      {
        question: "Why is my chimney leaking water?",
        answer:
          "Chimney leaks are almost always caused by one of four issues: a failed or missing chimney cap, a cracked crown, compromised flashing at the roofline, or eroded mortar joints letting water wick through the brick. Our forensic inspection identifies the exact source — and we don't just patch, we rebuild to a permanent, watertight specification.",
      },
      {
        question: "How often should a chimney be inspected?",
        answer:
          "CSIA recommends annual chimney inspections — especially for active fireplaces and wood stoves. We perform Level 1, 2, and 3 inspections with internal drone camera diagnostics for flue liners. Most insurance carriers now require a documented inspection every 3–5 years to maintain coverage.",
      },
      {
        question: "Do you rebuild chimneys above the roofline?",
        answer:
          "Yes. Full-depth chimney rebuilds above the roofline are a core specialty — color-matched brick, reinforced concrete crown, stainless flue liner, copper or lead flashing, and a cricket for chimneys wider than 30 inches on the upslope side. Rebuilds are backed by a 25-year workmanship warranty.",
      },
      {
        question: "What does a chimney liner cost?",
        answer:
          "A stainless steel chimney liner installation typically ranges from $1,800–$4,500 depending on chimney height, diameter, and whether we install a multi-flue or single-flue system. All our liners are UL-listed and lifetime-guaranteed by the manufacturer.",
      },
    ],
  },
  decks: {
    keywords: [
      "deck builder NJ", "deck installation New Jersey", "composite deck NJ",
      "Trex deck installer", "TimberTech deck", "AZEK decking", "Deckorators",
      "custom deck NJ", "multi-level deck", "elevated deck installation",
      "deck railing installation", "cable railing NJ", "Viewrail glass railing",
      "Feeney CableRail", "pergola builder NJ", "outdoor kitchen builder",
      "deck repair NJ", "deck replacement", "wood deck installation",
      "pressure-treated deck", "cedar deck installation", "Ipe decking",
      "Brazilian hardwood deck", "Fortress steel deck framing", "helical pier deck",
      "Techno Metal Post", "Simpson Strong-Tie hardware", "Trex TrexPro Platinum",
      "DrySpace under-deck", "RainEscape", "hidden fastener deck", "deck lighting",
    ],
    metaDescription:
      "Elite deck installation and structural replacement across New Jersey. Trex® TrexPro Platinum builder — TimberTech® Advanced PVC, AZEK® Landmark, Deckorators® Voyage, Fortress® Evolution steel framing, Techno Metal Post™ helical piers. Marine-grade 316 stainless hardware. Custom pergolas, cable railings, outdoor kitchens. 25-year warranty.",
    faqs: [
      {
        question: "How much does a composite deck cost in NJ?",
        answer:
          "Composite decks in New Jersey typically run $45–$90 per square foot installed, depending on material tier (Trex® Transcend, TimberTech® Vintage, AZEK® Landmark), framing type (pressure-treated vs. Fortress® steel), and railing selection (standard, cable, or Viewrail® frameless glass). Every build includes 316 stainless Simpson Strong-Tie® hardware and Trex® Protect™ butyl flashing tape for a lifetime structural seal.",
      },
      {
        question: "Which composite decking is best?",
        answer:
          "TimberTech® Advanced PVC (Vintage Collection) leads the premium tier — 100% polymer, Class A fire rated, Alloy Armour Technology® for fade resistance. Trex® Transcend® Lineage™ features heat-mitigating technology ideal for sun-drenched lots. AZEK® Landmark mimics natural hardwood grain and stays cooler underfoot. Deckorators® Voyage with Eovations™ offers the best strength-to-weight ratio for elevated builds.",
      },
      {
        question: "Do you build elevated and multi-level decks?",
        answer:
          "Yes. Our structural engineering partnerships cover multi-level decks with Fortress® Evolution™ light-gauge steel framing or Techno Metal Post™ helical piers — frost-heave-proof, fireproof, perfectly level. We install Simpson Strong-Tie® DTT2Z Deck Tension Ties for a continuous load path meeting all NJ state codes.",
      },
      {
        question: "What about outdoor living features — pergolas, lighting, kitchens?",
        answer:
          "Our deck builds commonly include integrated LED lighting (post, stair, rail), Infratech® flush-mount electric heaters, custom pergolas, and outdoor kitchen rough-ins. DrySpace® under-deck drainage (Trex® RainEscape® or TimberTech® DrySpace™) turns the space below elevated decks into dry, functional living area.",
      },
    ],
  },
  "bathroom-remodeling": {
    keywords: [
      "bathroom remodeling NJ", "bathroom renovation New Jersey", "bath remodel NJ",
      "walk-in shower installation", "bathtub to shower conversion", "custom tile bathroom",
      "master bath renovation", "bathroom gut and rebuild", "basement bathroom",
      "heated floor bathroom", "ADA bathroom conversion", "accessible bathroom",
      "vanity installation NJ", "quartz bathroom countertop", "marble tile shower",
      "Schluter shower system", "Daltile installer", "Florida Tile",
      "bathroom waterproofing", "pan liner", "Kerdi shower",
      "glass shower enclosure", "frameless shower door", "luxury bathroom remodel",
      "bathroom design 3D", "bathroom plumbing rough-in", "fixture installation",
    ],
    metaDescription:
      "Complete bathroom remodeling in New Jersey — walk-in showers, custom tile, full gut and rebuild, basement bathrooms, heated floors, ADA conversions. Daltile, Florida Tile, and Schluter Systems certified installers. Waterproofing specialist. 3D design preview. 25-year workmanship warranty. Up to 70% ROI.",
    faqs: [
      {
        question: "How much does a bathroom remodel cost?",
        answer:
          "A full bathroom gut-and-rebuild in NJ typically ranges from $18,000–$45,000 for hall baths and $35,000–$85,000 for master suites. Cost drivers include tile selection, vanity tier, walk-in shower vs. tub conversion, heated floors, and whether plumbing is being rerouted. We provide 3D design renderings before any work begins so you see the final space and price.",
      },
      {
        question: "How long does a bathroom renovation take?",
        answer:
          "Most bathroom remodels take 3–5 weeks from demolition through final punch list. Schedule drivers include tile lead times, custom shower pan waterproofing cure, and vanity/countertop fabrication. We maintain a strict daily-progress schedule and never leave your home without an operable bathroom for more than 1–2 days.",
      },
      {
        question: "Do you install walk-in showers and bathtub-to-shower conversions?",
        answer:
          "Yes — walk-in and curbless showers are one of our core specialties. Every installation uses a certified waterproofing system (Schluter® KERDI, or a hot-mopped pan with liner) and Class A tile-installer-certified crews. We convert bathtubs to walk-in showers routinely, including structural modifications for low-profile or zero-threshold entries.",
      },
      {
        question: "Can you do accessible / ADA bathroom conversions?",
        answer:
          "Absolutely. We specialize in ADA-compliant conversions: curbless showers, grab bars (reinforced framing), comfort-height toilets, barrier-free vanities, roll-under sinks, and non-slip tile. Many conversions qualify for Medicare/insurance coverage — we provide documentation to support your claim.",
      },
    ],
  },
  patios: {
    keywords: [
      "paver patio NJ", "hardscaping contractor NJ", "patio installation New Jersey",
      "stone patio NJ", "Techo-Bloc paver installer", "Cambridge Pavers",
      "Nicolock pavers", "Belgard installer", "EP Henry pavers",
      "flagstone patio", "travertine patio", "bluestone patio",
      "retaining wall installation", "seating wall builder", "fire pit NJ",
      "outdoor kitchen NJ", "pergola installation", "walkway pavers",
      "front entry stoop", "outdoor entertainment area", "permeable paver system",
      "stormwater paver management", "patio drainage", "polymeric sand joints",
      "patio lighting installation", "landscape edging", "curb appeal hardscape",
    ],
    metaDescription:
      "Custom paver patios and hardscaping across New Jersey. Techo-Bloc, Cambridge Pavers (ArmorTec®), Nicolock, Belgard, and EP Henry authorized installers. Retaining walls, fire pits, outdoor kitchens, pergolas, and permeable paver systems. 3D design planning. Laser-leveled, geotextile-stabilized bases. 25-year warranty.",
    faqs: [
      {
        question: "How much does a paver patio cost in New Jersey?",
        answer:
          "Paver patios in NJ run $22–$45 per square foot installed. Techo-Bloc and Cambridge Pavers (ArmorTec®) sit in the $28–$40 range; Italian porcelain and natural travertine reach the $40–$60 premium tier. Every patio includes laser-leveled multi-layer compacted aggregate base with geotextile stabilization to prevent frost-heave settling.",
      },
      {
        question: "Do you build retaining walls?",
        answer:
          "Yes. We specialize in segmental retaining wall systems (Techo-Bloc, Belgard, Cambridge) and natural-stone dry-stack walls. Every retaining wall over 4 feet is engineered with geogrid reinforcement, proper drainage (weep holes + French drain), and backfill specs. All walls carry a lifetime structural warranty.",
      },
      {
        question: "Can you design a complete backyard — patio + pergola + fire pit?",
        answer:
          "Yes. Our 3D hardscape design service creates a full backyard plan: paver patio, retaining walls, seating walls, fire pit or fireplace, pergola, outdoor kitchen, and landscape lighting. You see the rendering before committing — no surprises when construction begins.",
      },
      {
        question: "What is a permeable paver system?",
        answer:
          "Permeable pavers allow stormwater to pass through the joints into a gravel reservoir below, reducing runoff and meeting 2026 NJ stormwater management guidelines. We install Techo-Bloc Aquastorm and Cambridge Onyx permeable systems — perfect for driveways in environmentally sensitive areas and lakefront properties.",
      },
    ],
  },
};

export function getServiceSEO(slug: string): ServiceSEO | undefined {
  return SERVICE_SEO[slug];
}

export { NJ_COUNTIES };
