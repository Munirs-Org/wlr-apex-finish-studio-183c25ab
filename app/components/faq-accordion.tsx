"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What services does Apex Finish Studio offer in Scottsdale?",
    answer:
      "We provide interior detail, exterior detail, and full car detailing, plus PPF clear bra installation, multi-stage paint correction, and ceramic coating for daily drivers, luxury vehicles, and exotics.",
  },
  {
    question: "What is paint correction, and when is it needed?",
    answer:
      "Paint correction is a multi-stage machine polishing process that removes swirl marks, light scratches, and oxidation from your clear coat. It is typically needed before ceramic coating or PPF installation so the finish underneath is flawless.",
  },
  {
    question: "How long do ceramic coatings last?",
    answer:
      "A professionally applied ceramic coating forms a durable, hydrophobic layer that protects your paint for years with proper maintenance. We walk every client through aftercare so the coating performs at its best.",
  },
  {
    question: "Is paint protection film (PPF) necessary for exotic cars?",
    answer:
      "For exotics and luxury vehicles, PPF is one of the best defenses against rock chips, road debris, and desert highway wear. It preserves the factory finish and resale value without altering the look of the paint.",
  },
  {
    question: "Do you provide on-site detailing or require drop-off?",
    answer:
      "We operate from our studio at 7420 E Camelback Rd, Suite 110, Scottsdale, AZ 85251. Drop-off is the standard flow, and we serve clients across Scottsdale, Paradise Valley, and Phoenix, AZ.",
  },
];

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq-accordion"
      aria-labelledby="faq-accordion-heading"
      className="wlr-bg-studio-glow w-full bg-[var(--background)] py-20 md:py-28"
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
          <p className="mt-4 text-base text-muted-foreground">
            Straight answers on our services, process, scheduling, and coverage
            across Scottsdale and the Greater Phoenix Valley.
          </p>
        </div>

        <div
          aria-live="polite"
          className="mx-auto mt-12 max-w-3xl border-t border-border"
        >
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={faq.question} className="border-b border-border">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    id={`faq-trigger-${i}`}
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
                  >
                    <span className="font-display text-base md:text-lg text-foreground">
                      {faq.question}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-5 w-5 shrink-0 text-[var(--primary)] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </h3>
                <div
                  id={`faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`faq-trigger-${i}`}
                  hidden={!isOpen}
                  className="pb-6 pr-10"
                >
                  <p className="text-base leading-relaxed text-muted-foreground">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
