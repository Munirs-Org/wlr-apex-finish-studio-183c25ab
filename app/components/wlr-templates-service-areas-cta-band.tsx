"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";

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
          <p className="max-w-xl text-base text-[var(--accent-foreground)]/90">
            Serving Scottsdale, Paradise Valley, and Phoenix from our Camelback
            Rd studio.
          </p>
          <div className="flex w-full flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              type="button"
              data-open-quote
              data-quote-mode="book"
              className="h-12 rounded-md bg-[#14161a] px-8 text-base font-semibold text-white hover:bg-[#14161a]/90 focus-visible:ring-2 focus-visible:ring-[#14161a] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)]"
            >
              Book a Detail
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-12 rounded-md border-[#14161a]/40 bg-transparent px-8 text-base font-semibold text-[var(--accent-foreground)] hover:bg-[#14161a]/10 focus-visible:ring-2 focus-visible:ring-[#14161a] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)]"
            >
              <Link href="/contact">Contact the Studio</Link>
            </Button>
          </div>
          <a
            href="tel:4805550182"
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-foreground)] underline-offset-4 hover:underline"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call (480) 555-0182
          </a>
        </div>
      </div>
    </section>
  );
}