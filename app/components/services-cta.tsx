"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ServicesCta() {
  return (
    <section
      id="services-cta"
      aria-labelledby="services-cta-heading"
      className="wlr-bg-studio-glow w-full bg-[var(--accent)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 justify-items-center gap-6 text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--accent-foreground)]/70">
            Closing Conversion CTA Band
          </p>
          <h2
            id="services-cta-heading"
            className="font-display text-3xl md:text-5xl tracking-tight text-[var(--accent-foreground)] text-center"
          >
            Ready to Book Your Service?
          </h2>
          <p className="text-sm md:text-base text-[var(--accent-foreground)]/80 text-center max-w-xl mx-auto">
            Request an estimate or call the studio and we will scope your vehicle the same week.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              type="button"
              data-open-quote
              data-quote-mode="quote"
              className="bg-[#14161a] text-white hover:bg-[#14161a]/90 focus-visible:ring-2 focus-visible:ring-[#14161a] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)]"
            >
              Request Estimate
            </Button>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-md border border-[var(--accent-foreground)]/40 px-6 py-3 text-sm font-medium text-[var(--accent-foreground)] transition-colors hover:bg-[var(--accent-foreground)]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14161a] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)]"
            >
              Contact the Studio
            </Link>
          </div>
          <a
            href="tel:4805550182"
            className="text-sm font-medium text-[var(--accent-foreground)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14161a] rounded"
          >
            Call (480) 555-0182
          </a>
        </div>
      </div>
    </section>
  );
}
