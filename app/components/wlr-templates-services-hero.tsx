"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function WlrTemplatesServicesHero() {
  return (
    <section
      aria-labelledby="interior-detail-hero-heading"
      className="wlr-bg-studio-glow relative flex min-h-[78svh] items-center justify-center overflow-hidden bg-[var(--background)] py-20 md:py-28"
    >
      {/* Atmospheric layers: radial studio glow + gentle bottom vignette into #0b0c0e */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 50% 18%, rgba(224,163,46,0.10), transparent 60%), linear-gradient(to bottom, rgba(11,12,14,0.45) 0%, rgba(11,12,14,0.20) 45%, rgba(11,12,14,0.55) 78%, #0b0c0e 100%)",
        }}
      />

      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center gap-6 px-6 text-center">
        <p className="text-xs uppercase tracking-[0.2em] text-white/60">
          Interior Detail
        </p>
        <h1
          id="interior-detail-hero-heading"
          className="font-display text-5xl tracking-tight text-white md:text-7xl"
        >
          Interior Detail
        </h1>
        <p className="max-w-xl text-base text-white/80 md:text-lg">
          A meticulous restorative deep-clean and preservation of every cabin
          surface, from leather to trim.
        </p>
        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <Button
            type="button"
            data-open-quote="Interior Detail"
            data-quote-mode="book"
            className="bg-primary text-primary-foreground focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
          >
            Book a Detail
          </Button>
          <Link
            href="/contact"
            className="text-sm font-medium text-white/80 underline-offset-4 transition-colors hover:text-white hover:underline"
          >
            Contact the Studio
          </Link>
        </div>
      </div>
    </section>
  );
}