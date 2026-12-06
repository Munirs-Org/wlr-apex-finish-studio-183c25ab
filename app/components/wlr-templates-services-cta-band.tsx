"use client";

import Link from "next/link";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function WlrTemplatesServicesCtaBand() {
  return (
    <section
      id="closing-quote-cta"
      data-region="wlr-templates-services-cta-band"
      className="wlr-bg-studio-glow relative w-full bg-[var(--accent)] py-20 md:py-28"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 text-center md:px-12">
        <div className="flex max-w-3xl flex-col items-center gap-6 md:gap-4">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--accent-foreground)]/60">
            Book Your Detail
          </p>
          <h2 className="font-display text-3xl tracking-tight text-[var(--accent-foreground)] md:text-5xl">
            Restore Your Cabin Today
          </h2>
          <p className="text-sm text-[var(--accent-foreground)]/70 md:text-base">
            Serving Scottsdale, Paradise Valley, and Phoenix from our Camelback
            Rd studio.
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row">
            <Button
              type="button"
              data-open-quote
              data-quote-mode="quote"
              className="bg-[#14161a] text-white hover:bg-[#14161a]/90 focus-visible:ring-2 focus-visible:ring-[#14161a]/40"
            >
              Request Estimate
            </Button>
            <Link
              href="/contact"
              className="text-sm font-medium text-[var(--accent-foreground)] underline underline-offset-4 transition-opacity hover:opacity-80"
            >
              Contact the Studio
            </Link>
          </div>
          <a
            href="tel:4805550182"
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-foreground)]/80 transition-opacity hover:opacity-80"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call (480) 555-0182
          </a>
        </div>
      </div>
    </section>
  );
}