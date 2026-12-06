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
      aria-label="Luxury car detailing in Scottsdale"
      className="wlr-bg-studio-glow relative overflow-hidden bg-[var(--background)]"
    >
      <div className="relative flex min-h-[78svh] items-center justify-center py-20 md:py-28">
        {/* Atmospheric layers: radial studio glow + directional dark scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(224,163,46,0.14),transparent_70%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/20 to-black/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#0b0c0e]"
        />

        <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center gap-6 px-6 text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--primary)]">
            Scottsdale, AZ
          </p>
          <h1 className="font-display text-4xl tracking-tight text-white md:text-6xl">
            Luxury Car Detailing in Scottsdale
          </h1>
          <p className="max-w-2xl text-base text-[var(--muted-foreground,theme(colors.neutral.300))] md:text-lg text-neutral-300">
            Precision detailing studio serving Scottsdale, Paradise Valley, and
            Phoenix with interior, exterior, PPF, paint correction, and ceramic
            coating.
          </p>

          <ul className="flex flex-col items-center gap-2">
            {keyPoints.map((point) => (
              <li
                key={point}
                className="flex items-center gap-2 text-sm text-neutral-300"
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
            className="mt-2 bg-[var(--primary)] text-[var(--primary-foreground)] hover:bg-[var(--primary)]/90 focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2"
          >
            Book a Detail
          </Button>
        </div>
      </div>
    </section>
  );
}