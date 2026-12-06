"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

const faqs = [
  {
    id: "included",
    question: "What's included in an interior detail?",
    answer:
      "A full interior detail covers deep vacuuming of carpets and seats, steam cleaning of fabric and leather, dashboard and trim conditioning, interior glass, vents, and a final odor treatment. Every panel is hand-finished.",
  },
  {
    id: "timing",
    question: "How long does an interior detail take?",
    answer:
      "Most interior details take between three and five hours depending on vehicle size and condition. Heavily soiled cabins or pet hair removal may extend the appointment, and we confirm timing before work begins.",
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
      "Use the quote button on this page for an instant pre-filled request, or send us a message through the contact form. We confirm scope, timing, and pricing before your appointment is locked in.",
  },
];

const quickQuestions = [
  "What's included in an interior detail?",
  "How long does an interior detail take?",
  "Do you serve Paradise Valley and Phoenix?",
  "How do I book or request a quote?",
];

export default function WlrTemplatesLocalServicesFaq() {
  const [open, setOpen] = useState<string | null>("included");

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
          </div>

          {/* Right column: accordion */}
          <div>
            <div className="divide-y divide-black/10 border-y border-black/10">
              {faqs.map((faq) => {
                const isOpen = open === faq.id;
                return (
                  <div key={faq.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${faq.id}`}
                      onClick={() => setOpen(isOpen ? null : faq.id)}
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
                      aria-live="polite"
                      className={`overflow-hidden transition-opacity duration-200 ${
                        isOpen ? "opacity-100" : "hidden opacity-0"
                      }`}
                    >
                      <p className="pb-5 pr-8 text-sm leading-relaxed text-neutral-700">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8">
              <Button
                asChild
                variant="outline"
                className="border-black/20 bg-transparent text-white hover:bg-black/5"
              >
                <Link href="/faq">View All FAQs</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
