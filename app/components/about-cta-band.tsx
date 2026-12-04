"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AboutCtaBand() {
  return (
    <section
      id="showroom-cta"
      aria-labelledby="showroom-cta-heading"
      className="wlr-bg-studio-glow relative w-full overflow-hidden bg-[var(--background)] py-20 md:py-28"
    >
      {/* Full-bleed showroom image as background layer */}
      <div className="absolute inset-0" aria-hidden="true">
        <img
          src="/assets/images/about__cta__card-image.webp"
          alt=""
          loading="eager"
          decoding="sync"
          className="h-full w-full object-cover"
        />
        {/* Directional edge gradient: dark at edges, clearing toward the hood-light focal point */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b0c0e]/90 via-[#0b0c0e]/60 to-[#0b0c0e]/90" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-amber-500">
            {"// BOOK YOUR BAY"}
          </p>
          <h2
            id="showroom-cta-heading"
            className="mt-4 text-balance text-3xl font-semibold tracking-tight text-neutral-50 md:text-5xl"
          >
            Reserve Your Inspection
          </h2>
          <p className="mt-4 text-base text-neutral-300 md:text-lg">
            Bring your vehicle to our Scottsdale studio and see the finish under
            our inspection light before anything else.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              type="button"
              data-open-quote
              data-quote-mode="book"
              className="bg-primary text-primary-foreground focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b0c0e]"
            >
              Book a Detail
            </Button>
            <Button
              asChild
              variant="outline"
              className="border border-border bg-background/60 text-foreground focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b0c0e]"
            >
              <Link href="/contact">Contact the Studio</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
