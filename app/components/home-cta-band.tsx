"use client";

import Link from "next/link";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HomeCtaBand() {
  return (
    <section
      id="closing-cta"
      data-region="home-cta-band"
      className="wlr-bg-studio-glow relative w-full bg-[var(--accent)] text-[var(--accent-foreground)]"
    >
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-6 py-20 text-center md:max-w-7xl md:px-12 md:py-28">
        <p className="text-xs uppercase tracking-[0.2em] text-[var(--accent-foreground)]/70">
          Book Your Service
        </p>
        <h2 className="font-display text-3xl tracking-tight text-[var(--accent-foreground)] md:text-5xl">
          Ready to Book Your Detail?
        </h2>
        <p className="max-w-xl text-base text-[var(--accent-foreground)]/80">
          Request an estimate and we will confirm scope, timing, and pricing for
          your vehicle.
        </p>
        <div className="flex w-full flex-col items-center justify-center gap-3 sm:flex-row">
          <Button
            type="button"
            data-open-quote
            data-wlr="open-quote"
            data-mode="quote"
            className="w-full bg-[#14161a] text-white hover:bg-[#14161a]/90 focus-visible:ring-2 focus-visible:ring-[#14161a] sm:w-auto"
          >
            Request Estimate
          </Button>
          <Button
            asChild
            variant="outline"
            className="w-full border-[#14161a]/40 bg-transparent text-[var(--accent-foreground)] hover:bg-[#14161a]/10 focus-visible:ring-2 focus-visible:ring-[#14161a] sm:w-auto"
          >
            <a href="tel:4805550182">
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call (480) 555-0182
            </a>
          </Button>
        </div>
        <Link
          href="/contact"
          className="text-sm font-medium text-[var(--accent-foreground)] underline underline-offset-4 focus-visible:ring-2 focus-visible:ring-[#14161a] focus-visible:outline-none"
        >
          Prefer a full inquiry? Contact the studio
        </Link>
      </div>
    </section>
  );
}