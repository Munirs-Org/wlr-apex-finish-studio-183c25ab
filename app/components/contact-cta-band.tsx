"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";

export default function ContactCtaBand() {
  return (
    <section
      id="contact-cta-band"
      aria-label="Ready to Book Your Service?"
      className="wlr-bg-studio-glow w-full bg-[var(--color-surface)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 place-items-center gap-4 text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--primary)]">
            Next Step
          </p>
          <h2 className="font-display text-3xl md:text-5xl tracking-tight text-[var(--color-foreground)]">
            Ready to Book Your Service?
          </h2>
          <p className="max-w-xl text-base text-neutral-300">
            Request an estimate or call the studio and we will confirm scope,
            timing, and pricing before any work begins.
          </p>
          <div className="mt-4 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              type="button"
              data-open-quote
              aria-haspopup="dialog"
              className="bg-primary text-primary-foreground focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-surface)]"
            >
              Request an Estimate
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-[var(--color-border)] bg-transparent text-[var(--color-neutral-dark)] hover:bg-white/5 focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-surface)]"
            >
              <Link href="/contact">Contact the Studio</Link>
            </Button>
            <a
              href="tel:4805550182"
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-neutral-dark)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] rounded-sm"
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
