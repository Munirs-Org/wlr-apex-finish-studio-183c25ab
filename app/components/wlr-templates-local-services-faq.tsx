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
      "Every interior detail covers a full vacuum of carpets, mats, and seats, steam cleaning of hard surfaces, leather cleaning and conditioning, glass cleaned streak-free inside and out, and detail work on vents, crevices, and trim. Heavily soiled cabins can add extraction or odor treatment.",
  },
  {
    id: "timing",
    question: "How long does an interior detail take?",
    answer:
      "Most interior details take between three and five hours depending on vehicle size and condition. Exotics and vehicles with heavy pet hair, staining, or odor work may run longer, and we confirm timing with you before the appointment.",
  },
  {
    id: "coverage",
    question: "Do you serve Paradise Valley and Phoenix?",
    answer:
      "Yes. Apex Finish Studio serves Scottsdale, AZ, Paradise Valley, AZ, and Phoenix, AZ from our studio at 7420 E Camelback Rd, Suite 110, Scottsdale, AZ 85251. Drop-off is standard, and pickup arrangements can be discussed when you book.",
  },
  {
    id: "booking",
    question: "How do I book or request a quote?",
    answer:
      "Use the quote button on this page for an instant pre-filled request, or send us a note through the contact form. We confirm scope, timing, and pricing before any work begins.",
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
      aria-labelledby="faq-accordion-heading"
      className="w-full bg-[var(--surface-alt)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Left: heading and quick questions */}
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--primary)]">
              Service &amp; Location FAQ
            </p>
            <h2
              id="faq-accordion-heading"
              className="mt-3 font-display text-3xl tracking-tight text-[var(--foreground)] md:text-4xl"
            >
              Interior Detailing FAQ
            </h2>
            <p className="mt-4 max-w-md text-base text-[var(--foreground)]/70">
              Straight answers on scope, timing, and coverage before you book.
            </p>

            <ul className="mt-8 space-y-3 border-t border-[var(--border)] pt-6">
              {quickQuestions.map((q) => (
                <li key={q} className="flex items-start gap-3 text-sm text-[var(--foreground)]/80">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--primary)]"
                  />
                  <span>{q}</span>
                </li>
              ))}
            </ul>

            <Button asChild variant="outline" className="mt-8">
              <Link href="/faq">View All FAQs</Link>
            </Button>
          </div>

          {/* Right: accordion */}
          <div className="divide-y divide-[var(--border)] rounded-xl border border-[var(--border)] bg-[var(--surface)]">
            {faqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div key={faq.id}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${faq.id}`}
                      onClick={() => setOpenId(isOpen ? null : faq.id)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left font-display text-base text-[var(--foreground)] transition-colors hover:text-[var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] md:px-6"
                    >
                      <span className="text-balance">{faq.question}</span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-4 w-4 shrink-0 text-[var(--primary)] transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </h3>
                  <div
                    id={`faq-panel-${faq.id}`}
                    aria-live="polite"
                    hidden={!isOpen}
                    className="px-5 pb-5 text-sm leading-relaxed text-[var(--foreground)]/70 md:px-6"
                  >
                    {faq.answer}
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
