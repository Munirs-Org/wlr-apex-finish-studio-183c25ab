"use client";

import Link from "next/link";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ServiceAreasCta() {
  return (
    <section
      id="cta-schedule"
      aria-labelledby="cta-schedule-heading"
      className="wlr-bg-studio-glow relative w-full bg-[var(--accent)] py-20 md:py-28"
    >
      <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 md:px-12">
        <div className="flex max-w-2xl flex-col items-center gap-6 text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--accent-foreground)]/70">
            Next step
          </p>
          <h2
            id="cta-schedule-heading"
            className="font-display text-3xl md:text-5xl tracking-tight text-[var(--accent-foreground)]"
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
              className="w-full bg-[var(--primary)] text-[var(--primary-foreground)] focus-visible:ring-2 focus-visible:ring-amber-500 sm:w-auto"
            >
              Book a Detail
            </Button>
            <Button
              asChild
              variant="outline"
              className="w-full border-[var(--accent-foreground)]/30 bg-transparent text-[var(--accent-foreground)] hover:bg-[var(--accent-foreground)]/10 focus-visible:ring-2 focus-visible:ring-amber-500 sm:w-auto"
            >
              <a href="tel:+14805550182">
                <Phone aria-hidden="true" className="mr-2 h-4 w-4" />
                Call (480) 555-0182
              </a>
            </Button>
          </div>
          <Link
            href="/contact"
            className="text-sm font-medium text-[var(--accent-foreground)] underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-amber-500"
          >
            Prefer full contact details? Visit our contact page
          </Link>
        </div>
      </div>
    </section>
  );
}
