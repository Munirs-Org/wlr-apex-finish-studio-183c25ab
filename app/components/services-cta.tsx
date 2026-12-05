"use client";

import Link from "next/link";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ServicesCta() {
  return (
    <section
      id="services-cta"
      className="wlr-bg-studio-glow w-full bg-[var(--accent)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 justify-items-center gap-6 text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--accent-foreground)]/70">
            Closing Conversion CTA Band
          </p>
          <h2 className="font-display text-3xl md:text-5xl tracking-tight text-[var(--accent-foreground)] text-center max-w-2xl">
            Ready to Book Your Service?
          </h2>
          <p className="text-sm md:text-base text-[var(--accent-foreground)]/80 text-center max-w-xl mx-auto">
            Request an estimate or call the studio and we will scope your
            vehicle the same week.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Button
              type="button"
              data-open-quote
              data-quote-mode="quote"
              className="bg-[var(--primary-foreground)] text-[var(--accent-foreground)] hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[var(--accent-foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)] rounded-[8px] px-8"
            >
              Request Estimate
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-[var(--accent-foreground)]/40 bg-transparent text-[var(--accent-foreground)] hover:bg-[var(--accent-foreground)]/10 focus-visible:ring-2 focus-visible:ring-[var(--accent-foreground)] rounded-[8px] px-8"
            >
              <Link href="/contact">Contact the Studio</Link>
            </Button>
          </div>
          <a
            href="tel:4805550182"
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-foreground)] underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-[var(--accent-foreground)] rounded"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call (480) 555-0182
          </a>
        </div>
      </div>
    </section>
  );
}
