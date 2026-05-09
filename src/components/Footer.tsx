import Link from "next/link";
import Image from "next/image";
import { SITE_CONFIG, NAV_LINKS, SERVICES } from "@/lib/constants";
import { ROOFING_COUNTY_PAGES } from "@/data/roofing-counties";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-dark text-slate-400">
      {/* ── Top CTA band ─────────────────────────────────────────────── */}
      <div className="bg-gold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col lg:flex-row items-center justify-between gap-5">
          <div className="text-navy text-center lg:text-left">
            <p className="font-extrabold text-lg sm:text-xl leading-tight">
              Ready to start your project?
            </p>
            <p className="text-sm opacity-80 mt-0.5">
              Free estimates · 48-hour turnaround · Licensed &amp; insured
            </p>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={`tel:${SITE_CONFIG.phoneRaw}`}
              className="inline-flex items-center justify-center bg-navy text-white px-5 py-3 rounded-sm text-sm font-bold hover:bg-navy-light transition-colors"
            >
              {SITE_CONFIG.phone}
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-white text-navy px-5 py-3 rounded-sm text-sm font-bold hover:bg-cream transition-colors"
            >
              Free Estimate
            </Link>
          </div>
        </div>
      </div>

      {/* ── Brand / credentials band ─────────────────────────────────── */}
      <div className="border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3 mb-4">
              <Image
                src={SITE_CONFIG.logo}
                alt={`${SITE_CONFIG.companyName} Logo`}
                width={52}
                height={52}
                className="rounded-full border border-white/10"
              />
              <div>
                <span className="block text-white font-extrabold text-lg leading-tight">
                  {SITE_CONFIG.companyName}
                </span>
                <span className="block text-[11px] text-slate-500 uppercase tracking-[0.15em] mt-0.5">
                  Residential Construction
                </span>
              </div>
            </Link>
            <p className="text-[13px] leading-relaxed mb-5 max-w-md">
              Family-owned residential construction across New Jersey. Licensed,
              fully insured, and backed by our industry-leading 25-year workmanship
              warranty on every project.
            </p>
          </div>

          <div className="lg:col-span-7">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold mb-4">
              Credentials &amp; Certifications
            </p>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                { title: "GAF & Owens Corning Authorized", text: "Installer partnerships with the two largest shingle brands" },
                { title: "James Hardie® Preferred",  text: "Elite fiber-cement siding installer" },
                { title: "CSIA-Certified Chimneys",  text: "Chimney Safety Institute of America" },
                { title: "Trex® TrexPro Platinum",   text: "Top-tier composite deck builder" },
              ].map((c) => (
                <div key={c.title} className="bg-white/[0.03] border border-white/5 rounded-sm p-4">
                  <p className="text-[13px] font-bold text-white leading-tight">{c.title}</p>
                  <p className="text-[11px] text-slate-500 mt-1 leading-snug">{c.text}</p>
                </div>
              ))}
            </div>
            <p className="text-[11px] text-slate-500 mt-4">
              Licensed in New Jersey · $2M general liability · Full workers&apos; comp
            </p>
          </div>
        </div>
      </div>

      {/* ── Links grid ───────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {/* Services */}
          <div>
            <h3 className="text-white font-bold text-[11px] uppercase tracking-[0.2em] mb-4">
              Services
            </h3>
            <ul className="space-y-2.5">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="text-[13px] hover:text-gold transition-colors"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h3 className="text-white font-bold text-[11px] uppercase tracking-[0.2em] mb-4">
              Service Areas
            </h3>
            <ul className="space-y-2.5">
              {[...ROOFING_COUNTY_PAGES]
                .sort((a, b) => a.county.localeCompare(b.county))
                .slice(0, 8)
                .map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={`/roofing-nj/${c.slug}`}
                      className="text-[13px] hover:text-gold transition-colors"
                    >
                      {c.county} County
                    </Link>
                  </li>
                ))}
              <li>
                <Link
                  href="/areas"
                  className="text-[13px] font-semibold text-gold hover:text-gold-light transition-colors"
                >
                  All areas →
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-bold text-[11px] uppercase tracking-[0.2em] mb-4">
              Company
            </h3>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[13px] hover:text-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hours */}
          <div>
            <h3 className="text-white font-bold text-[11px] uppercase tracking-[0.2em] mb-4">
              Get In Touch
            </h3>
            <ul className="space-y-4 text-[13px]">
              <li>
                <a href={`tel:${SITE_CONFIG.phoneRaw}`} className="block hover:text-white transition-colors">
                  <span className="block text-white font-semibold">{SITE_CONFIG.phone}</span>
                  <span className="text-[11px] text-slate-500">24/7 emergency dispatch</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-white transition-colors break-all">
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li>
                {SITE_CONFIG.address}<br />
                {SITE_CONFIG.city}, {SITE_CONFIG.state} {SITE_CONFIG.zip}
              </li>
              <li className="text-[12px] leading-snug">{SITE_CONFIG.hours}</li>
            </ul>

            <div className="flex gap-4 mt-5 text-[13px]">
              <a
                href={SITE_CONFIG.socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold transition-colors"
              >
                Facebook
              </a>
              <a
                href={SITE_CONFIG.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold transition-colors"
              >
                Instagram
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom legal bar ─────────────────────────────────────────── */}
      <div className="border-t border-white/5 bg-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-slate-500">
          <p>
            &copy; {year} {SITE_CONFIG.companyName}. All rights reserved.
            <span className="hidden sm:inline"> · Licensed &amp; Insured in NJ</span>
          </p>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1 justify-center">
            <span>Licensed &amp; Insured</span>
            <span className="text-slate-700">·</span>
            <span>25-Year Warranty</span>
            <span className="text-slate-700">·</span>
            <span>Family Owned Since {SITE_CONFIG.foundedYear}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
