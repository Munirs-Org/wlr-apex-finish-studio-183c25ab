"use client";

import Link from "next/link";
import { Armchair, Car, Sparkles, ShieldCheck, Phone } from "lucide-react";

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
      "Deep vacuum, steam extraction, pet hair and stain removal, plus leather care and interior conditioning.",
    href: "/services/interior-detail",
    icon: Armchair,
  },
  {
    title: "Exterior Detail",
    badge: "Paint Safe",
    summary:
      "Two-bucket hand wash, decontamination, and a protective sealant that keeps gloss sharp between visits.",
    href: "/services/exterior-detail",
    icon: Car,
  },
  {
    title: "Full Car Detailing",
    badge: "Complete",
    summary:
      "Interior and exterior combined in one appointment, finished with a final inspection against our checklist.",
    href: "/services/full-car-detailing",
    icon: Sparkles,
  },
  {
    title: "Ceramic Coating",
    badge: "Long Term",
    summary:
      "Ceramic interior coating and exterior protection that locks in results and simplifies future cleaning.",
    href: "/services/ceramic-coating",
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
      className="wlr-bg-studio-glow bg-surface py-20 md:py-28"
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
          <p className="mt-3 text-sm text-neutral-400">
            Clear scope before work begins, with clean scheduling and
            follow-through.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.title}
                className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-surface-alt p-6 transition-colors hover:ring-1 hover:ring-amber-400/40 focus-within:ring-2 focus-within:ring-amber-400/60"
              >
                <span className="mb-1.5 inline-flex max-w-full items-center gap-2 truncate rounded-full border border-border bg-surface px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-neutral-400">
                  <Icon className="h-3.5 w-3.5 shrink-0 text-amber-400" aria-hidden />
                  {service.badge}
                </span>
                <h3 className="line-clamp-2 text-balance font-display text-lg tracking-tight text-white">
                  {service.title}
                </h3>
                <p className="mt-2 min-w-0 text-sm text-neutral-400">
                  {service.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-2 pt-2">
                  <button
                    type="button"
                    data-open-quote={service.title}
                    data-quote-mode="quote"
                    onClick={() => openQuote(service.title)}
                    className="relative z-10 flex-1 min-w-[110px] whitespace-nowrap shrink-0 rounded-md bg-primary text-primary-foreground px-4 py-2 text-sm font-medium transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                  >
                    Request Quote
                  </button>
                  <a
                    href="tel:4805550182"
                    className="relative z-10 flex-1 min-w-[110px] whitespace-nowrap shrink-0 rounded-md border border-border bg-background text-foreground px-4 py-2 text-sm font-medium transition-colors hover:border-amber-400/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <Phone className="h-3.5 w-3.5" aria-hidden />
                      Call
                    </span>
                  </a>
                </div>

                <Link
                  href={service.href}
                  className="after:absolute after:inset-0 focus-visible:outline-none"
                  aria-label={`View details for ${service.title}`}
                >
                  <span className="mt-4 inline-flex items-center gap-1 text-sm text-amber-400">
                    View Details
                    <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
                      &rarr;
                    </span>
                  </span>
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
