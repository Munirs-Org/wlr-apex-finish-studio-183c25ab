"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function FaqCta() {
  return (
    <section
      id="faq-cta-band"
      aria-labelledby="faq-cta-heading"
      className="w-full bg-[var(--accent)] py-20 md:py-28"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center px-6 text-center md:px-12">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--accent-foreground)]/70">
            Next Step
          </p>
          <h2
            id="faq-cta-heading"
            className="font-display text-3xl tracking-tight text-[var(--accent-foreground)] md:text-5xl"
          >
            Ready to Book Your Service?
          </h2>
          <p className="text-base text-[var(--accent-foreground)]/80">
            Reserve your slot at our Scottsdale studio or ask us anything before
            you commit.
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button
              type="button"
              data-open-quote
              data-wlr="open-quote"
              data-mode="book"
              className="bg-[#14161a] text-white hover:bg-[#14161a]/90 focus-visible:ring-2 focus-visible:ring-[#14161a] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)]"
            >
              Book a Detail
            </Button>
            <Link
              href="/contact"
              className="text-sm font-medium text-[var(--accent-foreground)] underline-offset-4 hover:underline"
            >
              Contact the Studio
            </Link>
            <a
              href="tel:4805550182"
              className="text-sm font-medium text-[var(--accent-foreground)] underline-offset-4 hover:underline"
            >
              Call (480) 555-0182
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}