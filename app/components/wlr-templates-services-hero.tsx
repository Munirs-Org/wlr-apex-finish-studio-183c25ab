"use client";

import { Button } from "@/components/ui/button";

export default function WlrTemplatesServicesHero() {
  return (
    <section
      aria-labelledby="interior-detail-hero-heading"
      className="wlr-bg-studio-glow relative overflow-hidden bg-[var(--background)]"
    >
      {/* Full-bleed macro cabin photograph slot: no verified asset was supplied for this
          template hero, so the section renders on the dark ground with the radial studio
          glow texture and a soft bottom vignette instead of an unverified image path. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-black/20 to-[var(--background)]"
      />

      <div className="relative z-10 mx-auto flex min-h-[78svh] max-w-7xl items-center justify-center px-6 py-20 md:px-12 md:py-28">
        <div className="flex max-w-2xl flex-col items-center gap-6 text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Interior Detail
          </p>
          <h1
            id="interior-detail-hero-heading"
            className="font-display text-5xl tracking-tight text-white md:text-7xl"
          >
            Interior Detail
          </h1>
          <p className="mx-auto max-w-xl text-base text-muted-foreground md:text-lg">
            A meticulous restorative deep-clean and preservation of every cabin
            surface, from leather to trim.
          </p>
          <Button
            type="button"
            data-open-quote="Interior Detail"
            data-quote-mode="book"
            className="mt-2 bg-primary text-[var(--primary-foreground)] focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
          >
            Book a Detail
          </Button>
        </div>
      </div>
    </section>
  );
}