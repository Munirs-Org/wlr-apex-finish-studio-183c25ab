"use client";

import Image from "next/image";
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
      aria-labelledby="interior-detail-hero-heading"
      className="wlr-bg-studio-glow relative overflow-hidden bg-[var(--background)]"
    >
      <div className="relative flex min-h-[85svh] items-center justify-center py-20 md:py-28">
        <div className="absolute inset-0">
          <Image
            src="/assets/interior-detail-hero.webp"
            alt="Macro photograph of a freshly detailed luxury car interior"
            fill
            sizes="100vw"
            loading="eager"
            decoding="sync"
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/20 to-black/35"
          />
        </div>

        <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center gap-6 px-6 text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-amber-400">
            Apex Finish Studio, Scottsdale AZ
          </p>
          <h1
            id="interior-detail-hero-heading"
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
                <Check
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-amber-400"
                />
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
            <button
              type="button"
              data-open-quote="Interior Detail"
              data-quote-mode="quote"
              className="underline underline-offset-4 text-white hover:text-amber-400 focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 rounded-sm"
            >
              Request Quote
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
