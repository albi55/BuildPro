import type { Metadata } from "next";
import Link from "next/link";
import { Shield, Users, Clock, Award, CheckCircle, ArrowRight, Heart, Target, MapPin, Hammer, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${SITE_CONFIG.companyName} — a family-owned residential construction company serving ${SITE_CONFIG.serviceAreas} since ${SITE_CONFIG.foundedYear}. Licensed, insured, and committed to quality craftsmanship in roofing, siding, masonry, and renovations.`,
  alternates: { canonical: "/about" },
};

const values = [
  {
    icon: Shield,
    title: "Integrity First",
    description: "We do what we say. Transparent pricing with line-item estimates, honest timelines, and no hidden fees — ever. If something changes, you'll know immediately.",
  },
  {
    icon: Heart,
    title: "Family Values",
    description: "We treat every customer like family. Your home gets the same care we'd give our own. That's why 60% of our business comes from referrals and repeat customers.",
  },
  {
    icon: Target,
    title: "Excellence Always",
    description: "We don't cut corners. Premium materials from trusted manufacturers, expert installation by licensed professionals, and flawless finishes on every project.",
  },
  {
    icon: Clock,
    title: "On-Time Delivery",
    description: "We respect your time. Projects are completed on schedule and within budget. We provide daily progress updates and never leave a job site open overnight.",
  },
];

const certifications = [
  "GAF & Owens Corning Authorized Installer",
  "James Hardie Elite Preferred Contractor",
  "Trex TrexPro® Platinum Installer",
  "CSIA Certified Chimney Inspector",
];

export default function AboutPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `https://${SITE_CONFIG.domain}` },
      { "@type": "ListItem", position: 2, name: "About", item: `https://${SITE_CONFIG.domain}/about` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {/* Hero */}
      <section className="bg-navy pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-40 lg:pb-28 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[140px]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-gold font-semibold text-sm uppercase tracking-wider">About Us</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mt-4 mb-6">
            Built on Trust Since {SITE_CONFIG.foundedYear}
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Family-owned, fully licensed and insured residential construction —
            roofing, siding, masonry, chimneys, and complete renovations across{" "}
            {SITE_CONFIG.serviceAreas}. Built right. Built to last.
          </p>
          <div className="flex items-center justify-center gap-6 mt-8 text-sm text-slate-400">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-gold" />
              Serving {SITE_CONFIG.serviceAreas}
            </span>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-14 sm:py-20 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div>
              <span className="text-gold font-semibold text-sm uppercase tracking-wider">Our Story</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-navy mt-3 mb-6">
                Building Dreams,<br />One Home at a Time
              </h2>
              <p className="text-slate-600 leading-relaxed mb-5">
                {SITE_CONFIG.companyName} was founded in {SITE_CONFIG.foundedYear} with a
                simple belief: every homeowner deserves honest, high-quality
                construction work at a fair price. What started as a father-and-son
                roofing crew working out of a pickup truck has grown into one of the
                most trusted residential construction companies in the tri-state area.
              </p>
              <p className="text-slate-600 leading-relaxed mb-5">
                Today, our licensed team specializes in roofing, masonry, chimneys,
                siding, foundations, decks, and complete home renovations —
                serving {SITE_CONFIG.serviceAreasDetailed}.
              </p>
              <p className="text-slate-600 leading-relaxed mb-5">
                What hasn&apos;t changed is our core approach: treat every home like
                our own, use the best materials available, show up when we say we will,
                and stand behind our work with an industry-leading 25-year warranty.
                It&apos;s the reason 60% of our business comes from referrals and repeat
                customers.
              </p>
              <p className="text-slate-600 leading-relaxed mb-8">
                We&apos;re not a fly-by-night operation. We&apos;re your neighbors.
                We live in the communities we serve, our kids go to the same schools,
                and our reputation is our most valuable asset. When you hire Build Pro
                Solutions, you&apos;re getting a partner who cares about your home as
                much as you do.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  "Licensed & Insured",
                  "GAF & Owens Corning Authorized",
                  "25-Year Warranty",
                  "Free Estimates",
                  "Family-Owned",
                  "Financing Available",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm text-slate-700">
                    <CheckCircle className="w-4 h-4 text-gold shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="bg-cream rounded-xl sm:rounded-2xl aspect-square overflow-hidden relative">
                <video
                  src="/videos/deck-lakefront.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-navy/60 to-navy-light/40 flex items-center justify-center">
                  <div className="text-center px-6">
                    <p className="text-white text-2xl sm:text-3xl font-extrabold">Built Right.</p>
                    <p className="text-gold text-2xl sm:text-3xl font-extrabold mt-1">Built to Last.</p>
                    <p className="text-slate-200 mt-4 text-sm">Family-owned residential construction in NJ</p>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl p-5">
                <p className="text-3xl font-extrabold text-navy">25</p>
                <p className="text-sm text-slate-500">Year Warranty</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-14 sm:py-20 lg:py-32 bg-off-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12 lg:mb-16">
            <span className="text-gold font-semibold text-sm uppercase tracking-wider">Our Values</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy mt-3 mb-4">
              What We Stand For
            </h2>
            <p className="text-slate-500 text-base sm:text-lg">
              Build Pro Solutions was founded on a simple promise: treat every home
              like it&apos;s our own. These aren&apos;t just words on a wall —
              they&apos;re how we run our business every single day.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div key={v.title} className="bg-white rounded-xl sm:rounded-2xl p-7 border border-slate-100 lift text-center">
                <div className="w-14 h-14 bg-navy/[0.06] rounded-xl flex items-center justify-center mx-auto mb-5">
                  <v.icon className="w-6 h-6 text-navy" />
                </div>
                <h3 className="text-lg font-bold text-navy mb-2">{v.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-12 sm:py-16 lg:py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-gold font-semibold text-sm uppercase tracking-wider">Certifications</span>
            <h2 className="text-3xl font-extrabold text-navy mt-3 mb-4">
              Licensed, Certified &amp; Accredited
            </h2>
            <p className="text-slate-500">
              We hold the industry&apos;s most respected certifications — proof that our
              team meets the highest standards of quality, safety, and professionalism.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {certifications.map((cert) => (
              <div key={cert} className="flex items-center gap-3 bg-white rounded-xl p-4 border border-slate-100">
                <CheckCircle className="w-5 h-5 text-gold shrink-0" />
                <span className="text-sm font-medium text-slate-700">{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-14 sm:py-20 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-gold font-semibold text-sm uppercase tracking-wider">Service Areas</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-navy mt-3 mb-6">
                Proudly Serving {SITE_CONFIG.serviceAreas}
              </h2>
              <p className="text-slate-600 leading-relaxed mb-6">
                Build Pro Solutions serves homeowners and businesses across{" "}
                {SITE_CONFIG.serviceAreasDetailed}. Our central location in{" "}
                {SITE_CONFIG.city}, {SITE_CONFIG.state} allows us to respond quickly
                to projects throughout the tri-state area.
              </p>
              <p className="text-slate-600 leading-relaxed mb-8">
                For emergency repairs, we offer 2-hour response times within our
                primary service area. For larger commercial projects, we can extend
                our coverage — contact us to discuss your specific location.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 bg-gold hover:bg-gold-dark text-navy px-6 py-3 sm:px-8 sm:py-4 rounded-lg font-bold transition-all"
                >
                  <MapPin className="w-5 h-5" />
                  Check Your Area
                </Link>
                <a
                  href={`tel:${SITE_CONFIG.phoneRaw}`}
                  className="inline-flex items-center justify-center gap-2 border-2 border-navy text-navy hover:bg-navy hover:text-white px-6 py-3 sm:px-8 sm:py-4 rounded-lg font-bold transition-all"
                >
                  <Phone className="w-5 h-5" />
                  {SITE_CONFIG.phone}
                </a>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { area: "Essex County, NJ", detail: "Newark, Montclair, Bloomfield, Orange" },
                { area: "Bergen County, NJ", detail: "Hackensack, Paramus, Ridgewood, Teaneck" },
                { area: "Hudson County, NJ", detail: "Jersey City, Hoboken, Bayonne, Union City" },
                { area: "Passaic County, NJ", detail: "Paterson, Clifton, Wayne, Passaic" },
                { area: "Morris County, NJ", detail: "Morristown, Parsippany, Denville" },
                { area: "Union County, NJ", detail: "Elizabeth, Westfield, Summit, Cranford" },
              ].map((a) => (
                <div key={a.area} className="bg-off-white rounded-xl p-4 border border-slate-100">
                  <p className="font-semibold text-navy text-sm">{a.area}</p>
                  <p className="text-xs text-slate-500 mt-1">{a.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 sm:py-20 lg:py-24 bg-navy text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gold/5 rounded-full blur-[120px]" />
        <div className="relative max-w-3xl mx-auto px-4">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-6">
            Ready to Work With Us?
          </h2>
          <p className="text-slate-300 mb-4 text-base sm:text-lg">
            Trust Build Pro Solutions with your most important investment —
            your home. Honest pricing, expert craftsmanship, and a warranty that
            actually means something.
          </p>
          <p className="text-slate-400 mb-8">
            Free estimates &bull; 25-year warranty &bull; Financing available
          </p>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 bg-gold hover:bg-gold-dark text-navy px-8 py-3 sm:px-10 sm:py-4 rounded-lg text-base sm:text-lg font-bold transition-all hover:shadow-xl hover:shadow-gold/20"
          >
            Get Free Estimate
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </>
  );
}
