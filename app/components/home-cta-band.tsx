"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function HomeCtaBand() {
  return (
    <section
      aria-labelledby="home-cta-heading"
      className="wlr-bg-studio-glow w-full bg-[var(--accent)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-foreground)]">
            // Reserve Your Bay
          </p>
          <h2
            id="home-cta-heading"
            className="text-3xl md:text-4xl font-semibold tracking-tight text-[var(--accent-foreground)]"
          >
            Your finish, under our light
          </h2>
          <p className="text-base text-[var(--accent-foreground)]/80">
            Book a detail at the Scottsdale studio and drive away with a finish
            worth inspecting.
          </p>
          <div className="flex w-full flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              type="button"
              data-open-quote
              className="w-full sm:w-auto whitespace-nowrap"
            >
              Book a Detail
            </Button>
            <Button
              asChild
              variant="outline"
              className="w-full sm:w-auto whitespace-nowrap border-[var(--accent-foreground)]/40 bg-transparent text-[var(--accent-foreground)] hover:bg-[var(--accent-foreground)]/10 hover:text-[var(--accent-foreground)]"
            >
              <Link href="/services">Explore Services</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
