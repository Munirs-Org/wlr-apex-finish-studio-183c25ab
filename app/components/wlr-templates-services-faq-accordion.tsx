import Link from "next/link";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "How long does an Interior Detail typically take?",
    a: "Most cabins are completed in 4 to 6 hours depending on vehicle size, condition, and the level of stain or pet hair removal required.",
  },
  {
    q: "Can you remove tough upholstery stains?",
    a: "Yes, we use pH-balanced extractors and targeted spot treatments safe for fabric, leather, and Alcantara, lifting most common spills and set-in stains.",
  },
  {
    q: "What products are used on delicate surfaces?",
    a: "Only pH-neutral, UV-safe cleaners and conditioners rated for automotive leather, trim, and screens, so nothing dries out or discolors your interior.",
  },
  {
    q: "Are child safety seats cleaned as well?",
    a: "Seats are cleaned on request and reinstalled per manufacturer anchor instructions, so everything is secured exactly as it was before service.",
  },
];

export default function WlrTemplatesServicesFaqAccordion() {
  return (
    <section
      id="service-faq"
      aria-labelledby="service-faq-heading"
      className="wlr-bg-editorial-rules bg-[var(--color-surface-alt)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Service FAQ
            </p>
            <h2
              id="service-faq-heading"
              className="mt-3 font-display text-3xl md:text-4xl tracking-tight text-foreground"
            >
              Interior Detail Questions
            </h2>
            <p className="mt-4 text-sm text-muted-foreground">
              Straight answers on timing, stains, products, and care before you
              book.
            </p>
            <Link
              href="/faq"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[var(--color-primary)] hover:underline"
            >
              View all FAQs
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          <div className="md:col-span-8">
            <div className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
              {faqs.map((item) => (
                <details key={item.q} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left font-display text-base md:text-lg text-foreground transition-colors hover:text-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-surface-alt)]">
                    <span className="text-balance">{item.q}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className="h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180"
                    />
                  </summary>
                  <div
                    aria-live="polite"
                    className="pb-5 pr-8 text-sm leading-relaxed text-muted-foreground"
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
