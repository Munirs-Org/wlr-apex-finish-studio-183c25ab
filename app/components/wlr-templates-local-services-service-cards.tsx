import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import {
  Armchair,
  Sparkles,
  Car,
  ShieldCheck,
  Phone,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    badge: "Cabin",
    title: "Interior Detail",
    href: "/services/interior-detail",
    icon: Armchair,
    summary:
      "Deep vacuum, steam extraction, and stain removal for carpets, seats, and vents.",
  },
  {
    badge: "Paint",
    title: "Exterior Detail",
    href: "/services/exterior-detail",
    icon: Sparkles,
    summary:
      "Hand wash, decontamination, and sealant work that restores depth and gloss.",
  },
  {
    badge: "Complete",
    title: "Full Car Detailing",
    href: "/services/full-car-detailing",
    icon: Car,
    summary:
      "Interior and exterior combined into one meticulous, top-to-bottom service.",
  },
  {
    badge: "Protection",
    title: "Ceramic Coating",
    href: "/services/ceramic-coating",
    icon: ShieldCheck,
    summary:
      "Durable hydrophobic protection that locks in gloss and simplifies upkeep.",
  },
];

export default function WlrTemplatesLocalServicesServiceCards() {
  return (
    <section
      id="service-scope-cards"
      aria-labelledby="service-scope-cards-heading"
      className="wlr-bg-studio-glow relative w-full bg-[var(--background)] py-20 md:py-28"
    >
      <div className="relative mx-auto max-w-7xl px-6 md:px-12">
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
                <div className="mb-1.5 flex flex-wrap min-w-0 gap-2">
                  <Badge
                    variant="outline"
                    className="inline-flex max-w-full truncate border-border text-neutral-400"
                  >
                    {service.badge}
                  </Badge>
                </div>
                <div className="min-w-0">
                  <Icon
                    aria-hidden="true"
                    className="mb-3 h-5 w-5 text-[var(--primary)]"
                  />
                  <h3 className="font-display text-lg tracking-tight text-white">
                    <Link
                      href={service.href}
                      className="after:absolute after:inset-0 after:content-['']"
                    >
                      <span className="line-clamp-2 text-balance">
                        {service.title}
                      </span>
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm text-neutral-400">
                    {service.summary}
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-2 pt-2">
                  <button
                    type="button"
                    data-open-quote={service.title}
                    data-quote-mode="quote"
                    className="relative z-10 flex-1 min-w-[110px] whitespace-nowrap shrink-0 rounded-md bg-[var(--primary)] px-4 py-2 text-sm font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60"
                  >
                    Request Quote
                  </button>
                  <a
                    href="tel:4805550182"
                    aria-label="Call Apex Finish Studio at (480) 555-0182"
                    className="relative z-10 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border bg-background text-foreground transition-colors hover:border-amber-400/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60"
                  >
                    <Phone aria-hidden="true" className="h-4 w-4" />
                  </a>
                </div>
                <span
                  aria-hidden="true"
                  className="mt-4 inline-flex items-center gap-1 text-xs text-neutral-500 transition-colors group-hover:text-[var(--primary)]"
                >
                  View details
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </span>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
