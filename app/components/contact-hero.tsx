"use client";

import { Button } from "@/components/ui/button";

export default function ContactHero() {
  return (
    <section
      id="contact-hero"
      aria-labelledby="contact-hero-heading"
      className="wlr-bg-studio-glow relative overflow-hidden bg-[var(--background)]"
    >
      {/* Full-bleed macro photograph as background layer */}
      <div className="absolute inset-0">
        <img
          src="/assets/images/contact__hero__background.webp"
          alt="Macro close-up of freshly corrected dark car paint with ceramic coating gloss reflections under studio lighting"
          loading="eager"
          decoding="sync"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        {/* Light directional contrast scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/20 to-black/35"
        />
      </div>

      {/* Centered overlay content over open central negative space */}
      <div className="relative z-10 flex min-h-[78svh] items-center justify-center py-20 md:py-28">
        <div className="mx-auto flex max-w-2xl flex-col items-center px-6 text-center md:px-12">
          <p className="text-xs uppercase tracking-[0.2em] text-white/60">
            Scottsdale, AZ
          </p>
          <h1
            id="contact-hero-heading"
            className="mt-4 text-balance font-display text-5xl tracking-tight text-white md:text-7xl"
          >
            Contact Apex Finish Studio
          </h1>
          <p className="mt-6 max-w-2xl text-base text-white/80 md:text-lg">
            Talk directly with Scottsdale&apos;s precision detailing team about
            paint correction, ceramic coating, or PPF for your vehicle.
          </p>
          <div className="mt-8 flex flex-col items-center gap-6">
            <Button
              type="button"
              size="lg"
              data-open-quote="Book a Detail"
              data-quote-mode="book"
              className="bg-primary text-primary-foreground focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              Book a Detail
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}