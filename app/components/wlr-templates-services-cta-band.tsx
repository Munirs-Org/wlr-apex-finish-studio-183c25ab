"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function WlrTemplatesServicesCtaBand() {
  return (
    <section
      aria-labelledby="wlr-services-closing-heading"
      className="wlr-bg-dots w-full bg-[var(--accent)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
          <div className="md:col-span-8">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-foreground)]/80 before:mr-2 before:content-['//']">
              Apex Finish Studio
            </p>
            <h2
              id="wlr-services-closing-heading"
              className="mt-4 text-3xl font-semibold tracking-tight text-[var(--accent-foreground)] [text-wrap:balance] md:text-5xl"
            >
              The finest interiors are defined by the invisible standard of
            </h2>
            <p className="mt-4 max-w-xl text-sm text-[var(--accent-foreground)]/80">
              Reserve your interior detail at our Scottsdale studio. Most
              bookings confirmed within one business day.
            </p>
          </div>
          <div className="flex md:col-span-4 md:justify-end">
            <Button
              type="button"
              data-open-quote
              className="bg-[var(--primary)] text-[var(--primary-foreground)] focus-visible:ring-2 focus-visible:ring-[var(--accent-foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)]"
            >
              Book a Detail
            </Button>
          </div>
        </div>
        <div className="mt-8 md:mt-10">
          <Link
            href="/contact"
            className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-foreground)] underline-offset-4 hover:underline"
          >
            Prefer full contact details? Visit /contact
          </Link>
        </div>
      </div>
    </section>
  );
}
