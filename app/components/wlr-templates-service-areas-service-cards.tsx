"use client";

import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const services = [
  {
    badge: "Interior",
    title: "Interior Detailing",
    summary:
      "Cabin deep clean, leather care, and streak-free glass for daily drivers and exotics alike.",
  },
  {
    badge: "Exterior",
    title: "Exterior Detailing",
    summary:
      "Hand wash, full decontamination, and machine polish that restores depth and gloss.",
  },
  {
    badge: "Protection",
    title: "Full Car Protection",
    summary:
      "PPF clear bra and ceramic coating applied for long-term defense against Arizona roads.",
  },
  {
    badge: "Correction",
    title: "Paint Correction",
    summary:
      "Multi-stage defect removal that eliminates swirls, scratches, and oxidation.",
  },
];

function openQuote(service: string) {
  window.dispatchEvent(
    new CustomEvent("wlr:open-quote", { detail: { service, mode: "quote" } })
  );
}

export default function WlrTemplatesServiceAreasServiceCards() {
  return (
    <section
      id="core-services-directory"
      aria-labelledby="core-services-directory-heading"
      className="wlr-bg-studio-glow bg-surface py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-amber-400">
            Core Services Directory
          </p>
          <h2
            id="core-services-directory-heading"
            className="mt-3 font-display text-3xl md:text-4xl tracking-tight text-primary-foreground"
          >
            Detailing Services in the Scottsdale Area
          </h2>
          <p className="mt-4 text-sm text-neutral-400">
            Available across Scottsdale, Paradise Valley, and Phoenix.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <article
              key={service.title}
              className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-background p-6 transition-colors duration-200 hover:ring-1 hover:ring-amber-400/40"
            >
              <Badge
                variant="secondary"
                className="mb-1.5 inline-flex max-w-full self-start truncate"
              >
                {service.badge}
              </Badge>
              <h3 className="font-display text-lg tracking-tight text-primary-foreground">
                <Link
                  href="/services"
                  className="line-clamp-2 text-balance after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                >
                  {service.title}
                </Link>
              </h3>
              <p className="mt-3 min-w-0 text-sm text-neutral-400">
                {service.summary}
              </p>

              <div className="relative z-10 mt-6 flex flex-wrap gap-2 pt-2">
                <Button
                  type="button"
                  size="sm"
                  className="flex-1 min-w-[110px] whitespace-nowrap shrink-0"
                  onClick={() => openQuote(service.title)}
                >
                  Request Quote
                </Button>
                <a
                  href="tel:4805550182"
                  aria-label={`Call Apex Finish Studio about ${service.title}`}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border bg-background text-foreground transition-colors hover:border-amber-400/60 hover:text-amber-400"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10">
          <Button asChild size="lg">
            <Link href="/services">
              View All Services
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
