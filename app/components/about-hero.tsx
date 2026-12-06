"use client";

import { Button } from "@/components/ui/button";

export default function AboutHero() {
  return (
    <section
      aria-labelledby="about-hero-heading"
      className="wlr-bg-studio-glow relative flex min-h-[78svh] items-center justify-center overflow-hidden bg-[var(--background)] py-20 md:py-28"
    >
      <img
        src="/assets/images/about__hero__background.webp"
        alt="Close-up of freshly corrected dark car paint reflecting studio light"
        loading="eager"
        decoding="sync"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/20 to-black/35"
      />
      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center gap-6 px-6 text-center">
        <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">
          Scottsdale, AZ
        </p>
        <h1
          id="about-hero-heading"
          className="font-display max-w-3xl text-4xl tracking-tight text-white md:text-6xl"
        >
          About Apex Finish Studio
        </h1>
        <p className="max-w-xl text-base text-neutral-200 md:text-lg">
          A precision detailing studio serving Scottsdale, Paradise Valley, and
          Phoenix with paint correction, ceramic coating, PPF, and full car
          detailing.
        </p>
        <Button
          type="button"
          data-open-quote="Book a Detail"
          data-quote-mode="book"
          aria-live="polite"
          className="mt-2 focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2"
        >
          Book a Detail
        </Button>
      </div>
    </section>
  );
}