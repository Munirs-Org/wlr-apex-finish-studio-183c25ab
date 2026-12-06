"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const faqs = [
  {
    id: "included",
    question: "What's included in an interior detail?",
    answer:
      "A full interior detail covers deep vacuuming of carpets, mats, and seats, steam cleaning and shampooing of fabric where needed, leather cleaning and conditioning, dashboard and trim care, interior glass, and odor treatment. Every panel, vent, and crevice is worked by hand.",
  },
  {
    id: "duration",
    question: "How long does an interior detail take?",
    answer:
      "Most interior details take between 3 and 5 hours depending on vehicle size and condition. Heavily soiled cabins or pet hair removal can extend the appointment, and we confirm the time estimate before any work begins.",
  },
  {
    id: "coverage",
    question: "Do you serve Paradise Valley and Phoenix?",
    answer:
      "Yes. Apex Finish Studio operates from Scottsdale, AZ and serves Scottsdale, Paradise Valley, AZ, and Phoenix, AZ. Studio drop-off and mobile appointments are both available across those areas.",
  },
  {
    id: "booking",
    question: "How do I book or request a quote?",
    answer:
      "Use the quote button on this page to open a short request form, or send a note through our contact page. We confirm scope, timing, and pricing before your appointment is locked in.",
  },
];

const quickQuestions = [
  "What's included in an interior detail?",
  "How long does an interior detail take?",
  "Do you serve Paradise Valley and Phoenix?",
  "How do I book or request a quote?",
];

export default function WlrTemplatesLocalServicesFaq() {
  const [openId, setOpenId] = useState<string | null>(faqs[0].id);

  return (
    <section
      id="faq-accordion"
      aria-labelledby="faq-accordion-heading"
      className="w-full bg-[#f2efe9] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Left column: heading and quick questions */}
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">
              Service &amp; Location FAQ
            </p>
            <h2
              id="faq-accordion-heading"
              className="mt-3 font-display text-3xl tracking-tight text-neutral-900 md:text-4xl"
            >
              Interior Detailing FAQ
            </h2>
            <p className="mt-4 max-w-md text-base text-neutral-700">
              Straight answers on scope, timing, and coverage before you book.
            </p>

            <ul className="mt-8 space-y-3 border-t border-black/10 pt-6">
              {quickQuestions.map((q) => (
                <li key={q} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e0a32e]"
                  />
                  <span className="text-sm text-neutral-700">{q}</span>
                </li>
              ))}
            </ul>

            <Button asChild variant="outline" className="mt-8">
              <Link href="/faq">
                View All FAQs
                <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          {/* Right column: accordion of four answered items */}
          <div className="divide-y divide-black/10 border-y border-black/10">
            {faqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${faq.id}`}
                    id={`faq-trigger-${faq.id}`}
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e0a32e] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f2efe9]"
                  >
                    <span className="font-display text-base text-neutral-900 md:text-lg">
                      {faq.question}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-5 w-5 shrink-0 text-neutral-500 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div
                    id={`faq-panel-${faq.id}`}
                    role="region"
                    aria-labelledby={`faq-trigger-${faq.id}`}
                    aria-live="polite"
                    className={`overflow-hidden transition-all duration-200 ${
                      isOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
                    }`}
                  >
                    <p className="pb-5 pr-8 text-base leading-relaxed text-neutral-700">
                      {faq.answer}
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