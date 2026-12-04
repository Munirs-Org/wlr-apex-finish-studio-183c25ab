"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ServiceAreasCtaBand() {
  return (
    <section
      aria-label="Book a detail"
      className="w-full bg-[var(--accent)] text-[var(--accent-foreground)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12 py-20 md:py-28">
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto gap-6">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-foreground)]">
            {"// Book"}
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-[var(--accent-foreground)]">
            Ready for a Flawless Finish?
          </h2>
          <p className="text-base text-[var(--accent-foreground)]/80">
            Book your detail online or call{" "}
            <a
              href="tel:+14805550182"
              className="font-semibold tabular-nums underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-[var(--accent-foreground)] rounded"
            >
              (480) 555-0182
            </a>{" "}
            to reserve your spot.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Button
              type="button"
              data-open-quote
              data-wlr="open-quote"
              data-modal-mode="book"
              className="bg-[var(--primary-foreground)] text-[var(--accent-foreground)] hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[var(--accent-foreground)]"
            >
              Book a Detail
            </Button>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-md border border-[var(--accent-foreground)]/40 px-6 py-2.5 text-sm font-medium text-[var(--accent-foreground)] hover:bg-[var(--accent-foreground)]/10 focus-visible:ring-2 focus-visible:ring-[var(--accent-foreground)] transition-colors"
            >
              Contact the Studio
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
