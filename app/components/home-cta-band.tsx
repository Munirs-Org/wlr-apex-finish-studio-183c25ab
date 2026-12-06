"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Phone } from "lucide-react";

export default function HomeCtaBand() {
  return (
    <section
      id="closing-cta"
      aria-labelledby="closing-cta-heading"
      className="wlr-bg-studio-glow w-full bg-[var(--accent)] text-[var(--accent-foreground)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12 py-20 md:py-28">
        <div className="flex flex-col items-center text-center gap-6 max-w-3xl mx-auto">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--accent-foreground)]/70">
            Book Your Service
          </p>
          <h2
            id="closing-cta-heading"
            className="font-display text-3xl md:text-5xl tracking-tight text-[var(--accent-foreground)]"
          >
            Ready to Book Your Detail?
          </h2>
          <p className="text-base text-[var(--accent-foreground)]/80 max-w-xl">
            Request an estimate and we will confirm scope, timing, and pricing
            for your vehicle.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto">
            <Button
              type="button"
              data-open-quote
              data-wlr="open-quote"
              data-mode="quote"
              className="w-full sm:w-auto bg-[#14161a] text-white hover:bg-[#14161a]/90 focus-visible:ring-2 focus-visible:ring-[#14161a] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)]"
            >
              Request Estimate
            </Button>
            <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
              <a
                href="tel:4805550182"
                className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-foreground)] underline underline-offset-4 hover:opacity-80 focus-visible:ring-2 focus-visible:ring-[#14161a] rounded-sm"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call (480) 555-0182
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center text-sm font-medium text-[var(--accent-foreground)] underline underline-offset-4 hover:opacity-80 focus-visible:ring-2 focus-visible:ring-[#14161a] rounded-sm"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}