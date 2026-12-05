"use client";

import { Button } from "@/components/ui/button";

export default function ContactHero() {
  return (
    <section
      id="contact-hero"
      aria-labelledby="contact-hero-heading"
      className="wlr-bg-studio-glow relative overflow-hidden bg-[var(--background)]"
    >
      {/* Full-bleed macro photograph */}
      <div className="absolute inset-0 w-full h-full">
        <img
          src="/assets/images/contact__hero__background.webp"
          alt="Macro close-up of freshly corrected dark car paint with ceramic coating gloss reflections under studio lighting"
          loading="eager"
          decoding="sync"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Light directional contrast scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/20 to-black/35"
        />
      </div>

      {/* Centered overlay content */}
      <div className="relative z-10 flex min-h-[78svh] items-center justify-center py-20 md:py-28">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 px-6 text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-white/60">
            Scottsdale, AZ
          </p>
          <h1
            id="contact-hero-heading"
            className="font-display text-5xl md:text-7xl tracking-tight text-white text-balance"
          >
            Contact Apex Finish Studio
          </h1>
          <p className="text-base md:text-lg text-white/80 max-w-2xl mx-auto">
            Talk directly with Scottsdale&apos;s precision detailing team about
            paint correction, ceramic coating, or PPF for your vehicle.
          </p>
          <Button
            type="button"
            size="lg"
            data-open-quote="Book a Detail"
            data-quote-mode="book"
            className="mt-2 bg-primary text-primary-foreground focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            Book a Detail
          </Button>
        </div>
      </div>
    </section>
  );
}
