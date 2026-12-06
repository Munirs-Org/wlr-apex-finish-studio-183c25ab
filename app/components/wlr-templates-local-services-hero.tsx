"use client";

import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const keyPoints = [
  "Interior, exterior, and full car detailing",
  "PPF clear bra and multi-stage paint correction",
  "Serving Scottsdale, Paradise Valley, and Phoenix",
];

export default function WlrTemplatesLocalServicesHero() {
  return (
    <section
      aria-labelledby="interior-detail-hero-heading"
      className="wlr-bg-studio-glow relative isolate overflow-hidden bg-[var(--background)]"
    >
      {/* Full-bleed macro interior photograph */}
      <div className="absolute inset-0 -z-10">
        <img
          src="/assets/interior-detail-hero.webp"
          alt="Macro view of a freshly detailed luxury car interior in Scottsdale, AZ"
          className="absolute inset-0 h-full w-full object-cover object-center"
          loading="eager"
          decoding="sync"
        />
        {/* Light directional contrast scrim, never a heavy flat wash */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/20 to-black/35"
        />
      </div>

      <div className="relative flex min-h-[85svh] items-center justify-center py-20 md:py-28">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 px-6 text-center md:px-12">
          <p className="text-xs uppercase tracking-[0.2em] text-amber-400">
            Apex Finish Studio, Scottsdale AZ
          </p>

          <h1
            id="interior-detail-hero-heading"
            className="font-display text-4xl tracking-tight text-white text-balance md:text-6xl"
          >
            Interior Detail in Scottsdale
          </h1>

          <p className="max-w-2xl text-base text-neutral-300 md:text-lg">
            Precision detailing studio for interior detail, full car detailing,
            PPF, paint correction, and ceramic coating.
          </p>

          <ul className="flex flex-col items-center gap-2">
            {keyPoints.map((point) => (
              <li
                key={point}
                className="flex items-center gap-2 text-sm text-neutral-200"
              >
                <Check
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-amber-400"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="mt-2 flex flex-wrap items-center justify-center gap-6">
            <Button
              type="button"
              data-open-quote="Interior Detail"
              data-quote-mode="book"
              className="bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2"
            >
              Book a Detail
            </Button>
            <button
              type="button"
              data-open-quote="Interior Detail"
              data-quote-mode="quote"
              className="text-base font-medium text-white underline underline-offset-4 transition-colors hover:text-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2"
            >
              Request Quote
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}