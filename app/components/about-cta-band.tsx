"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";

export default function AboutCtaBand() {
  return (
    <section
      id="about-cta-band"
      data-region="about-cta-band"
      className="wlr-bg-studio-glow relative w-full bg-[var(--accent)] py-20 md:py-28"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center px-6 md:px-12">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--accent-foreground)]">
            Book Your Service
          </p>
          <h2 className="font-display text-3xl md:text-5xl tracking-tight text-[var(--accent-foreground)]">
            Ready to Book Your Service?
          </h2>
          <p className="text-sm md:text-base text-[var(--accent-foreground)]/90">
            Request an estimate online or call (480) 555-0182 and we will
            schedule your visit at our Scottsdale studio.
          </p>
          <div className="flex w-full flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              type="button"
              data-open-quote
              data-wlr="open-quote"
              data-modal-mode="quote"
              className="bg-[#14161a] text-white hover:bg-[#14161a]/90 focus-visible:ring-2 focus-visible:ring-[#14161a] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)]"
            >
              Request an Estimate
            </Button>
            <Link
              href="/contact"
              className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-[var(--accent-foreground)]/40 px-6 text-sm font-medium text-[var(--accent-foreground)] transition-colors hover:bg-[var(--accent-foreground)]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-foreground)]"
            >
              Contact the Studio
            </Link>
            <a
              href="tel:4805550182"
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-foreground)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-foreground)]"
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