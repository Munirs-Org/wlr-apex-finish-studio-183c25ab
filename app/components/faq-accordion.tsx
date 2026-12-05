"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "What services does Apex Finish Studio offer in Scottsdale?",
    a: "We provide interior detail, exterior detail, full car detailing, PPF clear bra installation, multi-stage paint correction, and ceramic coating for daily drivers, luxury vehicles, and exotics.",
  },
  {
    q: "What is paint correction, and when is it needed?",
    a: "Paint correction is a multi-stage machine polishing process that removes swirl marks, oxidation, and light scratches from your clear coat. It is typically needed before applying a ceramic coating or PPF so the finish underneath is flawless.",
  },
  {
    q: "How long do ceramic coatings last?",
    a: "A professionally applied ceramic coating forms a durable, hydrophobic layer that protects against UV exposure, road grime, and Arizona sun for years with proper maintenance. We recommend a maintenance wash schedule to maximize its lifespan.",
  },
  {
    q: "Is paint protection film (PPF) necessary for exotic cars?",
    a: "For exotics and luxury vehicles, PPF is one of the best defenses against rock chips, sand abrasion, and parking lot scuffs. It preserves factory paint and resale value, especially on high-impact areas like the front bumper, hood, and mirrors.",
  },
  {
    q: "Do you provide on-site detailing or require drop-off?",
    a: "Our studio operates from 7420 E Camelback Rd, Suite 110, Scottsdale, AZ 85251, where every vehicle receives controlled, precision work. Contact us to discuss scheduling and drop-off arrangements for your detail.",
  },
];

export default function FaqAccordion() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="wlr-bg-studio-glow bg-surface py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-3xl">
          <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">
            Common Questions
          </p>
          <h2 className="mt-3 font-display text-3xl md:text-4xl tracking-tight text-primary-foreground">
            Explore Luxury Car Detailing Faq
          </h2>
          <p className="mt-4 text-base text-neutral-300">
            Straight answers on our services, process, scheduling, and coverage
            across Scottsdale and the Greater Phoenix Valley.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-3xl" aria-live="polite">
          <ul className="border-t border-border">
            {faqs.map((item, i) => {
              const isOpen = open === i;
              return (
                <li key={item.q} className="border-b border-border">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    id={`faq-trigger-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md"
                  >
                    <span className="font-display text-base md:text-lg text-primary-foreground">
                      {item.q}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-5 w-5 shrink-0 text-primary transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-trigger-${i}`}
                    className={`grid transition-all duration-200 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-6 pr-10 text-base leading-relaxed text-neutral-300">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
