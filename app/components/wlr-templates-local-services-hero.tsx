"use client";

import Link from "next/link";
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
      aria-labelledby="local-services-hero-heading"
      className="wlr-bg-studio-glow relative overflow-hidden bg-[var(--background)]"
    >
      {/* Full-bleed background layer: radial studio light with bottom vignette into #0b0c0e */}
      <div
        aria-hidden="true"
        className="absolute inset-0 w-full h-full"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 0%, rgba(224,163,46,0.10) 0%, rgba(20,22,26,0.55) 45%, #0b0c0e 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 w-full h-full bg-gradient-to-b from-black/45 via-black/20 to-black/35"
      />

      <div className="relative z-10 mx-auto flex min-h-[78svh] max-w-7xl items-center justify-center px-6 py-20 md:px-12 md:py-28">
        <div className="flex max-w-2xl flex-col items-center gap-6 text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-amber-400">
            Apex Finish Studio, Scottsdale AZ
          </p>

          <h1
            id="local-services-hero-heading"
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
                className="flex items-center gap-2 text-sm text-neutral-300"
              >
                <Check aria-hidden="true" className="h-4 w-4 text-amber-400" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button
              type="button"
              data-open-quote="Interior Detail"
              data-quote-mode="book"
              className="bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2"
            >
              Book a Detail
            </Button>
            <Link
              href="/contact"
              className="text-sm font-medium text-white underline-offset-4 hover:text-amber-400 focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              Request Quote
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}