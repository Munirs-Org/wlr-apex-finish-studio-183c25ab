"use client";

import Link from "next/link";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function WlrTemplatesServicesCtaBand() {
  return (
    <section
      id="closing-quote-cta"
      aria-labelledby="closing-quote-cta-heading"
      className="wlr-bg-studio-glow w-full bg-[var(--accent)] text-[var(--accent-foreground)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12 py-20 md:py-28">
        <div className="flex flex-col items-center gap-6 text-center max-w-3xl mx-auto">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--accent-foreground)]/60">
            Book Your Detail
          </p>
          <h2
            id="closing-quote-cta-heading"
            className="font-display text-3xl md:text-5xl tracking-tight text-[var(--accent-foreground)]"
          >
            Restore Your Cabin Today
          </h2>
          <p className="text-sm md:text-base text-[var(--accent-foreground)]/75 max-w-xl">
            Serving Scottsdale, Paradise Valley, and Phoenix from our Camelback
            Rd studio.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
            <Button
              type="button"
              data-open-quote="true"
              data-quote-mode="quote"
              className="bg-[#14161a] text-white hover:bg-[#14161a]/90 focus-visible:ring-2 focus-visible:ring-[#14161a] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)]"
            >
              Request Estimate
            </Button>
            <Link
              href="/contact"
              className="text-sm font-medium underline underline-offset-4 decoration-[var(--accent-foreground)]/40 hover:decoration-[var(--accent-foreground)] transition-colors"
            >
              Contact the Studio
            </Link>
          </div>
          <a
            href="tel:4805550182"
            className="inline-flex items-center gap-2 text-sm text-[var(--accent-foreground)]/80 hover:text-[var(--accent-foreground)] transition-colors"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call (480) 555-0182
          </a>
        </div>
      </div>
    </section>
  );
}