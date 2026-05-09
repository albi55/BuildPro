"use client";

import { useState } from "react";
import { Send, Phone } from "lucide-react";
import { SERVICES, SITE_CONFIG } from "@/lib/constants";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    projectType: "",
    budget: "",
    timeline: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-2xl p-12 text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <Send className="w-8 h-8 text-green-600" />
        </div>
        <h2 className="text-2xl font-bold text-navy mb-2">Thank You!</h2>
        <p className="text-slate-600 mb-4">
          We&apos;ve received your message and will get back to you within 24 hours
          with a detailed estimate.
        </p>
        <p className="text-sm text-slate-500">
          For urgent requests, call us directly at{" "}
          <a href={`tel:${SITE_CONFIG.phoneRaw}`} className="text-gold font-semibold">
            {SITE_CONFIG.phone}
          </a>
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
      <div className="bg-cream/50 rounded-xl p-4 border border-cream-dark/30 mb-2">
        <p className="text-sm text-slate-600">
          <strong className="text-navy">What to expect:</strong> After submitting,
          our team will review your project details, and a project manager will
          contact you within 24 hours to schedule a free on-site consultation.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className="block text-sm font-semibold text-navy mb-2">
            Full Name *
          </label>
          <input
            type="text"
            id="name"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-blue focus:ring-2 focus:ring-blue/10 outline-none transition-all text-slate-800"
            placeholder="John Smith"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-navy mb-2">
            Email *
          </label>
          <input
            type="email"
            id="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-blue focus:ring-2 focus:ring-blue/10 outline-none transition-all text-slate-800"
            placeholder="john@example.com"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="phone" className="block text-sm font-semibold text-navy mb-2">
            Phone *
          </label>
          <input
            type="tel"
            id="phone"
            required
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-blue focus:ring-2 focus:ring-blue/10 outline-none transition-all text-slate-800"
            placeholder="(201) 233-8921"
          />
        </div>
        <div>
          <label htmlFor="service" className="block text-sm font-semibold text-navy mb-2">
            Service Needed *
          </label>
          <select
            id="service"
            required
            value={formData.service}
            onChange={(e) => setFormData({ ...formData, service: e.target.value })}
            className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-blue focus:ring-2 focus:ring-blue/10 outline-none transition-all text-slate-800 bg-white"
          >
            <option value="">Select a service</option>
            {SERVICES.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.title}
              </option>
            ))}
            <option value="other">Other / Multiple Services</option>
          </select>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="budget" className="block text-sm font-semibold text-navy mb-2">
            Estimated Budget
          </label>
          <select
            id="budget"
            value={formData.budget}
            onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
            className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-blue focus:ring-2 focus:ring-blue/10 outline-none transition-all text-slate-800 bg-white"
          >
            <option value="">Select a range</option>
            <option value="under-5k">Under $5,000</option>
            <option value="5k-15k">$5,000 - $15,000</option>
            <option value="15k-30k">$15,000 - $30,000</option>
            <option value="30k-50k">$30,000 - $50,000</option>
            <option value="50k-100k">$50,000 - $100,000</option>
            <option value="100k+">$100,000+</option>
            <option value="not-sure">Not sure — need guidance</option>
          </select>
        </div>
        <div>
          <label htmlFor="timeline" className="block text-sm font-semibold text-navy mb-2">
            Desired Timeline
          </label>
          <select
            id="timeline"
            value={formData.timeline}
            onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
            className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-blue focus:ring-2 focus:ring-blue/10 outline-none transition-all text-slate-800 bg-white"
          >
            <option value="">Select a timeline</option>
            <option value="asap">ASAP / Emergency</option>
            <option value="1-2weeks">Within 1-2 weeks</option>
            <option value="1month">Within 1 month</option>
            <option value="1-3months">1-3 months</option>
            <option value="3-6months">3-6 months</option>
            <option value="planning">Just planning / getting quotes</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-navy mb-2">
          Project Details *
        </label>
        <textarea
          id="message"
          required
          rows={5}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-blue focus:ring-2 focus:ring-blue/10 outline-none transition-all text-slate-800 resize-none"
          placeholder="Tell us about your project — what work is needed, property type, any special requirements..."
        />
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <button
          type="submit"
          className="inline-flex items-center gap-2 bg-gold hover:bg-gold-dark text-navy px-8 py-3 sm:px-10 sm:py-4 rounded-lg text-base sm:text-lg font-bold transition-all hover:shadow-lg hover:shadow-gold/20"
        >
          <Send className="w-5 h-5" />
          Send Message
        </button>
        <p className="text-xs text-slate-400">
          We&apos;ll respond within 24 hours. Your information is private and will
          never be shared.
        </p>
      </div>
    </form>
  );
}
