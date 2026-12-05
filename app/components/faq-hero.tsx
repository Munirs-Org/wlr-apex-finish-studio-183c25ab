"use client";

import { Button } from "@/components/ui/button";

export default function FaqHero() {
  return (
    <section
      className="wlr-bg-studio-glow relative overflow-hidden bg-[var(--background)]"
      aria-labelledby="faq-hero-heading"
    >
      <div className="relative flex min-h-[78svh] items-center justify-center py-20 md:py-28">
        <img
          src="/assets/images/faq__hero__background.webp"
          alt="Macro close-up of freshly corrected dark paint with ceramic coating gloss under studio lighting"
          loading="eager"
          decoding="sync"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/20 to-black/35"
        />
        <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center gap-6 px-6 text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">
            Apex Finish Studio | Scottsdale, AZ
          </p>
          <h1
            id="faq-hero-heading"
            className="font-display text-4xl md:text-6xl lg:text-7xl tracking-tight text-primary-foreground"
          >
            Luxury Car Detailing FAQ
          </h1>
          <p className="max-w-2xl text-base md:text-lg text-neutral-300">
            Answers on paint correction, ceramic coating, and PPF from our
            Scottsdale studio serving the Greater Phoenix Valley.
          </p>
          <Button
            type="button"
            data-open-quote="Luxury Car Detailing"
            data-quote-mode="book"
            className="mt-2 bg-primary text-primary-foreground hover:brightness-110 focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2"
          >
            Book a Detail
          </Button>
        </div>
      </div>
    </section>
  );
}
