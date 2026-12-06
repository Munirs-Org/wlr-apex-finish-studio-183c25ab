"use client";

import { Button } from "@/components/ui/button";

export default function WlrTemplatesServicesHero() {
  return (
    <section
      aria-labelledby="interior-detail-hero-heading"
      className="wlr-bg-studio-glow relative overflow-hidden bg-[var(--background)]"
    >
      {/* Full-bleed macro cabin photograph slot: dark ground fallback with radial studio glow.
          When a verified cabin asset is bound, it renders here as an absolute-fill object-cover layer. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 w-full h-full bg-[radial-gradient(ellipse_at_top,rgba(224,163,46,0.10),transparent_55%),radial-gradient(ellipse_at_center,rgba(29,32,37,0.9),#0b0c0e_85%)]"
      />
      {/* Light directional contrast scrim, never a heavy flat wash */}
      <div
        aria-hidden="true"
        className="absolute inset-0 w-full h-full bg-gradient-to-b from-black/45 via-black/20 to-black/35"
      />

      <div className="relative z-10 mx-auto flex min-h-[78svh] max-w-7xl items-center justify-center px-6 py-20 md:px-12 md:py-28">
        <div className="flex max-w-2xl flex-col items-center gap-6 text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-white/60">
            Interior Detail
          </p>
          <h1
            id="interior-detail-hero-heading"
            className="font-display text-5xl tracking-tight text-white md:text-7xl"
          >
            Interior Detail
          </h1>
          <p className="mx-auto max-w-xl text-base text-white/80 md:text-lg">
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