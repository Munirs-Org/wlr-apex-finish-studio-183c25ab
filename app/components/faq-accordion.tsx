"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "What services does Apex Finish Studio offer in Scottsdale?",
    a: "We provide interior detail, exterior detail, and full car detailing, plus PPF clear bra installation, multi-stage paint correction, and ceramic coating for daily drivers, luxury vehicles, and exotics.",
  },
  {
    q: "What is paint correction, and when is it needed?",
    a: "Paint correction is a multi-stage machine polishing process that removes swirl marks, light scratches, and oxidation from the clear coat. It is typically needed before applying ceramic coating or PPF so the surface underneath is flawless.",
  },
  {
    q: "How long do ceramic coatings last?",
    a: "A professionally applied ceramic coating forms a durable, hydrophobic layer that protects your paint for years with proper maintenance. We recommend a care routine at drop-off so the finish keeps its depth and gloss.",
  },
  {
    q: "Is paint protection film (PPF) necessary for exotic cars?",
    a: "For exotics and luxury vehicles, PPF is one of the best defenses against rock chips, road debris, and Arizona sun exposure. It preserves the factory finish and resale value on high-impact panels.",
  },
  {
    q: "Do you provide on-site detailing or require drop-off?",
    a: "We operate from our studio at 7420 E Camelback Rd, Suite 110, Scottsdale, AZ 85251. Drop-off is the standard so every vehicle receives controlled, studio-grade conditions. Contact us to discuss scheduling.",
  },
];

export default function FaqAccordion() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="faq-accordion"
      aria-labelledby="faq-accordion-heading"
      className="wlr-bg-studio-glow bg-[var(--background)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-3xl">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Common Questions
          </p>
          <h2
            id="faq-accordion-heading"
            className="mt-3 font-display text-3xl md:text-4xl tracking-tight text-white"
          >
            Explore Luxury Car Detailing Faq
          </h2>
          <p className="mt-4 max-w-xl text-base text-muted-foreground">
            Straight answers on our services, process, scheduling, and coverage
            across Scottsdale and the Greater Phoenix Valley.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-3xl" aria-live="polite">
          <dl className="border-t border-border">
            {faqs.map((item, i) => {
              const isOpen = open === i;
              return (
                <div key={item.q} className="border-b border-border">
                  <dt>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      id={`faq-trigger-${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left font-display text-base md:text-lg text-foreground transition-colors duration-200 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
                    >
                      <span className="text-balance">{item.q}</span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </dt>
                  <dd
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-trigger-${i}`}
                    hidden={!isOpen}
                    className="pb-6 pr-10 text-base leading-relaxed text-muted-foreground"
                  >
                    {item.a}
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
      </div>
    </section>
  );
}