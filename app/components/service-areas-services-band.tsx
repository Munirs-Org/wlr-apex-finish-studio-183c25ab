"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

const services = [
  {
    title: "Interior Detail",
    href: "/services/interior-detail",
    description:
      "A deep cabin reset covering leather care, carpet extraction, glass, and trim conditioning.",
  },
  {
    title: "Exterior Detail",
    href: "/services/exterior-detail",
    description:
      "Hand wash, full decontamination, and machine-applied protection for lasting gloss.",
  },
  {
    title: "PPF Clear Bra",
    href: "/services/ppf-clear-bra",
    description:
      "Self-healing film on impact zones, precision-cut for your exact vehicle.",
  },
  {
    title: "Paint Correction & Ceramic Coating",
    href: "/services/paint-correction",
    description:
      "Multi-stage defect removal followed by years of hydrophobic ceramic protection.",
  },
];

export default function ServiceAreasServicesBand() {
  return (
    <section
      id="services-editorial"
      aria-labelledby="services-editorial-heading"
      className="wlr-bg-editorial-rules w-full bg-[var(--color-surface-alt)]"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-28">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground text-center">
          What we deliver
        </p>
        <h2
          id="services-editorial-heading"
          className="mt-4 font-display text-2xl md:text-3xl tracking-tight text-foreground text-center text-balance"
        >
          Precision Automotive Detailing for Scottsdale and Beyond
        </h2>
        <p className="mt-4 mx-auto max-w-2xl text-sm text-muted-foreground leading-relaxed text-center">
          Every service below is available in all three service areas, performed
          to the same verified studio standard.
        </p>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-y-0 lg:divide-x divide-border">
          {services.map((service) => (
            <div key={service.title} className="min-w-0 lg:px-8 first:lg:pl-0 last:lg:pr-0">
              <h3 className="font-display text-lg tracking-tight text-foreground line-clamp-2 text-balance">
                {service.title}
              </h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                {service.description}
              </p>
              <button
                type="button"
                data-open-quote={service.title}
                data-quote-mode="quote"
                className="relative z-10 mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-primary)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] rounded-sm"
              >
                Request a Quote
                <span aria-hidden="true">&rarr;</span>
              </button>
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
