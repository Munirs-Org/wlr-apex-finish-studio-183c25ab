"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";

const faqs = [
  {
    q: "How long until I can drive the car?",
    a: "You can drive home the same day. The coating reaches full cure over 5 to 7 days, and we ask that you keep the car dry and out of sprinklers during that window. We hand you a printed cure card at pickup so the schedule is never a guess.",
  },
  {
    q: "What does the 5-year warranty actually cover?",
    a: "It covers coating failure: peeling, flaking, or premature loss of hydrophobic performance under normal daily driving. It does not cover paint damage from collisions, neglect, or automated brush washes. Warranty terms are registered in your name with the manufacturer at delivery.",
  },
  {
    q: "Do I still need to wash the car?",
    a: "Yes, but far less often and far faster. The coated surface sheds water and dirt, so a two-bucket hand wash every few weeks keeps it looking freshly corrected. We include a care kit and a walkthrough of safe washing technique at pickup.",
  },
  {
    q: "Is paint correction really included, or is it an upsell?",
    a: "It is included, line by line, in the package breakdown above. Multi-stage machine polishing is performed until the paint meets our defect standard under inspection lighting, and the coating is only applied to corrected panels.",
  },
  {
    q: "How many bays are available this spring?",
    a: "The spring release is limited to a fixed number of bay slots per week so each vehicle gets uninterrupted studio time. When a week fills, the next available week is quoted honestly rather than overbooked.",
  },
];

export default function SpringCeramicV2Editorial() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="spring-ceramic-v2-editorial"
      aria-labelledby="spring-ceramic-v2-editorial-heading"
      className="border-t border-[var(--border)] bg-[var(--surface)]"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-28">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <div className="min-w-0">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--muted-foreground)]">
              FAQ
            </p>
            <h2
              id="spring-ceramic-v2-editorial-heading"
              className="mt-3 font-display text-3xl font-semibold tracking-[-0.02em] text-[var(--foreground)] md:text-4xl"
            >
              Questions, Answered
            </h2>
            <p className="mt-5 max-w-[65ch] text-base leading-relaxed text-[var(--muted-foreground)]">
              Curing time, maintenance, and warranty, answered the way we
              answer them across the counter. If something is still unclear,
              ask us directly.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex whitespace-nowrap rounded-[10px] border border-[var(--border)] bg-[var(--background)] px-6 py-3 text-sm font-medium text-[var(--foreground)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
            >
              Ask Us Directly
            </Link>
          </div>

          <div className="min-w-0 divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {faqs.map((faq, i) => {
              const isOpen = open === i;
              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`spring-faq-panel-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full min-w-0 items-center justify-between gap-4 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--primary)]"
                  >
                    <span className="min-w-0 text-base font-medium text-[var(--foreground)]">
                      {faq.q}
                    </span>
                    <Plus
                      aria-hidden="true"
                      className={`h-5 w-5 shrink-0 text-[var(--primary)] transition-transform duration-200 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    />
                  </button>
                  <div
                    id={`spring-faq-panel-${i}`}
                    hidden={!isOpen}
                    className="pb-6"
                  >
                    <p className="max-w-[65ch] text-sm leading-relaxed text-[var(--muted-foreground)]">
                      {faq.a}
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
