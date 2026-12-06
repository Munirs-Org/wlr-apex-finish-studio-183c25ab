"use client";

import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const keyPoints = [
  "Serving Scottsdale, Paradise Valley & Phoenix",
  "PPF, paint correction & ceramic coating",
  "Daily drivers, luxury vehicles & exotics",
];

export default function WlrTemplatesServiceAreasHero() {
  return (
    <section
      aria-labelledby="service-areas-hero-heading"
      className="wlr-bg-studio-glow relative flex min-h-[78svh] items-center justify-center overflow-hidden bg-[var(--background)] py-20 md:py-28"
    >
      {/* Atmospheric layers: radial studio glow + directional scrim (no photographic asset available) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 w-full h-full bg-[radial-gradient(ellipse_60%_50%_at_50%_18%,rgba(224,163,46,0.14),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 w-full h-full bg-gradient-to-b from-black/45 via-black/20 to-black/35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#0b0c0e]"
      />

      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center gap-6 px-6 text-center">
        <p className="text-xs uppercase tracking-[0.2em] text-[var(--primary)]">
          Scottsdale, AZ
        </p>
        <h1
          id="service-areas-hero-heading"
          className="font-display text-4xl tracking-tight text-white md:text-6xl"
        >
          Luxury Car Detailing in Scottsdale
        </h1>
        <p className="max-w-2xl text-base text-muted-foreground md:text-lg">
          Precision detailing studio serving Scottsdale, Paradise Valley, and
          Phoenix with interior, exterior, PPF, paint correction, and ceramic
          coating.
        </p>

        <ul className="flex flex-col items-center gap-2.5">
          {keyPoints.map((point) => (
            <li
              key={point}
              className="flex items-center gap-2 text-sm text-foreground md:text-base"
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
          size="lg"
          data-open-quote="Luxury Car Detailing"
          data-quote-mode="book"
          className="mt-2 bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2"
        >
          Book a Detail
        </Button>
      </div>
    </section>
  );
}