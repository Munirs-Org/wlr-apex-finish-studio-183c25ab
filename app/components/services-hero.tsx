"use client";

import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const keyPoints = [
  "Paint correction & ceramic coating",
  "PPF clear bra installation",
  "Serving Scottsdale, Paradise Valley & Phoenix",
];

export default function ServicesHero() {
  return (
    <section
      className="wlr-bg-studio-glow relative overflow-hidden bg-background"
      aria-labelledby="services-hero-heading"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent"
      />
      <div className="relative mx-auto flex max-w-7xl flex-col items-center px-6 py-20 text-center md:px-12 md:py-28">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-amber-400/80">
            {"// Services"}
          </p>
          <h1
            id="services-hero-heading"
            className="text-4xl font-semibold tracking-tight text-balance text-foreground md:text-6xl"
          >
            Luxury Car Detailing &amp; Paint Protection Services
          </h1>
          <p className="max-w-xl text-base text-muted-foreground md:text-lg">
            Precision detailing, paint correction, ceramic coating, and PPF
            installed by hand in our Scottsdale studio.
          </p>
          <ul className="flex flex-col items-center gap-2 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-6">
            {keyPoints.map((point) => (
              <li
                key={point}
                className="flex items-center gap-2 text-sm text-foreground/80"
              >
                <Check
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-primary"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <div className="pt-2">
            <Button
              type="button"
              size="lg"
              data-open-quote="Book a Detail"
              data-quote-mode="book"
              className="bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Book a Detail
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
