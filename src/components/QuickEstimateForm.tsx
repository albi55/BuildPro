"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

type Props = {
  serviceTitle: string;
};

const SERVICES = ["Roofing", "Siding", "Decks", "Masonry", "Other / Multiple"] as const;

// Professional estimate-request panel. Submits via mailto: to info@buildpro-nj.com
// (no backend required).
export default function QuickEstimateForm({ serviceTitle }: Props) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(
    (SERVICES as readonly string[]).includes(serviceTitle) ? serviceTitle : "",
  );
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `Estimate Request — ${service || serviceTitle}`;
    const body =
      `Name: ${name}\n` +
      `Email: ${email}\n` +
      `Phone: ${phone}\n` +
      `Service: ${service || serviceTitle}\n\n` +
      `Message:\n${message}`;
    const href = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-slate-200 rounded-md shadow-2xl w-full max-w-lg ml-auto overflow-hidden"
    >
      {/* Navy header bar */}
      <div className="bg-navy px-6 sm:px-7 py-5 text-center">
        <span className="inline-block text-[10px] font-bold uppercase tracking-[0.2em] text-gold mb-1.5">
          Request a Quote
        </span>
        <h3 className="text-white font-extrabold text-xl sm:text-2xl leading-tight">
          Get Your Free Estimate
        </h3>
        <p className="text-slate-300 text-[13px] mt-1.5">
          No obligation · Response in 24 hours
        </p>
      </div>

      {/* Form body */}
      <div className="px-6 sm:px-7 py-6 space-y-4">
        <div>
          <label htmlFor="qef-name" className="block text-[11px] font-bold uppercase tracking-wider text-navy mb-1.5">
            Full Name
          </label>
          <input
            id="qef-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="John Smith"
            className="w-full px-3.5 py-2.5 rounded-sm bg-white border border-slate-300 text-navy placeholder:text-slate-400 text-sm focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all"
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          <div>
            <label htmlFor="qef-email" className="block text-[11px] font-bold uppercase tracking-wider text-navy mb-1.5">
              Email
            </label>
            <input
              id="qef-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-3.5 py-2.5 rounded-sm bg-white border border-slate-300 text-navy placeholder:text-slate-400 text-sm focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all"
            />
          </div>
          <div>
            <label htmlFor="qef-phone" className="block text-[11px] font-bold uppercase tracking-wider text-navy mb-1.5">
              Phone
            </label>
            <input
              id="qef-phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="(201) 555-0123"
              className="w-full px-3.5 py-2.5 rounded-sm bg-white border border-slate-300 text-navy placeholder:text-slate-400 text-sm focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all"
            />
          </div>
        </div>

        <div>
          <label htmlFor="qef-service" className="block text-[11px] font-bold uppercase tracking-wider text-navy mb-1.5">
            Service Needed
          </label>
          <select
            id="qef-service"
            required
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-sm bg-white border border-slate-300 text-navy text-sm focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all"
          >
            <option value="">Select a service…</option>
            {SERVICES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="qef-message" className="block text-[11px] font-bold uppercase tracking-wider text-navy mb-1.5">
            Project Details
          </label>
          <textarea
            id="qef-message"
            required
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us about your project…"
            className="w-full px-3.5 py-2.5 rounded-sm bg-white border border-slate-300 text-navy placeholder:text-slate-400 text-sm focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none resize-none transition-all"
          />
        </div>

        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 bg-gold hover:bg-gold-dark text-navy py-3.5 rounded-sm text-sm font-extrabold uppercase tracking-wider transition-all hover:shadow-lg hover:shadow-gold/30"
        >
          <Send className="w-4 h-4" />
          Send Estimate Request
        </button>
      </div>
    </form>
  );
}
