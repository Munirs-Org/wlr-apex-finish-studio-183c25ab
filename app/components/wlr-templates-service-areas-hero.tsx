"use client";

import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const keyPoints = [
  "Serving Scottsdale, Paradise Valley & Phoenix",
  "Studio and by-appointment service",
];

export default function WlrTemplatesServiceAreasHero() {
  return (
    <section
      aria-labelledby="wlr-service-areas-hero-heading"
      className="wlr-bg-studio-glow relative w-full overflow-hidden bg-background"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-28">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
              {"// Local Service Area"}
            </p>
            <h1
              id="wlr-service-areas-hero-heading"
              className="mt-4 max-w-[18ch] text-balance text-4xl font-semibold tracking-tight text-foreground md:text-6xl"
            >
              Luxury Detailing Across the Valley
            </h1>
            <p className="mt-5 max-w-[52ch] text-base text-muted-foreground md:text-lg">
              Precision ceramic coating, paint correction, and PPF for daily
              drivers, luxury vehicles, and exotics in Scottsdale, Paradise
              Valley, and Phoenix.
            </p>
            <ul className="mt-6 space-y-2.5">
              {keyPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-2.5 text-sm text-foreground"
                >
                  <Check
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-primary"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button
                type="button"
                size="lg"
                data-open-quote="Luxury Detailing Across the Valley"
                data-quote-mode="book"
                className="bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Book a Detail
              </Button>
            </div>
            <div
              aria-hidden="true"
              className="mt-8 h-px w-40 bg-gradient-to-r from-primary to-transparent"
            />
          </div>
          <div
            aria-hidden="true"
            className="relative hidden md:col-span-6 md:block"
          >
            <div className="relative h-[420px] w-full">
              <div className="absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
              <div className="absolute left-1/2 top-24 h-40 w-2 -translate-x-1/2 rounded-full bg-foreground/5" />
              <div className="absolute bottom-16 left-1/2 h-24 w-72 -translate-x-1/2 rounded-[50%] bg-foreground/5 blur-2xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
