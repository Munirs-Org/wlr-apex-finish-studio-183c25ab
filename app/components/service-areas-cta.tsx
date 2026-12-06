"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function ServiceAreasCta() {
  return (
    <section
      aria-labelledby="service-areas-cta-heading"
      className="wlr-bg-studio-glow w-full bg-[var(--accent)] py-20 md:py-28"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 text-center md:px-12">
        <div className="flex max-w-2xl flex-col items-center gap-6">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--accent-foreground)]/70">
            Next step
          </p>
          <h2
            id="service-areas-cta-heading"
            className="font-display text-3xl tracking-tight text-[var(--accent-foreground)] md:text-5xl"
          >
            Ready to Schedule Your Detail?
          </h2>
          <p className="text-base text-[var(--accent-foreground)]/80">
            Book online in under a minute, or call (480) 555-0182 for
            personalized assistance.
          </p>
          <div className="flex w-full flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              type="button"
              data-open-quote
              className="w-full bg-[#14161a] text-white hover:bg-[#14161a]/90 focus-visible:ring-2 focus-visible:ring-[#14161a] sm:w-auto"
            >
              Book a Detail
            </Button>
            <a
              href="tel:+14805550182"
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-foreground)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14161a]"
            >
              Call (480) 555-0182
            </a>
          </div>
          <Link
            href="/contact"
            className="text-sm text-[var(--accent-foreground)]/80 underline-offset-4 hover:text-[var(--accent-foreground)] hover:underline"
          >
            Prefer full contact details, directions, or hours? Visit our
            contact page.
          </Link>
        </div>
      </div>
    </section>
  );
}
