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
      "A full interior detail covers deep vacuuming, steam cleaning of upholstery and carpets, leather conditioning, dashboard and trim care, interior glass, and odor treatment. Every panel, seam, and vent is hand-finished before the vehicle is returned.",
  },
  {
    id: "timing",
    question: "How long does an interior detail take?",
    answer:
      "Most interior details take between three and five hours depending on vehicle size and condition. Heavily soiled cabins or pet hair removal can extend the appointment, and we confirm timing up front before work begins.",
  },
  {
    id: "coverage",
    question: "Do you serve Paradise Valley and Phoenix?",
    answer:
      "Yes. Apex Finish Studio serves Scottsdale, AZ, Paradise Valley, AZ, and Phoenix, AZ from our studio at 7420 E Camelback Rd, Suite 110, Scottsdale, AZ 85251.",
  },
  {
    id: "booking",
    question: "How do I book or request a quote?",
    answer:
      "Request a quote directly through the quote button on this page or send us a note through the contact form. We confirm scope, timing, and pricing before any appointment is locked in.",
  },
];

const quickQuestions = [
  "What's included in an interior detail?",
  "How long does an interior detail take?",
  "Do you serve Paradise Valley and Phoenix?",
  "How do I book or request a quote?",
];

export default function WlrTemplatesLocalServicesFaq() {
  const [openId, setOpenId] = useState<string | null>("included");

  return (
    <section
      id="faq-accordion"
      aria-labelledby="faq-heading"
      className="w-full bg-[#1d2025] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Left column: heading + quick questions */}
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#e0a32e]">
              Service &amp; Location FAQ
            </p>
            <h2
              id="faq-heading"
              className="mt-3 font-display text-3xl tracking-tight text-[#f2efe9] md:text-4xl"
            >
              Interior Detailing FAQ
            </h2>
            <p className="mt-4 max-w-md text-base text-[#b9b4aa]">
              Straight answers on scope, timing, and coverage before you book.
            </p>

            <ul className="mt-8 space-y-3">
              {quickQuestions.map((q) => (
                <li key={q} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e0a32e]"
                  />
                  <span className="text-sm text-[#d8d3c9]">{q}</span>
                </li>
              ))}
            </ul>

            <Button
              asChild
              variant="outline"
              className="mt-8 border-[#2a2d33] bg-transparent text-[#f2efe9] hover:bg-[#14161a] hover:text-[#f2efe9]"
            >
              <Link href="/faq">
                View All FAQs
                <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          {/* Right column: accordion */}
          <div className="divide-y divide-[#2a2d33] rounded-xl border border-[#2a2d33] bg-[#14161a]">
            {faqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${faq.id}`}
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e0a32e]"
                  >
                    <span className="font-display text-base text-[#f2efe9] md:text-lg">
                      {faq.question}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-5 w-5 shrink-0 text-[#e0a32e] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div
                    id={`faq-panel-${faq.id}`}
                    aria-live="polite"
                    className={`overflow-hidden px-6 transition-all duration-200 ${
                      isOpen ? "max-h-64 pb-6 opacity-100" : "max-h-0 opacity-0"
                    }`}
                  >
                    <p className="text-sm leading-relaxed text-[#b9b4aa]">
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