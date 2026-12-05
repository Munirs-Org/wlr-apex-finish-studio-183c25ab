"use client";

import { Button } from "@/components/ui/button";

export default function WlrTemplatesServicesHero() {
  return (
    <section
      aria-labelledby="interior-detail-hero-heading"
      className="wlr-bg-studio-glow relative overflow-hidden bg-[var(--background)]"
    >
      {/* Full-bleed macro cabin photograph layer (decorative) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 w-full h-full"
      >
        <div
          className="absolute inset-0 w-full h-full"
          style={{
            backgroundImage:
              "linear-gradient(115deg, #14161a 0%, #1d2025 42%, #0b0c0e 100%)",
          }}
        />
        {/* soft radial overhead studio light */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(60% 55% at 50% 18%, rgba(224,163,46,0.10) 0%, rgba(224,163,46,0.03) 38%, transparent 68%)",
          }}
        />
        {/* gentle bottom vignette into the dark ground */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(11,12,14,0.45) 0%, rgba(11,12,14,0.20) 45%, rgba(11,12,14,0.35) 100%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[78svh] max-w-7xl items-center justify-center px-6 py-20 md:px-12 md:py-28">
        <div className="flex max-w-2xl flex-col items-center gap-6 text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--foreground)]/60">
            Interior Detail
          </p>
          <h1
            id="interior-detail-hero-heading"
            className="font-display text-5xl tracking-tight text-[var(--foreground)] md:text-7xl"
          >
            Interior Detail
          </h1>
          <p className="mx-auto max-w-xl text-base text-[var(--foreground)]/80 md:text-lg">
            A meticulous restorative deep-clean and preservation of every cabin
            surface, from leather to trim.
          </p>
          <Button
            type="button"
            data-open-quote="Interior Detail"
            data-quote-mode="book"
            className="mt-2 bg-[var(--primary)] text-[var(--primary-foreground)] focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2"
          >
            Book a Detail
          </Button>
        </div>
      </div>
    </section>
  );
}
