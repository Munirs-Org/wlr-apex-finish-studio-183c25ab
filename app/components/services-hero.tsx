"use client";

import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const keyPoints = [
  "Interior and exterior detail",
  "Multi-stage paint correction",
  "Ceramic coating and PPF clear bra",
];

export default function ServicesHero() {
  return (
    <section
      className="wlr-bg-studio-glow relative overflow-hidden bg-[var(--background)]"
      aria-labelledby="services-hero-heading"
    >
      <div className="relative flex min-h-[78svh] items-center justify-center py-20 md:py-28">
        <img
          src="/assets/images/services__hero__background.webp"
          alt="Macro close-up of corrected dark paint with ceramic gloss reflections under studio lighting"
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/20 to-black/35"
        />

        <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center px-6 text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-neutral-300">
            Apex Finish Studio, Scottsdale AZ
          </p>
          <h1
            id="services-hero-heading"
            className="mt-4 max-w-3xl font-display text-4xl tracking-tight text-white md:text-6xl"
          >
            Luxury Car Detailing Services
          </h1>
          <p className="mt-5 max-w-2xl text-base text-neutral-200 md:text-lg">
            Precision automotive care in Scottsdale, AZ. From interior revival
            to multi-stage paint correction, our studio defines luxury and
            protection for your vehicle.
          </p>

          <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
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
            data-open-quote="Luxury Car Detailing Services"
            data-quote-mode="book"
            className="mt-9 rounded-md bg-primary text-primary-foreground focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            Book a Detail
          </Button>
        </div>
      </div>
    </section>
  );
}
