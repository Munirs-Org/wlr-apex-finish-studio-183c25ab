"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

type ServiceRow = {
  numeral: string;
  title: string;
  scope: string;
  href: string;
};

const SERVICES: ServiceRow[] = [
  {
    numeral: "01",
    title: "Interior Detail",
    scope: "Deep-cleaned cabin, conditioned leather, glass and trim finished by hand.",
    href: "/services/interior-detail",
  },
  {
    numeral: "02",
    title: "Exterior Detail",
    scope: "Safe two-bucket wash, decontamination, and hand-dried gloss refinement.",
    href: "/services/exterior-detail",
  },
  {
    numeral: "03",
    title: "Full Car Detailing",
    scope: "Complete interior and exterior service for daily drivers and luxury vehicles.",
    href: "/services/full-car-detailing",
  },
  {
    numeral: "04",
    title: "PPF Clear Bra",
    scope: "Self-healing paint protection film installed panel by panel, edge wrapped.",
    href: "/services/ppf-clear-bra",
  },
  {
    numeral: "05",
    title: "Paint Correction",
    scope: "Multi-stage machine polishing that removes swirls, haze, and oxidation.",
    href: "/services/paint-correction",
  },
  {
    numeral: "06",
    title: "Ceramic Coating",
    scope: "Hydrophobic, high-gloss ceramic layer bonded for years of protection.",
    href: "/services/ceramic-coating",
  },
];

function openQuote(title: string) {
  window.dispatchEvent(
    new CustomEvent("wlr:open-quote", {
      detail: { item: title, model: title, currency: "USD", mode: "quote" },
    })
  );
}

export default function ServicesServiceIndexList() {
  return (
    <section id="service-index" className="bg-surface py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-amber-400/80">
          {"// SERVICE INDEX"}
        </p>
        <h2 className="mt-4 max-w-3xl text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
          Explore Luxury Car Detailing &amp; Paint Protection Services
        </h2>
        <p className="mt-4 max-w-2xl text-sm md:text-base text-muted-foreground">
          Six core services, one standard of finish. Every job is inspected under
          the light before it leaves the studio.
        </p>

        <div className="mt-12 divide-y divide-border border-y border-border">
          {SERVICES.map((service) => (
            <div key={service.numeral} className="relative">
              <Link
                href={service.href}
                className="group grid grid-cols-1 gap-3 py-8 transition-colors duration-200 hover:bg-white/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] md:grid-cols-[64px_minmax(0,1fr)_minmax(0,1.4fr)_48px] md:items-center md:gap-6 after:absolute after:inset-0"
              >
                <span className="font-mono text-sm tabular-nums text-amber-400/80">
                  {service.numeral}
                </span>
                <span className="min-w-0 truncate text-lg md:text-xl font-semibold tracking-tight text-foreground transition-colors duration-200 group-hover:text-amber-400">
                  {service.title}
                </span>
                <span className="min-w-0 text-sm md:text-base text-muted-foreground">
                  {service.scope}
                </span>
                <span className="hidden md:flex h-10 w-10 items-center justify-center justify-self-end">
                  <ArrowRight
                    aria-hidden="true"
                    className="h-5 w-5 text-amber-400 transition-transform duration-200 group-hover:translate-x-1"
                  />
                </span>
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => openQuote("Luxury Car Detailing & Paint Protection Services")}
            className="relative z-10 inline-flex items-center justify-center whitespace-nowrap rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
          >
            Request an Estimate
          </button>
        </div>
      </div>
    </section>
  );
}
