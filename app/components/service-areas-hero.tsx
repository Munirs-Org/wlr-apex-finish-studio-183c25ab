"use client";

import { Button } from "@/components/ui/button";

export default function ServiceAreasHero() {
  return (
    <section
      className="wlr-bg-studio-glow relative overflow-hidden bg-[var(--background)]"
      aria-labelledby="service-areas-hero-heading"
    >
      <div className="relative flex min-h-[78svh] items-center justify-center py-20 md:py-28">
        {/* Full-bleed hero photograph */}
        <img
          src="/assets/images/service-areas__hero__background.webp"
          alt="Detailer polishing corrected black paint under studio light"
          loading="eager"
          decoding="sync"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Light directional contrast scrim, bottom-up vignette */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/20 to-black/35"
        />

        {/* Centered overlay content */}
        <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center gap-6 px-6 text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-amber-500">
            Scottsdale · Paradise Valley · Phoenix
          </p>
          <h1
            id="service-areas-hero-heading"
            className="font-display text-4xl md:text-6xl tracking-tight text-white text-balance max-w-3xl"
          >
            Luxury Car Detailing Service Areas
          </h1>
          <p className="text-base md:text-lg text-white/80 max-w-xl">
            Apex Finish Studio brings precision detailing, paint correction, and
            ceramic coating to owners across Scottsdale and the Greater Phoenix
            Valley.
          </p>
          <Button
            type="button"
            data-open-quote="Luxury Car Detailing"
            data-quote-mode="book"
            className="mt-2 bg-primary text-primary-foreground hover:opacity-90 focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
          >
            Book a Detail
          </Button>
        </div>
      </div>
    </section>
  );
}