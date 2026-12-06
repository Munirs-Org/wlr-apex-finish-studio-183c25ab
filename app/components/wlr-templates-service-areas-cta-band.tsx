"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function WlrTemplatesServiceAreasCtaBand() {
  return (
    <section
      id="closing-cta-band"
      aria-labelledby="closing-cta-heading"
      className="wlr-bg-studio-glow w-full bg-[var(--accent)] py-20 md:py-28"
    >
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-6 text-center md:px-12">
        <p className="text-xs uppercase tracking-[0.2em] text-[var(--accent-foreground)]/80">
          Book Your Service
        </p>
        <h2
          id="closing-cta-heading"
          className="font-display text-3xl md:text-5xl tracking-tight text-[var(--accent-foreground)]"
        >
          Ready to Book Your Detail?
        </h2>
        <p className="max-w-xl text-base text-[var(--accent-foreground)]/90">
          Serving Scottsdale, Paradise Valley, and Phoenix from our Camelback Rd studio.
        </p>
        <div className="flex flex-col items-center gap-3 sm:flex-row">
          <Button
            type="button"
            data-open-quote
            data-quote-mode="book"
            className="bg-[#14161a] text-white hover:bg-[#14161a]/90 focus-visible:ring-2 focus-visible:ring-[#14161a]/40"
          >
            Book a Detail
          </Button>
          <Link
            href="/contact"
            className="inline-flex h-10 items-center justify-center rounded-md border border-[var(--accent-foreground)]/40 px-6 text-sm font-medium text-[var(--accent-foreground)] transition-colors hover:bg-[var(--accent-foreground)]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-foreground)]/50"
          >
            Contact the Studio
          </Link>
        </div>
        <a
          href="tel:4805550182"
          className="text-sm font-medium text-[var(--accent-foreground)] underline-offset-4 hover:underline"
        >
          Call (480) 555-0182
        </a>
      </div>
    </section>
  );
}