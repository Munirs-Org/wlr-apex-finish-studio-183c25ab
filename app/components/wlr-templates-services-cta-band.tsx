"use client";

import Link from "next/link";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function WlrTemplatesServicesCtaBand() {
  return (
    <section
      aria-labelledby="restore-your-cabin-heading"
      className="wlr-bg-studio-glow w-full bg-[var(--accent)] py-20 md:py-28"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 text-center md:px-12">
        <div className="flex max-w-3xl flex-col items-center gap-6">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--accent-foreground)]/60">
            Book Your Detail
          </p>
          <h2
            id="restore-your-cabin-heading"
            className="font-display text-3xl tracking-tight text-[var(--accent-foreground)] md:text-5xl"
          >
            Restore Your Cabin Today
          </h2>
          <p className="text-sm text-[var(--accent-foreground)]/70 md:text-base">
            Serving Scottsdale, Paradise Valley, and Phoenix from our Camelback
            Rd studio.
          </p>
          <div className="flex w-full flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              type="button"
              data-open-quote
              className="w-full bg-[var(--primary)] text-[var(--primary-foreground)] sm:w-auto"
            >
              Request Estimate
            </Button>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center underline underline-offset-4 transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-foreground)]"
            >
              Contact the Studio
            </Link>
          </div>
          <a
            href="tel:4805550182"
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-foreground)] underline-offset-4 hover:underline"
          >
            <Phone aria-hidden="true" className="h-4 w-4" />
            Call (480) 555-0182
          </a>
        </div>
      </div>
    </section>
  );
}
