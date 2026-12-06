"use client";

import Link from "next/link";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ServiceAreasCta() {
  return (
    <section
      id="cta-schedule"
      aria-labelledby="cta-schedule-heading"
      className="wlr-bg-studio-glow relative w-full overflow-hidden bg-[var(--accent)] py-20 md:py-28"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 text-center md:px-12">
        <div className="flex max-w-2xl flex-col items-center gap-6">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--accent-foreground)]/70">
            Next step
          </p>
          <h2
            id="cta-schedule-heading"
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
              // biome-ignore lint: wlr:open-quote opens the global quote modal in book mode
              data-wlr="open-quote"
              className="h-12 whitespace-nowrap rounded-[8px] bg-[#14161a] px-8 text-base font-semibold text-white focus-visible:ring-2 focus-visible:ring-[#14161a] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)]"
            >
              Book a Detail
            </Button>
            <a
              href="tel:+14805550182"
              className="inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-[8px] px-6 text-base font-semibold text-[var(--accent-foreground)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14161a]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              (480) 555-0182
            </a>
          </div>
          <Link
            href="/contact"
            className="text-sm font-medium text-[var(--accent-foreground)]/80 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14161a]"
          >
            Prefer full contact details, directions, or hours? Visit our contact page.
          </Link>
        </div>
      </div>
    </section>
  );
}