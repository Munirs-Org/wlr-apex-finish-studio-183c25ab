"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";

export default function AboutCtaBand() {
  return (
    <section
      id="closing-cta"
      aria-labelledby="about-cta-heading"
      className="wlr-bg-studio-glow w-full bg-[var(--color-surface)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-primary)]">
            Book Your Service
          </p>
          <h2
            id="about-cta-heading"
            className="font-display text-3xl md:text-5xl tracking-tight text-[var(--color-neutral-dark)]"
          >
            Ready to Book Your Service?
          </h2>
          <p className="text-sm md:text-base text-[var(--color-neutral-dark)]/70">
            Request an estimate online or call (480) 555-0182 and we will
            schedule your visit at our Scottsdale studio.
          </p>
          <div className="flex w-full flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              type="button"
              data-open-quote
              data-wlr-open-quote="quote"
              data-modal-mode="quote"
              className="bg-primary text-primary-foreground focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2"
              size="lg"
            >
              Request an Estimate
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-[var(--color-border)] bg-transparent text-[var(--color-neutral-dark)] hover:bg-[var(--color-surface-alt)] focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2"
            >
              <Link href="/contact">Contact the Studio</Link>
            </Button>
          </div>
          <a
            href="tel:4805550182"
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-neutral-dark)] underline-offset-4 hover:underline"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call (480) 555-0182
          </a>
        </div>
      </div>
    </section>
  );
}
