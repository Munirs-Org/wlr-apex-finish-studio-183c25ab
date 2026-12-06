"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const columns = [
  {
    title: "Interior Detail",
    href: "/services/interior-detail",
    body: "A deep cabin reset covering leather care, carpet extraction, glass, and trim conditioning.",
  },
  {
    title: "Exterior Detail",
    href: "/services/exterior-detail",
    body: "Hand wash, full decontamination, and machine-applied protection for lasting gloss.",
  },
  {
    title: "PPF Clear Bra",
    href: "/services/ppf-clear-bra",
    body: "Self-healing film on impact zones, precision-cut for your exact vehicle.",
  },
  {
    title: "Paint Correction & Ceramic Coating",
    href: "/services/paint-correction",
    body: "Multi-stage defect removal followed by years of hydrophobic protection.",
  },
];

export default function ServiceAreasServicesBand() {
  return (
    <section
      id="services-editorial"
      aria-labelledby="services-editorial-heading"
      className="wlr-bg-editorial-rules w-full bg-[var(--color-surface-alt)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground text-center">
          What we deliver
        </p>
        <h2
          id="services-editorial-heading"
          className="mt-4 font-display text-2xl md:text-3xl tracking-tight text-foreground text-center text-balance"
        >
          Precision Automotive Detailing for Scottsdale and Beyond
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-sm text-muted-foreground leading-relaxed">
          Every service below is available in all three service areas, performed
          to the same verified studio standard.
        </p>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-y-0 divide-y divide-[var(--color-border)]">
          {columns.map((col) => (
            <div key={col.title} className="min-w-0 lg:px-8 pt-8 lg:pt-0 first:pt-0 lg:first:pt-0">
              <h3 className="font-display text-lg tracking-tight text-foreground line-clamp-2 text-balance">
                {col.title}
              </h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                {col.body}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Link
                  href={col.href}
                  className="relative z-10 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-primary)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] rounded-sm"
                >
                  View Service
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Button
                  type="button"
                  variant="link"
                  size="sm"
                  data-open-quote={col.title}
                  data-quote-mode="quote"
                  className="relative z-10 h-auto p-0 text-sm font-medium text-[var(--color-primary)] underline-offset-4 hover:underline"
                >
                  Request a Quote
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <Button
            type="button"
            size="lg"
            data-open-quote="Book a Detail"
            data-quote-mode="book"
            className="bg-primary text-primary-foreground whitespace-nowrap"
          >
            Book a Detail
          </Button>
        </div>
      </div>
    </section>
  );
}