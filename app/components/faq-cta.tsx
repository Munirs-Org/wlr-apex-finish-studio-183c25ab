"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";

export default function FaqCta() {
  return (
    <section
      id="faq-cta-band"
      aria-labelledby="faq-cta-heading"
      className="w-full bg-[var(--color-surface)] py-20 md:py-28"
    >
      <div className="wlr-bg-studio-glow">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--primary)]">
              Next Step
            </p>
            <h2
              id="faq-cta-heading"
              className="font-display text-3xl md:text-5xl tracking-tight text-[var(--color-neutral-dark)]"
            >
              Ready to Book Your Service?
            </h2>
            <p className="text-base text-neutral-600">
              Reserve your slot at our Scottsdale studio or ask us anything
              before you commit.
            </p>
            <div className="flex w-full flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                type="button"
                data-open-quote
                data-modal-mode="book"
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 sm:w-auto"
              >
                Book a Detail
              </Button>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-md border border-[var(--color-border)] px-4 py-2 text-sm font-medium text-[var(--color-neutral-dark)] transition-colors hover:bg-[var(--color-surface-alt)]"
              >
                Contact the Studio
              </Link>
              <a
                href="tel:4805550182"
                className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-neutral-dark)] underline underline-offset-4 transition-opacity hover:opacity-80"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                (480) 555-0182
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
