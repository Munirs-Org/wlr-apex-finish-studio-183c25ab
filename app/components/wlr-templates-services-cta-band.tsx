"use client";

import Link from "next/link";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function WlrTemplatesServicesCtaBand() {
  return (
    <section
      id="closing-quote-cta"
      aria-labelledby="closing-quote-cta-heading"
      className="wlr-bg-studio-glow relative w-full bg-[var(--accent)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--accent-foreground)]/60">
            Book Your Detail
          </p>
          <h2
            id="closing-quote-cta-heading"
            className="font-display text-3xl md:text-5xl tracking-tight text-[var(--accent-foreground)]"
          >
            Restore Your Cabin Today
          </h2>
          <p className="text-sm md:text-base text-[var(--accent-foreground)]/70">
            Serving Scottsdale, Paradise Valley, and Phoenix from our Camelback
            Rd studio.
          </p>
          <div className="flex w-full flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              type="button"
              data-open-quote="true"
              data-modal-mode="quote"
              className="w-full bg-[#14161a] text-white hover:bg-[#14161a]/90 focus-visible:ring-2 focus-visible:ring-[#14161a] sm:w-auto"
            >
              Request Estimate
            </Button>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center text-sm font-medium text-[var(--accent-foreground)] underline underline-offset-4 transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14161a]"
            >
              Contact the Studio
            </Link>
          </div>
          <a
            href="tel:4805550182"
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-foreground)]/80 transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14161a]"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call (480) 555-0182
          </a>
        </div>
      </div>
    </section>
  );
}