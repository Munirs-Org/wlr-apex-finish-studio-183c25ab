"use client";

import Link from "next/link";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function WlrTemplatesServiceAreasCtaBand() {
  return (
    <section
      aria-labelledby="wlr-service-areas-cta-heading"
      className="wlr-bg-studio-glow w-full bg-[var(--accent)] py-20 md:py-28"
    >
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-6 text-center md:px-12">
        <p className="text-xs uppercase tracking-[0.2em] text-[var(--accent-foreground)]">
          Book Your Service
        </p>
        <h2
          id="wlr-service-areas-cta-heading"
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
            className="w-full whitespace-nowrap bg-[#14161a] text-white hover:bg-[#14161a]/90 focus-visible:ring-2 focus-visible:ring-[#14161a] sm:w-auto"
          >
            Book a Detail
          </Button>
          <Button
            asChild
            variant="outline"
            className="w-full whitespace-nowrap border-[#14161a]/40 bg-transparent text-[var(--accent-foreground)] hover:bg-[#14161a]/10 focus-visible:ring-2 focus-visible:ring-[#14161a] sm:w-auto"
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
    </section>
  );
}
