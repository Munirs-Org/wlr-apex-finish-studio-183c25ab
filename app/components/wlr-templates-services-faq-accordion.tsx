import Link from "next/link";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "How long does an Interior Detail typically take?",
    a: "Most cabins are completed in 4 to 6 hours depending on vehicle size, condition, and the level of stain or pet-hair removal required.",
  },
  {
    q: "Can you remove tough upholstery stains?",
    a: "Yes, we use pH-balanced extractors and targeted spot treatments safe for leather, Alcantara, and fabric upholstery.",
  },
  {
    q: "What products are used on delicate surfaces?",
    a: "Only pH-neutral, UV-safe cleaners and conditioners rated for premium automotive interiors, so trim and leather stay protected.",
  },
  {
    q: "Are child safety seats cleaned as well?",
    a: "Seats are cleaned on request and reinstalled per manufacturer anchor instructions once the cabin is fully dry.",
  },
];

export default function WlrTemplatesServicesFaqAccordion() {
  return (
    <section
      id="service-faq"
      aria-labelledby="service-faq-heading"
      className="wlr-bg-editorial-rules w-full bg-[#f5f0e6] py-20 md:py-28"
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
            <p className="mt-4 text-sm text-[#4a4f5a]">
              Straight answers on timing, stains, products, and care before you
              book.
            </p>
            <Link
              href="/faq"
              className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-[#14161a] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e0a32e]"
            >
              View all FAQs <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="md:col-span-8">
            <div className="divide-y divide-black/10 border-y border-black/10">
              {faqs.map((item) => (
                <details key={item.q} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left font-display text-base text-[#14161a] transition-colors hover:text-[#e0a32e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e0a32e] [&::-webkit-details-marker]:hidden">
                    <span className="text-balance">{item.q}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-[#4a4f5a] transition-transform duration-200 group-open:rotate-180"
                    />
                  </summary>
                  <div
                    aria-live="polite"
                    className="pb-5 pr-8 text-sm leading-relaxed text-[#4a4f5a]"
                  >
                    {item.a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
