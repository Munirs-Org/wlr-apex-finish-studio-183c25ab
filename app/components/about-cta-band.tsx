"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AboutCtaBand() {
  return (
    <section
      id="closing-cta"
      aria-labelledby="about-cta-heading"
      className="wlr-bg-studio-glow w-full bg-[var(--accent)] py-20 md:py-28"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 text-center md:px-12">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--accent-foreground)]/80">
            Book Your Service
          </p>
          <h2
            id="about-cta-heading"
            className="font-display text-3xl tracking-tight text-[var(--accent-foreground)] md:text-5xl"
          >
            Ready to Book Your Service?
          </h2>
          <p className="text-sm text-[var(--accent-foreground)]/90 md:text-base">
            Request an estimate online or call{" "}
            <a
              href="tel:4805550182"
              className="font-semibold underline underline-offset-4 hover:opacity-80"
            >
              (480) 555-0182
            </a>{" "}
            and we will schedule your visit at our Scottsdale studio.
          </p>
          <div className="flex w-full flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              type="button"
              data-open-quote
              data-modal-mode="quote"
              className="w-full bg-[#14161a] text-white hover:bg-[#14161a]/90 focus-visible:ring-2 focus-visible:ring-[#14161a] sm:w-auto"
            >
              Request an Estimate
            </Button>
            <Link
              href="/contact"
              className="inline-flex w-full items-center justify-center rounded-md border border-[var(--accent-foreground)]/40 px-6 py-2.5 text-sm font-medium text-[var(--accent-foreground)] transition-colors hover:bg-[var(--accent-foreground)]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14161a] sm:w-auto"
            >
              Contact the Studio
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
