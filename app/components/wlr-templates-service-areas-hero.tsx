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
      className="wlr-bg-studio-glow relative overflow-hidden bg-[var(--background)]"
      aria-labelledby="service-areas-hero-heading"
    >
      {/* Atmospheric glow layer standing in for the studio photograph */}
      <div
        aria-hidden="true"
        className="absolute inset-0 w-full h-full bg-[radial-gradient(ellipse_60%_50%_at_50%_18%,rgba(224,163,46,0.14),transparent_70%),radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(242,239,233,0.06),transparent_65%)]"
      />
      {/* Gentle bottom vignette into the ground color */}
      <div
        aria-hidden="true"
        className="absolute inset-0 w-full h-full bg-gradient-to-b from-black/45 via-black/20 to-black/35"
      />

      <div className="relative z-10 mx-auto flex min-h-[78svh] max-w-7xl flex-col items-center justify-center px-6 py-20 text-center md:px-12 md:py-28">
        <p className="text-xs uppercase tracking-[0.2em] text-[var(--primary)]">
          Scottsdale, AZ
        </p>

        <h1
          id="service-areas-hero-heading"
          className="mt-4 max-w-3xl font-display text-4xl tracking-tight text-white md:text-6xl"
        >
          Luxury Car Detailing in Scottsdale
        </h1>

        <p className="mt-5 max-w-2xl text-base text-muted-foreground md:text-lg">
          Precision detailing studio serving Scottsdale, Paradise Valley, and
          Phoenix with interior, exterior, PPF, paint correction, and ceramic
          coating.
        </p>

        <ul className="mt-7 flex flex-col items-center gap-2.5 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-6">
          {keyPoints.map((point) => (
            <li
              key={point}
              className="flex items-center gap-2 text-sm text-foreground"
            >
              <Check
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-[var(--primary)]"
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <div className="mt-9">
          <Button
            type="button"
            size="lg"
            data-open-quote="Luxury Car Detailing"
            data-quote-mode="book"
            className="bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2"
          >
            Book a Detail
          </Button>
        </div>
      </div>
    </section>
  );
}