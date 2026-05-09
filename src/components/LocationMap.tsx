import { MapPin, Phone, Clock, Shield } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

interface LocationMapProps {
  /** Location the map should center on, e.g. "Rumson, NJ 07760" or "Bergen County, NJ". */
  location: string;
  /** Optional label shown above the heading (e.g. "Service Area", "Coverage Area"). */
  eyebrow?: string;
  /** Main heading (e.g. "Serving Rumson & Surrounding Areas"). */
  heading?: string;
  /** Supporting copy below the heading. */
  description?: string;
  /** Zoom level for the Google Maps embed (11-14 works well). Default: 12 */
  zoom?: number;
}

export default function LocationMap({
  location,
  eyebrow = "Service Area",
  heading,
  description,
  zoom = 12,
}: LocationMapProps) {
  const query = encodeURIComponent(location);
  const mapSrc = `https://maps.google.com/maps?q=${query}&t=&z=${zoom}&ie=UTF8&iwloc=&output=embed`;
  const directionsHref = `https://www.google.com/maps/search/?api=1&query=${query}`;

  return (
    <section className="bg-off-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Copy column */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 text-gold font-semibold text-xs uppercase tracking-[0.15em] mb-3">
              <MapPin className="w-3.5 h-3.5" /> {eyebrow}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-4">
              {heading ?? `Serving ${location}`}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
              {description ??
                `Our licensed crews mobilize daily throughout ${location} and the surrounding neighborhoods. Free on-site estimates, 48-hour written proposals, and 24/7 emergency response.`}
            </p>

            <ul className="space-y-3 mb-6 text-sm">
              <li className="flex items-start gap-3 text-slate-700">
                <Clock className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <span>{SITE_CONFIG.hours}</span>
              </li>
              <li className="flex items-start gap-3 text-slate-700">
                <Shield className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <span>Licensed &amp; fully insured · 25-year workmanship warranty</span>
              </li>
              <li className="flex items-start gap-3 text-slate-700">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <span>
                  {SITE_CONFIG.address}, {SITE_CONFIG.city}, {SITE_CONFIG.state} {SITE_CONFIG.zip}
                </span>
              </li>
            </ul>

            <div className="flex flex-wrap gap-3">
              <a
                href={`tel:${SITE_CONFIG.phoneRaw}`}
                className="inline-flex items-center gap-2 bg-navy hover:bg-navy-light text-white px-5 py-2.5 rounded-sm text-sm font-bold transition-colors"
              >
                <Phone className="w-4 h-4" />
                {SITE_CONFIG.phone}
              </a>
              <a
                href={directionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-navy text-navy hover:bg-navy hover:text-white px-5 py-2.5 rounded-sm text-sm font-bold transition-colors"
              >
                Get Directions
              </a>
            </div>
          </div>

          {/* Map column */}
          <div className="lg:col-span-7">
            <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] rounded-sm overflow-hidden border border-slate-200 shadow-sm bg-slate-100">
              <iframe
                src={mapSrc}
                title={`Map of ${location}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="absolute inset-0 w-full h-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
