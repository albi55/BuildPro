"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Search } from "lucide-react";
import type { FAQ_ITEMS } from "@/lib/constants";

type FAQItem = (typeof FAQ_ITEMS)[number];

function FAQAccordionItem({
  question,
  answer,
  isOpen,
  toggle,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  toggle: () => void;
}) {
  return (
    <div className="border border-slate-200 rounded-xl overflow-hidden">
      <button
        onClick={toggle}
        className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-cream/40 transition-colors"
      >
        <span className="font-semibold text-navy pr-4">{question}</span>
        <ChevronDown
          className={`w-5 h-5 text-gold shrink-0 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
      {isOpen && (
        <div className="px-6 pb-5 text-slate-600 leading-relaxed">{answer}</div>
      )}
    </div>
  );
}

export default function FAQClient({ items }: { items: readonly FAQItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredFAQ = searchTerm
    ? items.filter(
        (item) =>
          item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.answer.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : items;

  return (
    <>
      {/* Search */}
      <div className="mb-10">
        <div className="relative max-w-lg mx-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search questions..."
            className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-slate-200 focus:border-blue focus:ring-2 focus:ring-blue/10 outline-none transition-all text-slate-800"
          />
        </div>
      </div>

      {filteredFAQ.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-slate-500 text-lg mb-2">No matching questions found.</p>
          <p className="text-sm text-slate-400">
            Try a different search or{" "}
            <Link href="/contact" className="text-gold hover:underline font-semibold">
              contact us directly
            </Link>
            .
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredFAQ.map((item, i) => (
            <FAQAccordionItem
              key={i}
              question={item.question}
              answer={item.answer}
              isOpen={openIndex === i}
              toggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
      )}
    </>
  );
}
