"use client";

import Link from "next/link";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function WlrTemplatesServiceAreasCtaBand() {
  return (
    <section
      id="book-your-detail"
      aria-labelledby="book-your-detail-heading"
      className="wlr-bg-studio-glow w-full bg-[var(--accent)] py-20 md:py-28"
    >
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-6 text-center md:px-12">
        <p className="text-xs uppercase tracking-[0.2em] text-[var(--accent-foreground)]/80">
          Book Your Service
        </p>
        <h2
          id="book-your-detail-heading"
          className="font-display text-3xl tracking-tight text-[var(--accent-foreground)] md:text-5xl"
        >
          Ready to Book Your Detail?
        </h2>
        <p className="text-base text-[var(--accent-foreground)]/90">
          Serving Scottsdale, Paradise Valley, and Phoenix from our Camelback Rd
          studio.
        </p>
        <div className="flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
          <Button
            type="button"
            data-open-quote
            data-quote-mode="book"
            className="h-11 whitespace-nowrap bg-[var(--accent-foreground)] px-8 text-[var(--accent)] hover:bg-[var(--accent-foreground)]/90 focus-visible:ring-2 focus-visible:ring-[var(--accent-foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)]"
          >
            Book a Detail
          </Button>
          <Button
            asChild
            variant="outline"
            className="h-11 whitespace-nowrap border-[var(--accent-foreground)]/40 bg-transparent px-8 text-[var(--accent-foreground)] hover:bg-[var(--accent-foreground)]/10 focus-visible:ring-2 focus-visible:ring-[var(--accent-foreground)]"
          >
            <Link href="/contact">Contact the Studio</Link>
          </Button>
          <a
            href="tel:4805550182"
            className="inline-flex h-11 items-center gap-2 whitespace-nowrap px-4 text-sm font-medium text-[var(--accent-foreground)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-foreground)]"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            (480) 555-0182
          </a>
        </div>
      </div>
    </section>
  );
}
