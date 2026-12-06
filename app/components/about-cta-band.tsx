"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";

export default function AboutCtaBand() {
  return (
    <section
      id="about-cta-band"
      data-region="about-cta-band"
      className="wlr-bg-studio-glow w-full bg-[var(--accent)] text-[var(--accent-foreground)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12 py-20 md:py-28">
        <div className="flex flex-col items-center gap-6 max-w-2xl mx-auto text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--accent-foreground)]/80">
            Book Your Service
          </p>
          <h2 className="font-display text-3xl md:text-5xl tracking-tight text-[var(--accent-foreground)]">
            Ready to Book Your Service?
          </h2>
          <p className="text-sm md:text-base text-[var(--accent-foreground)]/85">
            Request an estimate online or call (480) 555-0182 and we will
            schedule your visit at our Scottsdale studio.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto">
            <Button
              type="button"
              data-open-quote
              data-wlr-open-quote="open-quote"
              data-modal-mode="quote"
              className="w-full sm:w-auto bg-[#14161a] text-white hover:bg-[#14161a]/90 focus-visible:ring-2 focus-visible:ring-[#14161a] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)]"
            >
              Request an Estimate
            </Button>
            <Button
              asChild
              variant="outline"
              className="w-full sm:w-auto border-[var(--accent-foreground)]/40 bg-transparent text-[var(--accent-foreground)] hover:bg-[var(--accent-foreground)]/10 focus-visible:ring-2 focus-visible:ring-[#14161a] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)]"
            >
              <Link href="/contact">Contact the Studio</Link>
            </Button>
          </div>
          <a
            href="tel:4805550182"
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-foreground)] underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-[#14161a] rounded-sm"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call (480) 555-0182
          </a>
        </div>
      </div>
    </section>
  );
}