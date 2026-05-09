// ─── Residential Roofing NJ — Data Layer ─────────────────────────────────────
// All county, service, and image data used by the /residential-roofing-nj
// route tree. Update this file to change copy, add/remove counties, or swap
// project photos. No changes needed in the page components.

export interface RoofingCounty {
  readonly slug: string;
  readonly name: string;
  readonly towns: readonly string[];
  /** One-sentence county intro used in the county hub hero. */
  readonly bodySentence: string;
  readonly testimonial: {
    readonly name: string;
    readonly town: string;
    readonly text: string;
    readonly project: string;
  };
}

export interface RoofingService {
  readonly slug: string;
  readonly title: string;
  /** Shorter label for breadcrumbs and compact displays. */
  readonly shortTitle: string;
  readonly description: string;
  readonly longDescription: string;
  readonly features: readonly string[];
  readonly benefits: readonly string[];
}

export interface RoofImage {
  readonly src: string;
  readonly alt: string;
}

// ─── Counties ─────────────────────────────────────────────────────────────────

export const ROOFING_COUNTIES: readonly RoofingCounty[] = [
  {
    slug: "essex-county",
    name: "Essex County",
    towns: [
      "Montclair", "Livingston", "Maplewood", "South Orange",
      "West Orange", "Millburn", "Nutley", "Bloomfield",
    ],
    bodySentence:
      "From the historic brownstones of Montclair to the sprawling colonials of Livingston, Build Pro Solutions has served Essex County homeowners since 2004 — completing over 180 roofing projects with a 4.9-star satisfaction record.",
    testimonial: {
      name: "Karen Sullivan",
      town: "Montclair",
      text: "Build Pro replaced our 25-year-old cedar shake roof in just two days. The crew was professional, cleaned up perfectly, and the new architectural shingles look incredible. Best home improvement decision we've made in years.",
      project: "Full Roof Replacement",
    },
  },
  {
    slug: "bergen-county",
    name: "Bergen County",
    towns: [
      "Hackensack", "Ridgewood", "Fort Lee", "Teaneck",
      "Paramus", "Englewood", "Fair Lawn", "Westwood",
    ],
    bodySentence:
      "Bergen County homeowners trust Build Pro Solutions for high-quality roofing that stands up to NJ's harsh winters and summer storms — from classic colonials in Ridgewood to waterfront townhomes along the Fort Lee Palisades.",
    testimonial: {
      name: "Michael Driscoll",
      town: "Ridgewood",
      text: "After the derecho storm last summer, our roof had significant damage. Build Pro was on-site within hours, tarped everything, and had us fully reroofed within the week. Their insurance claim support was absolutely invaluable.",
      project: "Storm Damage Roof Replacement",
    },
  },
  {
    slug: "passaic-county",
    name: "Passaic County",
    towns: [
      "Clifton", "Wayne", "Paterson", "Totowa",
      "Hawthorne", "Pompton Lakes", "Ringwood", "Wanaque",
    ],
    bodySentence:
      "Passaic County's diverse housing stock — from Clifton's mid-century ranches to Wayne's newer estates — demands roofing expertise across all materials and styles. Build Pro Solutions delivers on every project.",
    testimonial: {
      name: "Rosa Gutierrez",
      town: "Clifton",
      text: "We got five estimates and Build Pro was the most detailed and professional. They found an issue two other contractors missed — failing underlayment — and fixed it properly. The roof looks brand new and we feel completely protected.",
      project: "Roof Replacement & Underlayment",
    },
  },
  {
    slug: "hudson-county",
    name: "Hudson County",
    towns: [
      "Jersey City", "Hoboken", "Union City", "Bayonne",
      "Kearny", "North Bergen", "Secaucus", "Weehawken",
    ],
    bodySentence:
      "Flat roofs, row homes, and mixed-use buildings define Hudson County's urban roofscape. Build Pro Solutions specializes in both flat roof systems (TPO, EPDM) and pitched residential roofing throughout Hudson County.",
    testimonial: {
      name: "Anthony Ferraro",
      town: "Jersey City",
      text: "Our Jersey City brownstone had a failing flat roof causing water intrusion in the top-floor unit. Build Pro installed a new TPO system with proper drainage — zero issues since. They also handled the DOB permit. Completely seamless.",
      project: "Flat Roof Replacement (TPO System)",
    },
  },
  {
    slug: "morris-county",
    name: "Morris County",
    towns: [
      "Morristown", "Parsippany", "Madison", "Boonton",
      "Rockaway", "Denville", "Randolph", "Mount Olive",
    ],
    bodySentence:
      "As a Morris County–based company headquartered in Boonton, Build Pro Solutions knows Morris County homes inside and out. We've roofed hundreds of properties across the county and stand behind every single installation.",
    testimonial: {
      name: "Patricia O'Connor",
      town: "Denville",
      text: "Build Pro is our family's contractor for life. They've done our roof, deck, and siding. Every project delivered on time, on budget, and beautifully. Their project manager kept us informed at every step — no surprises.",
      project: "Roof Replacement + Gutters",
    },
  },
  {
    slug: "union-county",
    name: "Union County",
    towns: [
      "Elizabeth", "Summit", "Westfield", "Cranford",
      "Linden", "Rahway", "Springfield", "Roselle",
    ],
    bodySentence:
      "Union County's elegant Craftsman bungalows, Victorian homes, and modern colonials each require tailored roofing solutions. Build Pro Solutions matches the right materials to preserve your home's architectural character.",
    testimonial: {
      name: "Jennifer Walsh",
      town: "Westfield",
      text: "We were very picky about color-matching our historic Tudor. Build Pro brought shingle samples and worked with us until we found the perfect match. The finished roof is absolutely stunning and looks completely authentic.",
      project: "Historic Home Roof Replacement",
    },
  },
  {
    slug: "middlesex-county",
    name: "Middlesex County",
    towns: [
      "New Brunswick", "Edison", "Woodbridge", "Piscataway",
      "Old Bridge", "Carteret", "Sayreville", "Perth Amboy",
    ],
    bodySentence:
      "Middlesex County's rapid residential growth demands roofing contractors who can deliver both scale and quality. Build Pro Solutions has the crew capacity and materials supply chain to handle any project, any size.",
    testimonial: {
      name: "Rajesh Patel",
      town: "Edison",
      text: "Excellent experience from start to finish. The estimate was detailed, the crew was efficient and respectful, and the cleanup was spotless. The new GAF Timberline HDZ shingles look excellent. Highly recommend to anyone.",
      project: "Full Roof Replacement (GAF Timberline HDZ)",
    },
  },
  {
    slug: "sussex-county",
    name: "Sussex County",
    towns: [
      "Newton", "Sparta", "Andover", "Franklin", "Hamburg",
      "Branchville", "Byram", "Frankford", "Fredon", "Green Township",
    ],
    bodySentence:
      "Sussex County's rugged terrain — from lakefront communities like Byram and Andover to historic boroughs like Franklin and Branchville — demands roofing systems built for heavy snow, high winds, and extreme seasonal shifts. Lita Construction has served Sussex County homeowners for over 20 years.",
    testimonial: {
      name: "David Kowalski",
      town: "Byram",
      text: "Living on a lakefront property, I was worried about moisture and wind damage. Lita Construction assessed our situation thoroughly, installed proper ice and water shield throughout, and the roof has held up perfectly through two brutal winters. Exceptional work.",
      project: "Full Roof Replacement — Lakefront Home",
    },
  },
  {
    slug: "somerset-county",
    name: "Somerset County",
    towns: [
      "Bridgewater", "Somerville", "Bound Brook", "Bernardsville",
      "Bedminster", "Raritan", "Manville", "Warren",
    ],
    bodySentence:
      "Somerset County's upscale communities — from Bernardsville estates to Bridgewater colonials — expect premium roofing workmanship. Build Pro Solutions consistently delivers the quality and professionalism that discerning homeowners demand.",
    testimonial: {
      name: "Christine Abbott",
      town: "Bernardsville",
      text: "We have a large property with a complex roofline — multiple dormers, valleys, and a steep pitch. Build Pro handled it expertly. The crew clearly knew what they were doing and the project manager communicated with us daily.",
      project: "Complex Multi-Slope Roof Replacement",
    },
  },
] as const;

// ─── Services ─────────────────────────────────────────────────────────────────

export const ROOFING_SERVICES: readonly RoofingService[] = [
  {
    slug: "roof-replacement",
    title: "Full Roof Replacement",
    shortTitle: "Roof Replacement",
    description:
      "Complete tear-off and re-roof using premium GAF, CertainTeed, or Owens Corning architectural shingles, with full underlayment, ice & water shield, and ridge ventilation.",
    longDescription:
      "A full roof replacement is the most comprehensive solution for aging or severely damaged roofing systems. Our process begins with complete tear-off of all existing layers down to the decking, allowing us to inspect and repair any sheathing damage before new installation begins. We then install a proper water management system — ice & water shield in all valleys and eaves, synthetic underlayment across the entire deck surface, and premium architectural shingles backed by a lifetime warranty. Every replacement includes new drip edge, ridge cap, and a full ventilation assessment to ensure your roof system performs optimally for decades to come.",
    features: [
      "Complete tear-off of all existing shingle layers",
      "Deck inspection, repair, and replacement as needed",
      "Ice & water shield in all vulnerable areas",
      "Synthetic underlayment over entire roof deck",
      "Premium architectural shingle installation",
      "New drip edge flashing on all eaves and rakes",
      "Ridge cap with proper ridge ventilation",
      "Magnetic nail sweep across all work areas",
    ],
    benefits: [
      "GAF & Owens Corning Authorized Installer — system warranties up to 50 years available",
      "All old materials removed and disposed of — clean jobsite guaranteed",
      "Lifetime warranty shingles from GAF, CertainTeed, and Owens Corning",
      "Free drone inspection report documents every detail before and after",
    ],
  },
  {
    slug: "roof-repair",
    title: "Roof Repair & Leak Fix",
    shortTitle: "Roof Repair",
    description:
      "Targeted repairs for leaks, missing shingles, storm damage, failing flashing, and damaged valleys — professionally diagnosed and permanently fixed to stop all water intrusion.",
    longDescription:
      "Roof leaks and damage rarely improve on their own — a small leak left unaddressed can cause thousands of dollars in interior water damage, mold growth, and structural rot. Our repair specialists perform thorough diagnostic inspections to identify all sources of water intrusion, not just the obvious ones, and correct them with properly matched materials and industry-standard installation techniques. We repair everything from individual missing shingles to complete valley re-flashing, chimney flashing reconstruction, and section repairs on storm-damaged areas.",
    features: [
      "Full diagnostic inspection with detailed photo documentation",
      "Emergency tarping for active leaks — same-day response",
      "Shingle matching from major manufacturer archives",
      "Flashing repair and full replacement (chimney, valleys, skylights)",
      "Valley re-installation with ice & water shield",
      "Pipe boot and roof penetration sealing",
      "Ridge cap repair and replacement",
      "Soffit and fascia damage repair",
    ],
    benefits: [
      "Same-day emergency response for active leaks — 2-hour on-site arrival",
      "All repairs backed by our 5-year workmanship warranty",
      "We address root causes, not just visible symptoms",
      "Insurance claim documentation provided at no extra charge",
    ],
  },
  {
    slug: "emergency-roofing",
    title: "Emergency Roofing Services",
    shortTitle: "Emergency Roofing",
    description:
      "24/7 emergency response for storm damage, fallen trees, and active leaks. We tarp, secure, and restore your roof fast — minimizing interior damage and getting your home protected.",
    longDescription:
      "Roofing emergencies don't wait for business hours. Build Pro Solutions operates a dedicated emergency response team available 24 hours a day, 7 days a week, for storm damage, structural compromise, and major active leaks. We typically arrive within 2 hours of your call to assess the situation, install protective tarping to prevent further interior damage, and produce a detailed damage report for your insurance company. Once the immediate threat is contained, we develop a complete restoration plan and can typically begin permanent repairs within 48–72 hours.",
    features: [
      "24/7 emergency dispatch — real humans answer every call",
      "2-hour average on-site arrival time across all NJ counties",
      "Heavy-duty poly tarping and temporary waterproofing",
      "Fallen tree and storm debris removal coordination",
      "Comprehensive damage documentation for insurance claims",
      "Emergency board-up for structural openings",
      "Insurance adjuster coordination and direct claim support",
      "Priority scheduling for all permanent restoration work",
    ],
    benefits: [
      "Available 24/7, 365 days a year — no answering services, no voicemail",
      "Dedicated emergency crew on standby for rapid mobilization",
      "All emergency work covered by our standard workmanship warranty",
      "Insurance documentation service included with every emergency call",
    ],
  },
  {
    slug: "gutter-installation",
    title: "Gutter Installation & Guards",
    shortTitle: "Gutters & Guards",
    description:
      "Seamless aluminum and copper gutters, professionally installed and pitched, with optional gutter guard systems to eliminate clogging and protect your home's foundation and siding.",
    longDescription:
      "Gutters are a critical component of your roof's water management system — directing thousands of gallons of rainwater away from your foundation every year. Poorly installed or clogged gutters can cause foundation damage, siding rot, basement flooding, and landscape erosion. Build Pro Solutions installs seamless aluminum and copper gutters custom-fabricated on-site, along with professional gutter guard systems that eliminate the need for seasonal cleaning. Our installations are properly pitched, secured with hidden hangers, and include correct downspout placement to move water well clear of your foundation.",
    features: [
      "Seamless aluminum gutters in K-style and half-round profiles",
      "Copper gutters for premium and historic homes",
      "Custom on-site fabrication for a precise, gapless fit",
      "Hidden hanger installation — no spike-and-ferrule failure points",
      "Engineer-calculated pitch for complete drainage every time",
      "Professional gutter guard and screen installation",
      "Downspout extensions and underground drainage systems",
      "Existing gutter tune-up, re-pitching, and cleaning",
    ],
    benefits: [
      "Seamless construction eliminates the most common gutter leak points",
      "Professional pitch calculation ensures complete drainage in every storm",
      "Gutter guard systems backed by manufacturer lifetime warranties",
      "Installed by the same crews who completed your roof — perfect integration",
    ],
  },
  {
    slug: "roof-inspection",
    title: "Roof Inspection & Assessment",
    shortTitle: "Roof Inspection",
    description:
      "Comprehensive roof condition assessments with drone HD photography, detailed written reports, remaining-life estimates, and honest maintenance recommendations — no up-sell pressure.",
    longDescription:
      "Knowing the true condition of your roof before problems escalate can save you thousands of dollars and years of stress. Build Pro Solutions offers thorough professional roof inspections performed by GAF-certified inspectors, supplemented by drone technology that captures high-resolution imagery of every inch of your roof — including areas inaccessible by ladder. Our inspection reports include a condition rating, estimated remaining service life, identified concerns with supporting photographs, and a prioritized maintenance plan. We are also HAAG-certified for insurance claim inspections, providing documentation that satisfies insurance company requirements.",
    features: [
      "Full-access drone inspection with 4K HD photography",
      "Attic interior moisture, insulation, and ventilation assessment",
      "Detailed written report with condition photographs",
      "Estimated remaining service life projection",
      "Flashing, valley, and penetration condition review",
      "Ice damming risk and ventilation adequacy assessment",
      "Maintenance priority list with realistic cost estimates",
      "HAAG-certified inspection for insurance and real estate use",
    ],
    benefits: [
      "Drone technology delivers 100% roof coverage with 4K clarity",
      "GAF and HAAG certified inspectors provide credible third-party documentation",
      "Written report delivered within 24 hours of the inspection",
      "Free with any roofing project — standalone inspections starting at $149",
    ],
  },
] as const;

// ─── Roof Images ──────────────────────────────────────────────────────────────
// Update src paths if you add photos to public/Roof/ in the future.

export const ROOF_IMAGES: readonly RoofImage[] = [
  { src: "/images/IMG_5351.jpg",                                    alt: "Completed charcoal architectural shingle roof — NJ" },
  { src: "/images/IMG_4946.jpg",                                    alt: "Full residential roof replacement New Jersey" },
  { src: "/images/IMG_3319.jpg",                                    alt: "New asphalt shingles being installed on NJ home" },
  { src: "/images/IMG_0955.jpg",                                    alt: "Complete roof replacement project" },
  { src: "/images/IMG_1600.jpg",                                    alt: "Roof sheathing and decking installation" },
  { src: "/images/IMG_1611.jpg",                                    alt: "Installing roof plywood deck — NJ contractor" },
  { src: "/images/IMG_1618.jpg",                                    alt: "Roofing installation in progress — New Jersey" },
  { src: "/images/IMG_0050.jpg",                                    alt: "Roof tear-off and full replacement" },
  { src: "/images/IMG_0053.jpg",                                    alt: "Roofing crew working on NJ residence" },
  { src: "/images/IMG_1304.jpg",                                    alt: "TPO flat roof installation NJ" },
  { src: "/images/IMG_1308.jpg",                                    alt: "Completed commercial flat roof system" },
  { src: "/images/8c27adc8-b9d0-40a6-9875-a5dcd09f7e2f.jpg",      alt: "Aerial view of completed residential roof" },
  { src: "/images/IMG_3979.JPG",                                    alt: "Home with brand new roof installation" },
  { src: "/images/df328603-7183-4540-b234-fe494c3644b5.jpg",       alt: "Emergency storm damage tarping and response" },
] as const;
