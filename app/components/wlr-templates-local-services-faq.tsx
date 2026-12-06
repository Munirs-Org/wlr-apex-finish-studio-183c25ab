"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const faqs = [
  {
    q: "What's included in an interior detail?",
    a: "Every interior detail covers a full vacuum of carpets, mats, seats, and trunk, steam cleaning of hard surfaces, leather conditioning, glass cleaned inside and out, and vent and crevice detailing. Stain extraction and odor treatment are added where the cabin needs them.",
  },
  {
    q: "How long does an interior detail take?",
    a: "Most interior details take between two and four hours depending on vehicle size and condition. Heavily soiled cabins or pet hair removal can run longer, and we confirm the time window with you before starting.",
  },
  {
    q: "Do you serve Paradise Valley and Phoenix?",
    a: "Yes. Apex Finish Studio serves Scottsdale, AZ, Paradise Valley, AZ, and Phoenix, AZ from our studio at 7420 E Camelback Rd, Suite 110, Scottsdale, AZ 85251.",
  },
  {
    q: "How do I book or request a quote?",
    a: "Use the Get a Quote button anywhere on this page to open a short request form, or send us a note through the contact page. We confirm scope, timing, and pricing before any work begins.",
  },
];

const quickQuestions = [
  "What's included in an interior detail?",
  "How long does an interior detail take?",
  "Do you serve Paradise Valley and Phoenix?",
  "How do I book or request a quote?",
];

export default function WlrTemplatesLocalServicesFaq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="w-full bg-[#1d2025] py-20 md:py-28"
      aria-labelledby="faq-heading"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Left: heading and quick questions */}
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#e0a32e]">
              Service &amp; Location FAQ
            </p>
            <h2
              id="faq-heading"
              className="mt-3 font-display text-3xl md:text-4xl tracking-tight text-[#f2efe9]"
            >
              Interior Detailing FAQ
            </h2>
            <p className="mt-4 max-w-md text-base text-[#b9b4aa]">
              Straight answers on scope, timing, and coverage before you book.
            </p>

            <ul className="mt-8 space-y-3">
              {quickQuestions.map((qq) => (
                <li key={qq} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e0a32e]"
                  />
                  <span className="text-sm text-[#d8d3c9]">{qq}</span>
                </li>
              ))}
            </ul>

            <Button asChild variant="outline" className="mt-8">
              <Link
                href="/faq"
                className="inline-flex items-center gap-2 whitespace-nowrap"
              >
                View All FAQs
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          {/* Right: accordion of four answered items */}
          <div className="divide-y divide-[#2a2d33] rounded-xl border border-[#2a2d33] bg-[#14161a]">
            {faqs.map((item, i) => {
              const isOpen = open === i;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    id={`faq-trigger-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e0a32e] focus-visible:ring-offset-2 focus-visible:ring-offset-[#14161a]"
                  >
                    <span className="font-display text-base md:text-lg text-[#f2efe9]">
                      {item.q}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-5 w-5 shrink-0 text-[#e0a32e] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-trigger-${i}`}
                    aria-live="polite"
                    hidden={!isOpen}
                    className="px-5 pb-5"
                  >
                    <p className="text-sm leading-relaxed text-[#b9b4aa]">
                      {item.a}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}