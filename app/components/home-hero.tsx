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
      <div className="relative flex min-h-[78svh] items-center justify-center overflow-hidden py-20 md:py-28">
        {/* Full-bleed hero backdrop */}
        <div className="absolute inset-0 h-full w-full bg-[#0b0c0e]">
          <img
            src="/assets/images/home__hero__background.webp"
            alt="Studio-lit macro of corrected dark car paint with ceramic gloss reflections"
            loading="eager"
            decoding="sync"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          {/* Light directional contrast scrim */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/20 to-black/35"
          />
        </div>

        {/* Centered editorial copy & CTA */}
        <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center gap-6 px-6 text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">
            Apex Finish Studio, Scottsdale AZ
          </p>
          <h1 className="font-display text-4xl tracking-tight text-white text-balance md:text-6xl lg:text-7xl">
            Luxury Car Detailing in Scottsdale
          </h1>
          <p className="mx-auto max-w-2xl text-base text-neutral-200 md:text-lg">
            Precision detailing for daily drivers, luxury vehicles, and exotics:
            interior and exterior detail, paint correction, PPF, and ceramic coating.
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {keyPoints.map((point) => (
              <li
                key={point}
                className="flex items-center gap-2 text-sm text-neutral-200"
              >
                <Check aria-hidden="true" className="h-4 w-4 text-[var(--primary)]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <Button
            type="button"
            data-open-quote="Luxury Car Detailing"
            data-quote-mode="book"
            className="mt-2 bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            Book a Detail
          </Button>
        </div>
      </div>
    </section>
  );
}