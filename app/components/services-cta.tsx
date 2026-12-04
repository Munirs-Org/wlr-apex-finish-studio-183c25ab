"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ServicesCta() {
  return (
    <section
      id="booking-cta"
      aria-label="Book a Detail"
      className="wlr-bg-studio-glow w-full bg-[var(--accent)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-5 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-[var(--accent-foreground)]/80">
            {"// BOOKING"}
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-[var(--accent-foreground)] md:text-5xl">
            Book a Detail
          </h2>
          <p className="text-base text-[var(--accent-foreground)]/80">
            Schedule your consultation for a flawless finish.
          </p>
          <div className="flex flex-col items-center gap-3 sm:flex-row">
            <Button
              type="button"
              data-open-quote
              data-quote-mode="book"
              className="bg-[var(--primary)] text-[var(--primary-foreground)] focus-visible:ring-2 focus-visible:ring-[var(--accent-foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)]"
            >
              Book a Detail
            </Button>
            <Button
              asChild
              variant="ghost"
              className="text-[var(--accent-foreground)] hover:bg-[var(--accent-foreground)]/10 focus-visible:ring-2 focus-visible:ring-[var(--accent-foreground)]"
            >
              <a href="tel:+14805550182">Call (480) 555-0182</a>
            </Button>
          </div>
          <p className="text-sm text-[var(--accent-foreground)]/70">
            Prefer to write first?{" "}
            <Link
              href="/contact"
              className="underline underline-offset-4 hover:text-[var(--accent-foreground)]"
            >
              Contact the studio
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
