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
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 md:px-12">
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
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button
              type="button"
              data-open-quote
              className="wlr:open-quote bg-[#14161a] text-white hover:bg-[#14161a]/90 focus-visible:ring-2 focus-visible:ring-[#14161a] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)]"
            >
              Book a Detail
            </Button>
            <a
              href="tel:+14805550182"
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-foreground)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14161a]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              (480) 555-0182
            </a>
          </div>
          <Link
            href="/contact"
            className="text-sm font-medium text-[var(--accent-foreground)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14161a]"
          >
            Prefer full contact details, directions, or hours? Visit our contact page.
          </Link>
        </div>
      </div>
    </section>
  );
}