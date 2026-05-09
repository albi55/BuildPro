"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu, X, Phone, ChevronRight, ChevronDown, Mail,
  Home as HomeIcon, Layers, Hammer, Flame, TreePine, LayoutGrid, Bath, ArrowRight, MapPin,
} from "lucide-react";
import { SITE_CONFIG, NAV_LINKS, SERVICES } from "@/lib/constants";
import { ROOFING_COUNTY_PAGES } from "@/data/roofing-counties";
import { SIDING_COUNTY_PAGES } from "@/data/siding-counties";
import { MASONRY_COUNTY_PAGES } from "@/data/masonry-counties";

// Per-service county mapping. Each county link goes to that service's
// dedicated county landing page.
type CountyLink = { name: string; href: string };

function countiesForService(slug: string): CountyLink[] {
  switch (slug) {
    case "roofing":
      return ROOFING_COUNTY_PAGES.map((c) => ({
        name: c.county,
        href: `/roofing-nj/${c.slug}`,
      }));
    case "siding":
      return SIDING_COUNTY_PAGES.map((c) => ({
        name: c.county,
        href: `/siding-nj/counties/${c.slug}`,
      }));
    case "masonry":
    case "chimneys":
    case "patios":
      return MASONRY_COUNTY_PAGES.map((c) => ({
        name: c.county,
        href: `/masonry-nj/counties/${c.slug}`,
      }));
    default:
      return [];
  }
}

const serviceIconMap = {
  roof: HomeIcon,
  siding: Layers,
  masonry: Hammer,
  chimney: Flame,
  deck: TreePine,
  patio: LayoutGrid,
  bathroom: Bath,
} as const;

// Short one-line blurb per service for the expanded dropdown.
const serviceBlurb: Record<string, string> = {
  roofing: "GAF & Owens Corning authorized replacement, repair & emergency leak response.",
  siding: "James Hardie® fiber cement, CertainTeed® vinyl, insulated systems.",
  masonry: "Brick, stone, repointing, foundations & paver driveways.",
  chimneys: "CSIA-certified restoration, rebuilds, flashing & liners.",
  decks: "Trex® & TimberTech® composite, marine-grade hardware.",
  "bathroom-remodeling": "Walk-in showers, custom tile, full gut & rebuild.",
  patios: "Techo-Bloc, Cambridge & Belgard paver specialists.",
};

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [hoveredService, setHoveredService] = useState<string>(SERVICES[0]?.slug ?? "");
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const servicesDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  // Close services dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (servicesDropdownRef.current && !servicesDropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      {/* Top utility bar */}
      <div className="hidden lg:block bg-navy text-white/80 text-[13px]">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center h-10">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-gold" />
              {SITE_CONFIG.email}
            </span>
            <span>{SITE_CONFIG.hours}</span>
          </div>
          <div className="flex items-center gap-6">
            <span>Serving {SITE_CONFIG.serviceAreas} &bull; Licensed &amp; Insured</span>
            <a
              href={`tel:${SITE_CONFIG.phoneRaw}`}
              className="flex items-center gap-1.5 text-gold font-semibold hover:text-gold-light transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              {SITE_CONFIG.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white shadow-md"
            : "bg-white"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[72px]">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 shrink-0">
              <Image
                src="/logo.png"
                alt={`${SITE_CONFIG.companyName} Logo`}
                width={80}
                height={80}
                className="rounded-full"
                priority
              />
              <div className="leading-tight hidden sm:block">
                <span className="text-navy font-extrabold text-[15px] tracking-tight block">
                  Build Pro
                </span>
                <span className="text-slate-400 text-[10px] font-medium uppercase tracking-[0.1em]">
                  Solutions
                </span>
              </div>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map((link) =>
                link.label === "Services" ? (
                  <div key={link.href} className="relative" ref={servicesDropdownRef}>
                    <button
                      onClick={() => setServicesOpen(!servicesOpen)}
                      className="relative px-4 py-2 text-[14px] font-bold text-slate-600 hover:text-navy transition-colors group flex items-center gap-1"
                    >
                      {link.label}
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          servicesOpen ? "rotate-180" : ""
                        }`}
                      />
                      <span className="absolute bottom-0 left-4 right-4 h-[2px] bg-gold scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                    </button>

                    <AnimatePresence>
                      {servicesOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.15 }}
                          className="absolute top-full left-0 mt-3 w-[780px] bg-white rounded-xl shadow-2xl shadow-navy/20 border border-slate-100 overflow-hidden z-50"
                        >
                          {/* Header row */}
                          <div className="px-5 py-4 border-b border-slate-100 bg-off-white">
                            <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-gold">Our Services</p>
                            <p className="text-sm text-slate-600 mt-0.5">
                              Hover a service to see New Jersey counties we serve.
                            </p>
                          </div>

                          {/* Two-pane mega-menu */}
                          <div className="grid grid-cols-[1fr_1fr] divide-x divide-slate-100">
                            {/* Left pane: services list */}
                            <div className="p-2">
                              {SERVICES.map((service) => {
                                const Icon = serviceIconMap[service.icon as keyof typeof serviceIconMap] ?? HomeIcon;
                                const isActive = hoveredService === service.slug;
                                return (
                                  <Link
                                    key={service.slug}
                                    href={`/services/${service.slug}`}
                                    onMouseEnter={() => setHoveredService(service.slug)}
                                    onClick={() => setServicesOpen(false)}
                                    className={`group flex items-center gap-3 p-2.5 rounded-md transition-colors ${
                                      isActive ? "bg-off-white" : "hover:bg-off-white"
                                    }`}
                                  >
                                    <div className={`w-9 h-9 rounded-md flex items-center justify-center shrink-0 transition-colors ${
                                      isActive ? "bg-navy" : "bg-navy/5 group-hover:bg-navy"
                                    }`}>
                                      <Icon className={`w-4 h-4 transition-colors ${
                                        isActive ? "text-gold" : "text-navy group-hover:text-gold"
                                      }`} />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                      <p className={`font-bold text-sm transition-colors ${
                                        isActive ? "text-gold" : "text-navy group-hover:text-gold"
                                      }`}>
                                        {service.title}
                                      </p>
                                    </div>
                                    <ChevronRight className={`w-4 h-4 text-slate-300 transition-all ${
                                      isActive ? "text-gold translate-x-0.5" : ""
                                    }`} />
                                  </Link>
                                );
                              })}
                            </div>

                            {/* Right pane: counties for hovered service */}
                            <div className="p-5 bg-off-white/40">
                              {(() => {
                                const activeService = SERVICES.find((s) => s.slug === hoveredService) ?? SERVICES[0];
                                const counties = countiesForService(activeService.slug);
                                return (
                                  <>
                                    <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-gold mb-1">
                                      {activeService.title} · Service Areas
                                    </p>
                                    <p className="text-[12px] text-slate-500 mb-4 leading-snug">
                                      {serviceBlurb[activeService.slug] ?? activeService.description.split(".")[0] + "."}
                                    </p>

                                    {counties.length > 0 ? (
                                      <div className="grid grid-cols-2 gap-1">
                                        {counties.map((c) => (
                                          <Link
                                            key={c.href}
                                            href={c.href}
                                            onClick={() => setServicesOpen(false)}
                                            className="group flex items-center gap-1.5 py-1.5 px-2 rounded-sm hover:bg-white transition-colors"
                                          >
                                            <MapPin className="w-3 h-3 text-gold shrink-0" />
                                            <span className="font-semibold text-navy text-[13px] group-hover:text-gold transition-colors truncate">
                                              {c.name}
                                            </span>
                                          </Link>
                                        ))}
                                      </div>
                                    ) : (
                                      <p className="text-[12px] text-slate-400 italic">
                                        Available statewide — contact us for a free estimate.
                                      </p>
                                    )}

                                    <Link
                                      href={`/services/${activeService.slug}`}
                                      onClick={() => setServicesOpen(false)}
                                      className="mt-5 inline-flex items-center gap-1.5 text-[12px] font-bold text-navy hover:text-gold transition-colors"
                                    >
                                      View {activeService.title} page
                                      <ArrowRight className="w-3.5 h-3.5" />
                                    </Link>
                                  </>
                                );
                              })()}
                            </div>
                          </div>

                          {/* Footer */}
                          <div className="border-t border-slate-100 grid grid-cols-2">
                            <Link
                              href="/services"
                              onClick={() => setServicesOpen(false)}
                              className="flex items-center justify-center gap-2 py-4 text-sm font-bold text-navy hover:bg-off-white border-r border-slate-100 transition-colors"
                            >
                              View All Services
                              <ArrowRight className="w-4 h-4 text-gold" />
                            </Link>
                            <Link
                              href="/contact"
                              onClick={() => setServicesOpen(false)}
                              className="flex items-center justify-center gap-2 py-4 text-sm font-bold bg-navy text-white hover:bg-navy-light transition-colors"
                            >
                              Get a Free Estimate
                              <ArrowRight className="w-4 h-4 text-gold" />
                            </Link>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="relative px-4 py-2 text-[14px] font-bold text-slate-600 hover:text-navy transition-colors group"
                  >
                    {link.label}
                    <span className="absolute bottom-0 left-4 right-4 h-[2px] bg-gold scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                  </Link>
                )
              )}
            </nav>

            {/* CTA buttons */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href={`tel:${SITE_CONFIG.phoneRaw}`}
                className="flex items-center gap-2 text-navy font-semibold text-sm hover:text-blue transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-navy/5 flex items-center justify-center">
                  <Phone className="w-3.5 h-3.5 text-navy" />
                </div>
                {SITE_CONFIG.phone}
              </a>
              <Link
                href="/contact"
                className="bg-navy hover:bg-navy-light text-white px-5 py-2 rounded-lg text-sm font-semibold transition-all hover:shadow-lg hover:shadow-navy/20 flex items-center gap-1.5"
              >
                Free Estimate
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Mobile toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden w-10 h-10 flex items-center justify-center text-navy"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile overlay */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden fixed inset-0 top-[60px] bg-white z-40"
            >
              <div className="p-4 space-y-0.5 overflow-y-auto h-full">
                {NAV_LINKS.map((link) =>
                  link.label === "Services" ? (
                    <div key={link.href}>
                      <button
                        onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                        className="flex items-center justify-between w-full px-3 py-3 text-base font-medium text-slate-700 hover:text-navy hover:bg-slate-50 rounded-lg transition-colors"
                      >
                        {link.label}
                        <ChevronDown
                          className={`w-5 h-5 text-slate-300 transition-transform duration-200 ${
                            mobileServicesOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      <AnimatePresence>
                        {mobileServicesOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden"
                          >
                            <div className="pl-6 pb-2 space-y-0.5">
                              {SERVICES.map((service) => (
                                <Link
                                  key={service.slug}
                                  href={`/services/${service.slug}`}
                                  onClick={() => { setIsOpen(false); setMobileServicesOpen(false); }}
                                  className="flex items-center gap-2.5 px-3 py-2.5 text-sm text-slate-500 hover:text-navy rounded-lg hover:bg-slate-50 transition-colors"
                                >
                                  <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                                  {service.title}
                                </Link>
                              ))}
                              <Link
                                href="/services"
                                onClick={() => { setIsOpen(false); setMobileServicesOpen(false); }}
                                className="flex items-center gap-2 px-3 py-2.5 text-sm font-semibold text-navy"
                              >
                                View All Services
                                <ChevronRight className="w-4 h-4" />
                              </Link>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="flex items-center justify-between px-3 py-3 text-base font-medium text-slate-700 hover:text-navy hover:bg-slate-50 rounded-lg transition-colors"
                    >
                      {link.label}
                      <ChevronRight className="w-5 h-5 text-slate-300" />
                    </Link>
                  )
                )}
                <div className="pt-4 border-t border-slate-100 space-y-2.5 mt-3">
                  <a
                    href={`tel:${SITE_CONFIG.phoneRaw}`}
                    className="flex items-center justify-center gap-2 text-navy font-semibold py-2.5 text-sm"
                  >
                    <Phone className="w-4 h-4" /> {SITE_CONFIG.phone}
                  </a>
                  <Link
                    href="/contact"
                    onClick={() => setIsOpen(false)}
                    className="block bg-navy text-white text-center py-3 rounded-lg font-semibold text-base"
                  >
                    Get Free Estimate
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
