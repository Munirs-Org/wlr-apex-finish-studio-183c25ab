"use client";

import Link from "next/link";
import { Armchair, Sparkles, Car, ShieldCheck, Phone, type LucideIcon} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type Service = {
  badge: string;
  title: string;
  summary: string;
  href: string;
  icon: LucideIcon;
};

const services: Service[] = [
  {
    badge: "Cabin Care",
    title: "Interior Detail",
    summary:
      "Deep extraction of pet hair and stains, leather care, and interior conditioning for a like-new cabin.",
    href: "/services/interior-detail",
    icon: Armchair,
  },
  {
    badge: "Paint Prep",
    title: "Exterior Detail",
    summary:
      "Hand wash, decontamination, and protective dressing that restores gloss and shields the finish.",
    href: "/services/exterior-detail",
    icon: Sparkles,
  },
  {
    badge: "Complete Care",
    title: "Full Car Detailing",
    summary:
      "Interior and exterior combined in one visit, with ceramic interior coating for lasting protection.",
    href: "/services/full-car-detailing",
    icon: Car,
  },
  {
    badge: "Long-Term Shield",
    title: "Ceramic Coating",
    summary:
      "A bonded hydrophobic layer that locks in gloss and makes every future wash dramatically easier.",
    href: "/services/ceramic-coating",
    icon: ShieldCheck,
  },
];

function requestQuote(service: string) {
  window.dispatchEvent(
    new CustomEvent("wlr:open-quote", {
      detail: { service, mode: "quote" },
    })
  );
}

export default function WlrTemplatesLocalServicesServiceCards() {
  return (
    <section
      id="service-scope-cards"
      aria-labelledby="service-scope-cards-heading"
      className="wlr-bg-studio-glow w-full bg-[var(--background)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">
            Service Scope
          </p>
          <h2
            id="service-scope-cards-heading"
            className="mt-3 font-display text-3xl md:text-4xl tracking-tight text-white"
          >
            Interior Detail Services
          </h2>
          <p className="mt-4 text-sm text-neutral-400">
            Clear scope before work begins, with clean scheduling and
            follow-through.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.title}
                className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card p-6 transition-colors duration-200 hover:ring-1 hover:ring-amber-400/40 focus-within:ring-2 focus-within:ring-amber-400/60"
              >
                <span className="mb-1.5 inline-flex max-w-full items-center gap-2 self-start truncate rounded-full border border-border bg-[var(--surface-alt)] px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-neutral-400">
                  <Icon aria-hidden="true" className="h-3.5 w-3.5 text-[var(--primary)]" />
                  {service.badge}
                </span>
                <h3 className="line-clamp-2 text-balance font-display text-lg tracking-tight text-white">
                  {service.title}
                </h3>
                <p className="mt-2 min-w-0 text-sm text-neutral-400">
                  {service.summary}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-2 pt-2">
                  <Button
                    type="button"
                    size="sm"
                    className="flex-1 min-w-[110px] whitespace-nowrap shrink-0 bg-primary text-primary-foreground"
                    onClick={() => requestQuote(service.title)}
                  >
                    Request Quote
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="min-w-[110px] whitespace-nowrap shrink-0 border-border bg-background text-foreground"
                  >
                    <a href="tel:4805550182" aria-label={`Call about ${service.title}`}>
                      <Phone aria-hidden="true" className="h-3.5 w-3.5" />
                      Call
                    </a>
                  </Button>
                </div>

                <Link
                  href={service.href}
                  className="absolute inset-0 z-0"
                  aria-label={`Learn more about ${service.title}`}
                >
                  <span className="sr-only">View {service.title} details</span>
                </Link>
              </article>
            );
          })}
        </div>

        <div className="relative z-10 mt-8 flex flex-wrap items-center gap-3">
          <Badge variant="outline" className="border-border text-neutral-400">
            Serving Scottsdale, AZ
          </Badge>
          <Badge variant="outline" className="border-border text-neutral-400">
            Paradise Valley, AZ
          </Badge>
          <Badge variant="outline" className="border-border text-neutral-400">
            Phoenix, AZ
          </Badge>
        </div>
      </div>
    </section>
  );
}
