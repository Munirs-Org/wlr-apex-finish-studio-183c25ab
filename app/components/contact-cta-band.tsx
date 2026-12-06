"use client";

import Link from "next/link";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ContactCtaBand() {
  return (
    <section
      id="closing-cta"
      data-region="contact-cta-band"
      className="wlr-bg-studio-glow relative w-full bg-[var(--accent)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 place-items-center gap-4 text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--accent-foreground)]/80">
            Next Step
          </p>
          <h2 className="font-display text-3xl md:text-5xl tracking-tight text-[var(--accent-foreground)]">
            Ready to Book Your Service?
          </h2>
          <p className="max-w-xl text-base text-[var(--accent-foreground)]/80">
            Request an estimate or call the studio and we will confirm scope,
            timing, and pricing before any work begins.
          </p>
          <div className="mt-4 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              type="button"
              data-open-quote
              aria-haspopup="dialog"
              className="bg-[#14161a] text-white hover:bg-[#14161a]/90 focus-visible:ring-2 focus-visible:ring-[#14161a]/40"
            >
              Request an Estimate
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-[var(--accent-foreground)]/40 bg-transparent text-[var(--accent-foreground)] hover:bg-[var(--accent-foreground)]/10 focus-visible:ring-2 focus-visible:ring-[var(--accent-foreground)]/40"
            >
              <Link href="/contact">Contact the Studio</Link>
            </Button>
            <a
              href="tel:4805550182"
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-foreground)] underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-[var(--accent-foreground)]/40 rounded-sm"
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