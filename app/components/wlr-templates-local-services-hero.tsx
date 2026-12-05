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
      id="hero-interior-detail"
      aria-labelledby="hero-interior-detail-heading"
      className="wlr-bg-studio-glow relative overflow-hidden bg-background"
    >
      <div className="relative flex min-h-[85svh] items-center justify-center py-20 md:py-28">
        <img
          src="/assets/interior-detail-hero.webp"
          alt="Macro photograph of a freshly detailed luxury car interior"
          loading="eager"
          decoding="sync"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/20 to-black/35"
        />
        <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center gap-6 px-6 text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-amber-400">
            Apex Finish Studio, Scottsdale AZ
          </p>
          <h1
            id="hero-interior-detail-heading"
            className="font-display text-4xl md:text-6xl tracking-tight text-white text-balance max-w-3xl"
          >
            Interior Detail in Scottsdale
          </h1>
          <p className="text-base md:text-lg text-neutral-300 max-w-2xl">
            Precision detailing studio for interior detail, full car detailing,
            PPF, paint correction, and ceramic coating.
          </p>
          <ul className="flex flex-col items-center gap-2">
            {keyPoints.map((point) => (
              <li
                key={point}
                className="flex items-center gap-2 text-sm text-neutral-200"
              >
                <Check aria-hidden="true" className="h-4 w-4 text-amber-400" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center justify-center gap-6">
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
              className="text-sm font-medium text-white underline underline-offset-4 hover:text-amber-400 focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2"
            >
              Request Quote
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
