"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "How long does an Interior Detail typically take?",
    a: "Most cabins are completed in 4 to 6 hours depending on vehicle size, soil level, and whether pet hair or heavy staining is present. Exotics and full-size SUVs can run longer, and we confirm timing before work begins.",
  },
  {
    q: "Can you remove tough upholstery stains?",
    a: "Yes, we use pH-balanced extractors and targeted spot treatments safe for leather, Alcantara, and fabric. Most coffee, food, and water stains lift fully, though permanent dye damage is always disclosed honestly.",
  },
  {
    q: "What products are used on delicate surfaces?",
    a: "Only pH-neutral, UV-safe cleaners and conditioners rated for automotive leather, trim, and screens. Nothing harsh ever touches your cabin, and every product is chosen for the specific material it treats.",
  },
  {
    q: "Are child safety seats cleaned as well?",
    a: "Seats are cleaned on request and reinstalled per manufacturer anchor instructions. We also vacuum and sanitize the mounting area beneath before the seat goes back in place.",
  },
];

export default function WlrTemplatesServicesFaqAccordion() {
  const [open, setOpen] = useState<number>(0);

  return (
    <section
      id="service-faq"
      aria-labelledby="service-faq-heading"
      className="wlr-bg-editorial-rules bg-[#f5f0e6] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <p className="text-xs uppercase tracking-[0.2em] text-[#4a4f5a]">
              Service FAQ
            </p>
            <h2
              id="service-faq-heading"
              className="mt-3 font-display text-3xl tracking-tight text-[#14161a] md:text-4xl"
            >
              Interior Detail Questions
            </h2>
            <p className="mt-4 max-w-sm text-sm text-[#4a4f5a]">
              Straight answers on timing, stains, products, and care before you
              book.
            </p>
            <Link
              href="/faq"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#14161a] underline decoration-[#e0a32e] decoration-2 underline-offset-4 transition-opacity hover:opacity-80"
            >
              View All FAQs
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          <div className="md:col-span-8">
            <div className="divide-y divide-black/10 border-y border-black/10">
              {faqs.map((faq, i) => {
                const isOpen = open === i;
                return (
                  <div key={faq.q}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`service-faq-panel-${i}`}
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#e0a32e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e0a32e] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f5f0e6]"
                    >
                      <span className="text-base font-medium text-[#14161a]">
                        {faq.q}
                      </span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-4 w-4 shrink-0 text-[#4a4f5a] transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <div
                      id={`service-faq-panel-${i}`}
                      aria-live="polite"
                      className={`grid transition-all duration-200 ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="pb-5 pr-8 text-sm leading-relaxed text-[#4a4f5a]">
                          {faq.a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}