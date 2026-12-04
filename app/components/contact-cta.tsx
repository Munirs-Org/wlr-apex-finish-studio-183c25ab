"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ContactCta() {
  return (
    <section
      id="contact-cta-band"
      aria-labelledby="contact-cta-heading"
      className="w-full bg-[var(--accent)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-6 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-foreground)]">
            {"// READY WHEN YOU ARE"}
          </p>
          <h2
            id="contact-cta-heading"
            className="text-3xl font-semibold tracking-tight text-[var(--accent-foreground)] md:text-4xl"
          >
            Reserve your inspection slot
          </h2>
          <p className="text-base text-[var(--accent-foreground)]/80">
            Bring your vehicle in for a paint assessment and a written, no-pressure estimate.
          </p>
          <div className="mt-2 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              type="button"
              data-open-quote="book"
              className="w-full bg-[var(--primary)] text-[var(--primary-foreground)] focus-visible:ring-2 focus-visible:ring-[var(--accent-foreground)] sm:w-auto"
            >
              Book a Detail
            </Button>
            <Button
              asChild
              variant="outline"
              className="w-full border-[var(--accent-foreground)] bg-transparent text-[var(--accent-foreground)] hover:bg-[var(--accent-foreground)]/10 focus-visible:ring-2 focus-visible:ring-[var(--accent-foreground)] sm:w-auto"
            >
              <Link href="/contact">Contact the studio</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
