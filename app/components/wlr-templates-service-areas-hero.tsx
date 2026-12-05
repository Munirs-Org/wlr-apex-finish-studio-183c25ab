"use client";

import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const keyPoints = [
  "Serving Scottsdale, Paradise Valley & Phoenix",
  "PPF, paint correction & ceramic coating",
  "Daily drivers, luxury vehicles & exotics",
];

export default function WlrTemplatesServiceAreasHero() {
  return (
    <section
      className="wlr-bg-studio-glow relative overflow-hidden bg-[var(--background)]"
      aria-labelledby="service-areas-hero-heading"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 w-full h-full bg-gradient-to-b from-black/45 via-black/20 to-black/35"
      />
      <div className="relative z-10 flex min-h-[78svh] items-center justify-center py-20 md:py-28">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 px-6 text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-amber-400">
            Scottsdale, AZ
          </p>
          <h1
            id="service-areas-hero-heading"
            className="font-display text-4xl md:text-6xl tracking-tight text-primary-foreground"
          >
            Luxury Car Detailing in Scottsdale
          </h1>
          <p className="text-base md:text-lg text-neutral-300 max-w-2xl">
            Precision detailing studio serving Scottsdale, Paradise Valley, and
            Phoenix with interior, exterior, PPF, paint correction, and ceramic
            coating.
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
          <Button
            type="button"
            size="lg"
            data-open-quote="Luxury Car Detailing"
            data-quote-mode="book"
            className="mt-2 bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2"
          >
            Book a Detail
          </Button>
        </div>
      </div>
    </section>
  );
}
