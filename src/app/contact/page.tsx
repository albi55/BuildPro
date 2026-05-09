import type { Metadata } from "next";
import Link from "next/link";
import { Phone, Mail, MapPin, Clock, Shield, Star, CheckCircle, ArrowRight } from "lucide-react";
import { SITE_CONFIG, SERVICES } from "@/lib/constants";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: `Contact Us | Get a Free Estimate`,
  description: `Contact ${SITE_CONFIG.companyName} for a free construction estimate. Call ${SITE_CONFIG.phone} or fill out our form. Licensed & insured contractor serving ${SITE_CONFIG.serviceAreas}. 24-hour response guaranteed.`,
  alternates: { canonical: "/contact" },
};

function ContactJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    mainEntity: {
      "@type": "HomeAndConstructionBusiness",
      name: SITE_CONFIG.companyName,
      telephone: SITE_CONFIG.phone,
      email: SITE_CONFIG.email,
      url: `https://${SITE_CONFIG.domain}/contact`,
      address: {
        "@type": "PostalAddress",
        streetAddress: SITE_CONFIG.address,
        addressLocality: SITE_CONFIG.city,
        addressRegion: SITE_CONFIG.state,
        postalCode: SITE_CONFIG.zip,
        addressCountry: "US",
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "07:00",
          closes: "18:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Saturday",
          opens: "08:00",
          closes: "15:00",
        },
      ],
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

function BreadcrumbJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `https://${SITE_CONFIG.domain}` },
      { "@type": "ListItem", position: 2, name: "Contact", item: `https://${SITE_CONFIG.domain}/contact` },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export default function ContactPage() {
  return (
    <>
      <ContactJsonLd />
      <BreadcrumbJsonLd />

      {/* Hero */}
      <section className="bg-navy pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-40 lg:pb-28 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[140px]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-gold font-semibold text-sm uppercase tracking-wider">Contact Us</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mt-4 mb-6">
            Get Your Free Estimate
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed mb-6">
            Ready to start your project? Fill out the form below or call us
            directly. We respond within 24 hours with a detailed quote. Free
            on-site inspections included with every estimate.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-400">
            <span className="flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-gold" /> Free Estimates
            </span>
            <span className="flex items-center gap-1.5">
              <Shield className="w-4 h-4 text-gold" /> Licensed & Insured
            </span>
            <span className="flex items-center gap-1.5">
              <Star className="w-4 h-4 text-gold fill-gold" /> {SITE_CONFIG.googleRating}★ Rating
            </span>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 sm:py-16 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-12">
            {/* Form */}
            <div className="lg:col-span-2">
              <ContactForm />
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-navy rounded-xl sm:rounded-2xl p-5 sm:p-8 text-white">
                <h3 className="text-xl font-bold mb-6">Contact Information</h3>
                <div className="space-y-6">
                  <a
                    href={`tel:${SITE_CONFIG.phoneRaw}`}
                    className="flex items-center gap-4 hover:text-gold transition-colors"
                  >
                    <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-400">Phone</p>
                      <p className="font-semibold">{SITE_CONFIG.phone}</p>
                    </div>
                  </a>

                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="flex items-center gap-4 hover:text-gold transition-colors"
                  >
                    <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-400">Email</p>
                      <p className="font-semibold">{SITE_CONFIG.email}</p>
                    </div>
                  </a>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-400">Address</p>
                      <p className="font-semibold">
                        {SITE_CONFIG.address}
                        <br />
                        {SITE_CONFIG.city}, {SITE_CONFIG.state} {SITE_CONFIG.zip}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-400">Hours</p>
                      <p className="font-semibold">{SITE_CONFIG.hours}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10">
                  <p className="text-sm text-slate-400 mb-4">
                    Serving {SITE_CONFIG.serviceAreasDetailed}
                  </p>
                  <p className="text-xs text-slate-500">
                    Licensed &amp; Insured in New Jersey &bull; $2M Liability Coverage
                  </p>
                </div>
              </div>

              {/* Why contact us */}
              <div className="bg-cream rounded-xl sm:rounded-2xl p-6 border border-cream-dark/30">
                <h4 className="font-bold text-navy mb-4">What You&apos;ll Get</h4>
                <ul className="space-y-3">
                  {[
                    "Free on-site inspection & measurements",
                    "Detailed written estimate with line-item pricing",
                    "Material samples and recommendation",
                    "Project timeline and scheduling options",
                    "Financing pre-qualification (if needed)",
                    "No pressure, no obligation — ever",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-600">
                      <CheckCircle className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Banner */}
      <section className="py-12 bg-navy text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h3 className="text-xl font-bold text-white mb-2">
            Emergency Repairs? Call Now.
          </h3>
          <p className="text-slate-400 mb-4 text-sm">
            Active leak, storm damage, or structural emergency? We offer 2-hour
            emergency response times during business hours.
          </p>
          <a
            href={`tel:${SITE_CONFIG.phoneRaw}`}
            className="inline-flex items-center gap-2 bg-gold hover:bg-gold-dark text-navy px-6 py-3 sm:px-8 rounded-lg font-bold transition-all"
          >
            <Phone className="w-5 h-5" /> {SITE_CONFIG.phone}
          </a>
        </div>
      </section>
    </>
  );
}
