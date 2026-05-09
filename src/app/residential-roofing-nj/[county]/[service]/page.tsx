import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowRight, ArrowLeft, Phone, Shield, Star, Clock, Users, MapPin, CheckCircle,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { ROOFING_COUNTIES, ROOFING_SERVICES, ROOF_IMAGES } from "@/data/residential-roofing";
import { ALL_TOWNS, TOWN_BY_SLUG } from "@/data/towns";
import TownPageComponent from "./TownPage";
import LocationMap from "@/components/LocationMap";

// ─── Static Params ────────────────────────────────────────────────────────────

export function generateStaticParams() {
  const serviceParams = ROOFING_COUNTIES.flatMap((county) =>
    ROOFING_SERVICES.map((service) => ({
      county: county.slug,
      service: service.slug,
    }))
  );

  const townParams = ALL_TOWNS.map((town) => ({
    county: town.countySlug,
    service: town.slug,
  }));

  return [...serviceParams, ...townParams];
}

// ─── Metadata ─────────────────────────────────────────────────────────────────

type Props = { params: Promise<{ county: string; service: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { county: countySlug, service: serviceSlug } = await params;

  // Check if this is a town page
  const town = TOWN_BY_SLUG.get(serviceSlug);
  if (town && town.countySlug === countySlug) {
    return {
      title: `${town.name}, NJ Roofing Contractor | Lita Construction`,
      description: `Lita Construction: ${town.name}'s #1 choice for roof replacement & emergency repair. GAF & Owens Corning Authorized Installer serving ${town.zipCode}. Free estimates. Call ${SITE_CONFIG.phone}.`,
      alternates: {
        canonical: `https://${SITE_CONFIG.domain}/residential-roofing-nj/${town.countySlug}/${town.slug}`,
      },
      openGraph: {
        title: `${town.name} NJ Roofing | Lita Construction`,
        description: `Expert roof replacement, repair & emergency service in ${town.name}, NJ ${town.zipCode}. GAF & Owens Corning Authorized Installer. Licensed & insured since 2004.`,
        url: `https://${SITE_CONFIG.domain}/residential-roofing-nj/${town.countySlug}/${town.slug}`,
        type: "website",
      },
    };
  }

  const county = ROOFING_COUNTIES.find((c) => c.slug === countySlug);
  const service = ROOFING_SERVICES.find((s) => s.slug === serviceSlug);
  if (!county || !service) return {};

  return {
    title: `${service.title} in ${county.name}, NJ | ${SITE_CONFIG.companyName}`,
    description: `Professional ${service.title.toLowerCase()} in ${county.name}, NJ — serving ${county.towns.slice(0, 3).join(", ")} & more. GAF & Owens Corning Authorized Installer. 25-year warranty. Free estimates. Call ${SITE_CONFIG.phone}.`,
    alternates: {
      canonical: `https://${SITE_CONFIG.domain}/residential-roofing-nj/${county.slug}/${service.slug}`,
    },
    openGraph: {
      title: `${service.title} in ${county.name} NJ | ${SITE_CONFIG.companyName}`,
      description: `${service.description} Serving ${county.towns.slice(0, 3).join(", ")} and all of ${county.name}. Free estimates.`,
      url: `https://${SITE_CONFIG.domain}/residential-roofing-nj/${county.slug}/${service.slug}`,
      type: "website",
    },
  };
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function CountyServicePage({ params }: Props) {
  const { county: countySlug, service: serviceSlug } = await params;

  // Check if this is a town page first
  const town = TOWN_BY_SLUG.get(serviceSlug);
  if (town && town.countySlug === countySlug) {
    const baseUrl = `https://${SITE_CONFIG.domain}`;
    return <TownPageComponent town={town} baseUrl={baseUrl} />;
  }

  // Validate both slugs against the static allow-lists
  const county = ROOFING_COUNTIES.find((c) => c.slug === countySlug);
  const service = ROOFING_SERVICES.find((s) => s.slug === serviceSlug);
  if (!county || !service) notFound();

  const baseUrl = `https://${SITE_CONFIG.domain}`;
  const pageUrl = `${baseUrl}/residential-roofing-nj/${county.slug}/${service.slug}`;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${service.title} — ${county.name}, NJ`,
    description: service.longDescription,
    url: pageUrl,
    provider: {
      "@type": "HomeAndConstructionBusiness",
      name: SITE_CONFIG.companyName,
      url: baseUrl,
      telephone: SITE_CONFIG.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: SITE_CONFIG.address,
        addressLocality: SITE_CONFIG.city,
        addressRegion: SITE_CONFIG.state,
        postalCode: SITE_CONFIG.zip,
        addressCountry: "US",
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: SITE_CONFIG.googleRating,
        reviewCount: SITE_CONFIG.googleReviews,
      },
    },
    areaServed: county.towns.map((town) => ({
      "@type": "City",
      name: `${town}, New Jersey`,
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: service.title,
      itemListElement: service.features.map((f) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: f },
      })),
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: baseUrl },
      {
        "@type": "ListItem",
        position: 2,
        name: "Residential Roofing NJ",
        item: `${baseUrl}/residential-roofing-nj`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: `${county.name} Roofing`,
        item: `${baseUrl}/residential-roofing-nj/${county.slug}`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: service.shortTitle,
        item: pageUrl,
      },
    ],
  };

  const otherServices = ROOFING_SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="bg-navy pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-40 lg:pb-28 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[140px]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-slate-400">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="text-slate-600">/</li>
              <li>
                <Link
                  href="/residential-roofing-nj"
                  className="hover:text-white transition-colors"
                >
                  Residential Roofing NJ
                </Link>
              </li>
              <li aria-hidden="true" className="text-slate-600">/</li>
              <li>
                <Link
                  href={`/residential-roofing-nj/${county.slug}`}
                  className="hover:text-white transition-colors"
                >
                  {county.name}
                </Link>
              </li>
              <li aria-hidden="true" className="text-slate-600">/</li>
              <li className="text-gold" aria-current="page">
                {service.shortTitle}
              </li>
            </ol>
          </nav>

          <Link
            href={`/residential-roofing-nj/${county.slug}`}
            className="inline-flex items-center gap-2 text-slate-400 hover:text-white text-sm mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> {county.name} Roofing
          </Link>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4 max-w-4xl leading-tight">
            {service.title} in {county.name}, NJ
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed mb-6">
            {service.description}
          </p>

          {/* Towns pill */}
          <div className="flex items-start gap-2 mb-8">
            <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
            <p className="text-sm text-slate-400">
              Serving:{" "}
              <span className="text-slate-300">{county.towns.join(", ")}</span>
            </p>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-400 mb-10">
            <span className="flex items-center gap-1.5">
              <Star className="w-4 h-4 text-gold fill-gold" />
              {SITE_CONFIG.googleRating} Google Rating
            </span>
            <span className="flex items-center gap-1.5">
              <Shield className="w-4 h-4 text-gold" />
              25-Year Warranty
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-gold" />
              Free Estimates
            </span>
            <span className="flex items-center gap-1.5">
              <Users className="w-4 h-4 text-gold" />
              GAF & Owens Corning Authorized
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-gold hover:bg-gold-dark text-navy px-8 py-4 rounded-lg font-bold transition-colors"
            >
              Get a Free Estimate <ArrowRight className="w-5 h-5" />
            </Link>
            <a
              href={`tel:${SITE_CONFIG.phoneRaw}`}
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-lg font-semibold transition-colors"
            >
              <Phone className="w-5 h-5" />
              {SITE_CONFIG.phone}
            </a>
          </div>
        </div>
      </section>

      {/* ── Main Content + Sidebar ───────────────────────────────────────── */}
      <section className="py-12 sm:py-16 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">

            {/* Main content */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-navy mb-6">
                Professional {service.title} in {county.name}
              </h2>
              <p className="text-slate-600 leading-relaxed mb-6">
                {service.longDescription}
              </p>
              <p className="text-slate-600 leading-relaxed mb-8">
                Every {service.shortTitle.toLowerCase()} project in {county.name} we complete
                is backed by our comprehensive 25-year workmanship warranty and uses only
                premium materials from trusted manufacturers. Our licensed roofing
                specialists have extensive experience across {county.name}&apos;s diverse
                housing stock.
              </p>

              {/* Features grid */}
              <h3 className="text-xl font-bold text-navy mb-4">
                What&apos;s Included — {service.title}
              </h3>
              <div className="grid sm:grid-cols-2 gap-4 mb-10">
                {service.features.map((f) => (
                  <div
                    key={f}
                    className="flex items-center gap-3 bg-off-white rounded-xl p-4"
                  >
                    <CheckCircle className="w-5 h-5 text-gold shrink-0" />
                    <span className="text-sm font-medium text-slate-700">{f}</span>
                  </div>
                ))}
              </div>

              {/* Benefits */}
              <h3 className="text-xl font-bold text-navy mb-4">
                Why Choose Build Pro for {service.shortTitle} in {county.name}?
              </h3>
              <div className="space-y-4 mb-10">
                {service.benefits.map((b) => (
                  <div
                    key={b}
                    className="flex items-start gap-3 bg-cream/50 rounded-xl p-4 border border-cream-dark/30"
                  >
                    <Star className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-700">{b}</span>
                  </div>
                ))}
              </div>

              {/* Process */}
              <h3 className="text-xl font-bold text-navy mb-4">
                Our {service.shortTitle} Process
              </h3>
              <div className="space-y-4 mb-10">
                {[
                  {
                    step: "1",
                    title: "Free Inspection & Estimate",
                    desc: `We visit your ${county.name} property, assess the scope of ${service.shortTitle.toLowerCase()} work needed, and provide a detailed written estimate within 48 hours — no hidden fees.`,
                  },
                  {
                    step: "2",
                    title: "Material Selection & Permitting",
                    desc: `Your project manager helps you select the right materials for your budget, handles all required permits with ${county.name} municipalities, and creates a precise project timeline.`,
                  },
                  {
                    step: "3",
                    title: "Expert Installation",
                    desc: `Our licensed ${county.name} crews complete the work using premium materials, maintaining clean jobsites and providing daily progress updates throughout.`,
                  },
                  {
                    step: "4",
                    title: "Final Walkthrough & Warranty",
                    desc: `We conduct a thorough final inspection together, address any details, and provide your 25-year warranty documentation and maintenance guide.`,
                  },
                ].map((item) => (
                  <div key={item.step} className="flex gap-4">
                    <div className="w-10 h-10 bg-navy rounded-xl flex items-center justify-center shrink-0">
                      <span className="text-gold font-bold text-sm">{item.step}</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-navy mb-1">{item.title}</h4>
                      <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Towns */}
              <h3 className="text-xl font-bold text-navy mb-4">
                {county.name} Communities We Serve
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10">
                {county.towns.map((town) => (
                  <div
                    key={town}
                    className="flex items-center gap-2 bg-off-white rounded-xl px-3 py-2.5"
                  >
                    <MapPin className="w-3.5 h-3.5 text-gold shrink-0" />
                    <span className="text-xs font-medium text-slate-700">{town}</span>
                  </div>
                ))}
              </div>

              {/* Commitment list */}
              <h3 className="text-xl font-bold text-navy mb-4">The Build Pro Difference</h3>
              <ul className="space-y-3">
                {[
                  "Licensed and fully insured with $2M general liability coverage",
                  `${SITE_CONFIG.yearsInBusiness}+ years serving ${county.name} homeowners`,
                  "Premium materials with extended manufacturer-backed warranties",
                  "Free detailed written proposals — no hidden fees, no surprises",
                  "Clean, respectful, OSHA-certified professional crews",
                  "On-time project completion guaranteed in writing",
                  "Dedicated project manager — your single point of contact",
                  "Follow-up inspections at 30, 90, and 365 days post-completion",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-slate-600">
                    <CheckCircle className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* ── Sticky Sidebar ─────────────────────────────────────────── */}
            <div className="lg:col-span-1">
              <div className="bg-navy rounded-xl sm:rounded-2xl p-5 sm:p-8 text-white sticky top-28">
                <h3 className="text-xl font-bold mb-2">Get a Free Quote</h3>
                <p className="text-slate-300 text-sm mb-6 leading-relaxed">
                  Ready to start your {service.shortTitle.toLowerCase()} project in{" "}
                  {county.name}? Contact us for a free, no-obligation estimate. Most quotes
                  delivered within 48 hours.
                </p>
                <Link
                  href="/contact"
                  className="flex items-center justify-center gap-2 bg-gold hover:bg-gold-dark text-navy w-full py-3 rounded-lg font-bold transition-colors mb-4"
                >
                  Request Estimate
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={`tel:${SITE_CONFIG.phoneRaw}`}
                  className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white w-full py-3 rounded-lg font-semibold transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  {SITE_CONFIG.phone}
                </a>

                {/* Quick facts */}
                <div className="mt-8 pt-6 border-t border-white/10 space-y-3">
                  <h4 className="font-semibold text-sm text-gold">Quick Facts</h4>
                  {[
                    { icon: Shield, text: "25-Year Workmanship Warranty" },
                    { icon: Star,   text: `${SITE_CONFIG.googleRating}★ Google Rating` },
                    { icon: Users,  text: "GAF & Owens Corning Authorized" },
                    { icon: Clock,  text: "24/7 Emergency Response" },
                  ].map(({ icon: Icon, text }) => (
                    <div key={text} className="flex items-center gap-3 text-sm">
                      <Icon className="w-4 h-4 text-gold shrink-0" />
                      <span className="text-slate-300">{text}</span>
                    </div>
                  ))}
                </div>

                {/* Other services */}
                <div className="mt-6 pt-6 border-t border-white/10">
                  <h4 className="font-semibold text-sm mb-3">
                    Other Roofing Services in {county.name.replace(" County", "")}
                  </h4>
                  <ul className="space-y-2">
                    {otherServices.map((s) => (
                      <li key={s.slug}>
                        <Link
                          href={`/residential-roofing-nj/${county.slug}/${s.slug}`}
                          className="text-sm text-slate-400 hover:text-white transition-colors"
                        >
                          {s.shortTitle}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Other counties */}
                <div className="mt-6 pt-6 border-t border-white/10">
                  <h4 className="font-semibold text-sm mb-3">
                    {service.shortTitle} in Other Counties
                  </h4>
                  <ul className="space-y-2">
                    {ROOFING_COUNTIES.filter((c) => c.slug !== county.slug)
                      .slice(0, 5)
                      .map((c) => (
                        <li key={c.slug}>
                          <Link
                            href={`/residential-roofing-nj/${c.slug}/${service.slug}`}
                            className="text-sm text-slate-400 hover:text-white transition-colors"
                          >
                            {c.name}
                          </Link>
                        </li>
                      ))}
                  </ul>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── Photo Gallery ─────────────────────────────────────────────────── */}
      <section className="py-14 sm:py-20 bg-off-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-navy mb-8 text-center">
            Recent {service.shortTitle} Projects
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {ROOF_IMAGES.map((img) => (
              <div
                key={img.src}
                className="relative aspect-square rounded-xl overflow-hidden group"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonial ───────────────────────────────────────────────────── */}
      <section className="py-14 sm:py-20 bg-navy">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-sm font-semibold text-gold uppercase tracking-widest mb-4">
            From a {county.name} Homeowner
          </p>
          <div className="flex justify-center gap-1 mb-6">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="w-5 h-5 text-gold fill-gold" />
            ))}
          </div>
          <blockquote className="text-lg sm:text-xl text-slate-200 leading-relaxed italic mb-8">
            &ldquo;{county.testimonial.text}&rdquo;
          </blockquote>
          <div>
            <p className="font-bold text-white">{county.testimonial.name}</p>
            <p className="text-sm text-slate-400">
              {county.testimonial.town} — {county.testimonial.project}
            </p>
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────────────── */}
      <section className="py-16 bg-gold text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-navy mb-4">
            Start Your {service.shortTitle} Project in {county.name} Today
          </h2>
          <p className="text-navy/70 mb-8 max-w-xl mx-auto text-sm sm:text-base">
            Get a free estimate and experience the {SITE_CONFIG.companyName} difference.
            25-year workmanship warranty. Financing available.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-navy hover:bg-navy-light text-white px-10 py-4 rounded-lg font-semibold transition-all"
            >
              Contact Us <ArrowRight className="w-5 h-5" />
            </Link>
            <a
              href={`tel:${SITE_CONFIG.phoneRaw}`}
              className="inline-flex items-center gap-2 border-2 border-navy text-navy hover:bg-navy hover:text-white px-10 py-4 rounded-lg font-semibold transition-all"
            >
              <Phone className="w-5 h-5" />
              {SITE_CONFIG.phone}
            </a>
          </div>
        </div>
      </section>

      <LocationMap
        location={`${county.name}, New Jersey`}
        eyebrow={`${service.shortTitle} Coverage Area`}
        heading={`${service.title} Throughout ${county.name}, NJ`}
        description={`Serving ${county.towns.slice(0, 4).join(", ")} and every surrounding township in ${county.name}. Licensed, insured, GAF & Owens Corning Authorized Installer — most estimates delivered within 48 hours of the site visit.`}
        zoom={10}
      />
    </>
  );
}
