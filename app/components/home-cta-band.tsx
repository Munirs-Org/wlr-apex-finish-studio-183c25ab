"use client";

import Link from "next/link";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HomeCtaBand() {
  return (
    <section
      id="book-your-detail"
      aria-labelledby="home-cta-heading"
      className="wlr-bg-studio-glow w-full bg-[var(--color-surface)] text-[var(--color-neutral-dark)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="flex flex-col items-center text-center gap-6 max-w-3xl mx-auto py-20 md:py-28">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-primary)]">
            Book Your Service
          </p>
          <h2
            id="home-cta-heading"
            className="font-display text-3xl md:text-5xl tracking-tight text-[var(--color-neutral-dark)]"
          >
            Ready to Book Your Detail?
          </h2>
          <p className="text-base text-[var(--color-neutral-dark)]/70 max-w-xl">
            Request an estimate and we will confirm scope, timing, and pricing
            for your vehicle.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            <Button
              type="button"
              size="lg"
              data-open-quote
              data-modal-mode="quote"
              className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] whitespace-nowrap"
            >
              Request Estimate
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="w-full sm:w-auto border-[var(--color-border)] bg-transparent text-[var(--color-neutral-dark)] hover:bg-[var(--color-border)]/40 focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] whitespace-nowrap"
            >
              <a href="tel:4805550182">
                <Phone aria-hidden="true" className="h-4 w-4" />
                Call (480) 555-0182
              </a>
            </Button>
          </div>
          <Link
            href="/contact"
            className="text-sm font-medium text-[var(--color-neutral-dark)] underline underline-offset-4 hover:opacity-80 focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] rounded-sm"
          >
            Prefer the full contact form? Visit our contact page
          </Link>
        </div>
      </div>
    </section>
  );
}
