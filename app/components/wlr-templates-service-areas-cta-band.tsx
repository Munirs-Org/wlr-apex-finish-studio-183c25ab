"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function WlrTemplatesServiceAreasCtaBand() {
  return (
    <section
      id="closing-cta-band"
      aria-labelledby="closing-cta-heading"
      className="wlr-bg-studio-glow relative w-full bg-[var(--accent)] py-20 md:py-28"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center px-6 text-center md:px-12">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--accent-foreground)]/80">
            Book Your Service
          </p>
          <h2
            id="closing-cta-heading"
            className="font-display text-3xl tracking-tight text-[var(--accent-foreground)] md:text-5xl"
          >
            Ready to Book Your Detail?
          </h2>
          <p className="max-w-xl text-base text-[var(--accent-foreground)]/85">
            Serving Scottsdale, Paradise Valley, and Phoenix from our Camelback
            Rd studio.
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row">
            <Button
              type="button"
              data-open-quote
              data-quote-mode="book"
              className="h-12 rounded-[8px] bg-[#14161a] px-8 text-base font-semibold text-white hover:bg-[#14161a]/90 focus-visible:ring-2 focus-visible:ring-[#14161a] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)]"
            >
              Book a Detail
            </Button>
            <Link
              href="/contact"
              className="inline-flex h-12 items-center justify-center rounded-[8px] border border-[var(--accent-foreground)]/40 px-8 text-base font-semibold text-[var(--accent-foreground)] transition-colors hover:bg-[var(--accent-foreground)]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-foreground)]"
            >
              Contact the Studio
            </Link>
          </div>
          <a
            href="tel:4805550182"
            className="text-sm font-medium text-[var(--accent-foreground)]/80 underline-offset-4 hover:underline"
          >
            Or call (480) 555-0182
          </a>
        </div>
      </div>
    </section>
  );
}