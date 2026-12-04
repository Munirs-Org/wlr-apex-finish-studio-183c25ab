"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

const faqs = [
  {
    q: "What is recommended for new cars in Scottsdale?",
    a: "Ceramic coating for gloss plus PPF against rock chips.",
  },
  {
    q: "Ceramic coating vs PPF?",
    a: "Ceramic is a bonded liquid polymer for shine; PPF is a thick physical film.",
  },
  {
    q: "Do you serve Paradise Valley?",
    a: "Yes, premium mobile detailing across Paradise Valley and Scottsdale.",
  },
  {
    q: "How long does paint correction take?",
    a: "Typically 1-2 days depending on vehicle condition.",
  },
];

export default function WlrTemplatesServiceAreasFaq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="bg-surface py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
            {"// Local FAQ"}
          </p>
          <h2 className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
            Questions From Valley Drivers
          </h2>
          <p className="mt-3 text-sm md:text-base text-muted-foreground">
            Straight answers on coatings, film, and scheduling.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <div
                key={item.q}
                className="overflow-hidden rounded-xl border border-border bg-background"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                  id={`faq-trigger-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span className="text-sm md:text-base font-medium text-foreground">
                    {item.q}
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-4 w-4 shrink-0 text-primary transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  id={`faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`faq-trigger-${i}`}
                  hidden={!isOpen}
                  className="px-5 pb-5"
                >
                  <p className="text-sm text-muted-foreground">{item.a}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10">
          <Button
            type="button"
            size="lg"
            data-open-quote="Book a Detail"
            data-quote-mode="book"
            className="bg-primary text-primary-foreground whitespace-nowrap"
          >
            Book a Detail
          </Button>
        </div>
      </div>
    </section>
  );
}
