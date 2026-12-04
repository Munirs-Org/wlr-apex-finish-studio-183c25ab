"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function AboutHero() {
  const [opening, setOpening] = useState(false);

  const openBooking = () => {
    setOpening(true);
    window.dispatchEvent(
      new CustomEvent("wlr:open-quote", {
        detail: { service: "Book a Detail", mode: "book" },
      })
    );
    window.setTimeout(() => setOpening(false), 1200);
  };

  return (
    <section
      aria-labelledby="about-hero-heading"
      className="wlr-bg-studio-glow relative overflow-hidden bg-[var(--background)]"
    >
      <div className="relative flex min-h-[78svh] items-center justify-center py-20 md:py-28">
        <img
          src="/assets/images/about__hero__background.webp"
          alt="Apex Finish Studio hero"
          loading="eager"
          decoding="sync"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[var(--background)]/70"
        />

        <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center gap-6 px-6 text-center md:px-12">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-amber-500">
            // About
          </p>
          <h1
            id="about-hero-heading"
            className="text-balance text-5xl font-semibold tracking-tight text-neutral-50 md:text-7xl"
          >
            About Apex Finish Studio
          </h1>
          <p className="mx-auto max-w-xl text-lg text-neutral-400 md:text-xl">
            A precision detailing studio in Scottsdale, AZ built on paint
            correction, ceramic coating, and PPF craft for daily drivers,
            luxury vehicles, and exotics.
          </p>
          <Button
            type="button"
            size="lg"
            onClick={openBooking}
            aria-live="polite"
            className="bg-[var(--primary)] text-[var(--primary-foreground)] hover:brightness-110 focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950"
          >
            {opening ? "Opening booking..." : "Book a Detail"}
          </Button>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="mx-auto h-px w-full max-w-7xl bg-[var(--primary)]/40"
      />
    </section>
  );
}
