"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";

export default function HomeCtaBand() {
  return (
    <section
      aria-labelledby="home-cta-heading"
      className="wlr-bg-studio-glow w-full bg-[var(--accent)] py-20 md:py-28"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center px-6 text-center md:px-12">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--accent-foreground)]/80">
            Book Your Service
          </p>
          <h2
            id="home-cta-heading"
            className="font-display text-3xl tracking-tight text-[var(--accent-foreground)] md:text-5xl"
          >
            Ready to Book Your Detail?
          </h2>
          <p className="text-base text-[var(--accent-foreground)]/90">
            Request an estimate and we will confirm scope, timing, and pricing
            for your vehicle.
          </p>
          <div className="flex w-full flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              type="button"
              data-open-quote
              className="w-full bg-[#14161a] text-white hover:bg-[#14161a]/90 sm:w-auto"
            >
              Request Estimate
            </Button>
            <Button
              asChild
              variant="outline"
              className="w-full border-[#14161a]/40 bg-transparent text-[var(--accent-foreground)] hover:bg-[#14161a]/10 sm:w-auto"
            >
              <a href="tel:4805550182">
                <Phone aria-hidden="true" className="mr-2 h-4 w-4" />
                Call (480) 555-0182
              </a>
            </Button>
          </div>
          <Link
            href="/contact"
            className="text-sm font-medium text-[var(--accent-foreground)] underline underline-offset-4 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14161a]"
          >
            Prefer the full contact form? Visit our contact page
          </Link>
        </div>
      </div>
    </section>
  );
}
