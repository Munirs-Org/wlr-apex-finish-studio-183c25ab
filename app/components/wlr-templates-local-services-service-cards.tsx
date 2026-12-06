"use client";

import Link from "next/link";
import { Armchair, Car, Sparkles, ShieldCheck, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

type Service = {
  title: string;
  badge: string;
  summary: string;
  href: string;
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
};

const services: Service[] = [
  {
    title: "Interior Detail",
    badge: "Cabin Care",
    summary:
      "Deep vacuuming, steam extraction, pet hair and stain removal, and interior conditioning for a like-new cabin.",
    href: "/services/interior-detail",
    icon: Armchair,
  },
  {
    title: "Exterior Detail",
    badge: "Paint Care",
    summary:
      "Hand wash, decontamination, and protective dressing that restore gloss and defend against Arizona sun.",
    href: "/services/exterior-detail",
    icon: Car,
  },
  {
    title: "Full Car Detailing",
    badge: "Complete",
    summary:
      "Interior and exterior combined in one appointment, finished with a walk-around quality check.",
    href: "/services/full-car-detailing",
    icon: Sparkles,
  },
  {
    title: "PPF Clear Bra",
    badge: "Protection",
    summary:
      "Self-healing paint protection film on high-impact panels to guard against chips, sand, and road debris.",
    href: "/services/ppf-clear-bra",
    icon: ShieldCheck,
  },
];

function openQuote(service: string) {
  window.dispatchEvent(
    new CustomEvent("wlr:open-quote", { detail: { service, mode: "quote" } })
  );
}

export default function WlrTemplatesLocalServicesServiceCards() {
  return (
    <section
      id="service-scope-cards"
      aria-labelledby="service-scope-cards-heading"
      className="wlr-bg-studio-glow relative w-full bg-[var(--background)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">
          Service Scope
        </p>
        <h2
          id="service-scope-cards-heading"
          className="mt-3 font-display text-3xl md:text-4xl tracking-tight text-white"
        >
          Interior Detail Services
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-neutral-400">
          Clear scope before work begins, with clean scheduling and follow-through.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.title}
                className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card p-6 transition-colors hover:ring-1 hover:ring-amber-400/40 focus-within:ring-2 focus-within:ring-amber-400/60"
              >
                <div className="mb-1.5 flex min-w-0 flex-wrap items-center gap-2">
                  <Badge
                    variant="outline"
                    className="inline-flex max-w-full truncate border-border text-neutral-400"
                  >
                    {service.badge}
                  </Badge>
                </div>
                <div className="flex items-center gap-3">
                  <Icon className="h-5 w-5 shrink-0 text-[var(--primary)]" aria-hidden />
                  <h3 className="min-w-0 line-clamp-2 text-balance font-display text-lg tracking-tight text-foreground">
                    {service.title}
                  </h3>
                </div>
                <p className="mt-3 min-w-0 text-sm text-muted-foreground">
                  {service.summary}
                </p>
                <div className="mt-6 flex flex-1 flex-wrap items-end gap-2">
                  <Button
                    type="button"
                    variant="default"
                    size="sm"
                    className="flex-1 min-w-[110px] whitespace-nowrap shrink-0 relative z-10 bg-primary text-primary-foreground"
                    onClick={() => openQuote(service.title)}
                  >
                    Request Quote
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="flex-1 min-w-[110px] whitespace-nowrap shrink-0 relative z-10 border border-border bg-background text-foreground"
                    onClick={() => openQuote(service.title)}
                    aria-label={`Call Apex Finish Studio about ${service.title}`}
                  >
                    <Phone className="mr-2 h-4 w-4" aria-hidden />
                    Call
                  </Button>
                </div>
                <Link
                  href={service.href}
                  className="after:absolute after:inset-0 after:content-['']"
                  aria-label={`Learn more about ${service.title}`}
                >
                  <span className="sr-only">View {service.title} details</span>
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
