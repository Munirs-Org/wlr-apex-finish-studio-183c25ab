"use client";

import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const keyPoints = [
  "Interior & exterior detail",
  "Multi-stage paint correction",
  "PPF & ceramic coating",
];

export default function HomeHero() {
  return (
    <section
      id="hero"
      aria-label="Luxury Car Detailing in Scottsdale"
      className="wlr-bg-studio-glow relative overflow-hidden bg-[var(--background)]"
    >
      {/* Full-bleed hero backdrop */}
      <div className="absolute inset-0">
        <img
          src="/assets/images/home__hero__background.webp"
          alt="Studio-lit macro of corrected dark car paint with ceramic gloss reflections"
          loading="eager"
          decoding="sync"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Light directional contrast scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/20 to-black/35"
        />
      </div>

      {/* Centered editorial copy & CTA overlay */}
      <div className="relative z-10 flex min-h-[78svh] items-center justify-center py-20 md:py-28">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 px-6 text-center md:px-12">
          <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">
            Apex Finish Studio, Scottsdale AZ
          </p>
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl tracking-tight text-white text-balance">
            Luxury Car Detailing in Scottsdale
          </h1>
          <p className="text-base md:text-lg text-neutral-200 max-w-2xl mx-auto">
            Precision detailing for daily drivers, luxury vehicles, and exotics:
            interior and exterior detail, paint correction, PPF, and ceramic coating.
          </p>

          <ul className="flex flex-col items-center gap-2 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-6">
            {keyPoints.map((point) => (
              <li
                key={point}
                className="flex items-center gap-2 text-sm text-neutral-200"
              >
                <Check
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[var(--primary)]"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <Button
            type="button"
            data-open-quote="Luxury Car Detailing"
            data-quote-mode="book"
            className="mt-2 bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            Book a Detail
          </Button>
        </div>
      </div>
    </section>
  );
}