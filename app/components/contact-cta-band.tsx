"use client";

import Link from "next/link";
import { Phone } from "lucide-react";

export default function ContactCtaBand() {
  return (
    <section
      id="closing-cta"
      aria-labelledby="closing-cta-heading"
      className="wlr-bg-studio-glow w-full bg-[var(--primary)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 place-items-center gap-4 text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--accent-foreground)]/80">
            Next Step
          </p>
          <h2
            id="closing-cta-heading"
            className="font-display text-3xl md:text-5xl tracking-tight text-[var(--accent-foreground)]"
          >
            Ready to Book Your Service?
          </h2>
          <p className="max-w-xl text-base text-[var(--accent-foreground)]/80">
            Request an estimate or call the studio and we will confirm scope,
            timing, and pricing before any work begins.
          </p>
          <div className="mt-4 flex w-full flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              type="button"
              data-open-quote
              aria-haspopup="dialog"
              aria-live="polite"
              className="inline-flex h-11 items-center justify-center whitespace-nowrap rounded-md bg-[#14161a] px-6 text-sm font-semibold text-white transition-transform duration-200 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14161a] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Request an Estimate
            </button>
            <Link
              href="/contact"
              className="inline-flex h-11 items-center justify-center whitespace-nowrap rounded-md border border-[var(--accent-foreground)]/40 px-6 text-sm font-semibold text-[var(--accent-foreground)] transition-colors duration-200 hover:bg-[var(--accent-foreground)]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-foreground)]"
            >
              Contact the Studio
            </Link>
            <a
              href="tel:4805550182"
              className="inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap px-4 text-sm font-semibold text-[var(--accent-foreground)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-foreground)]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              (480) 555-0182
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}