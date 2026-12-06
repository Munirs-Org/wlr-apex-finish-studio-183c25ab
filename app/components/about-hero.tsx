"use client";

import { Button } from "@/components/ui/button";

export default function AboutHero() {
  return (
    <section
      aria-labelledby="about-hero-heading"
      className="wlr-bg-studio-glow relative overflow-hidden bg-[var(--background)]"
    >
      {/* Full-bleed background photograph */}
      <div className="absolute inset-0 w-full h-full">
        <img
          src="/assets/images/about__hero__background.webp"
          alt="Close-up of freshly corrected dark car paint reflecting studio light"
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
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
            <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">
              Scottsdale, AZ
            </p>
            <h1
              id="about-hero-heading"
              className="font-display text-4xl md:text-6xl tracking-tight text-white max-w-3xl mx-auto"
            >
              About Apex Finish Studio
            </h1>
            <p className="text-base md:text-lg text-neutral-200 max-w-xl mx-auto">
              A precision detailing studio serving Scottsdale, Paradise Valley,
              and Phoenix with paint correction, ceramic coating, PPF, and full
              car detailing.
            </p>
            <Button
              type="button"
              data-open-quote="Book a Detail"
              data-quote-mode="book"
              aria-haspopup="dialog"
              className="mt-2 bg-primary text-primary-foreground focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
            >
              Book a Detail
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}