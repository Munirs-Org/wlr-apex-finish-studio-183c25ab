"use client";

import Link from "next/link";
import { Armchair, Droplets, ShieldCheck, Sparkles, Phone, type LucideIcon} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type ServiceCard = {
  badge: string;
  title: string;
  summary: string;
  href: string;
  icon: LucideIcon;
};

const cards: ServiceCard[] = [
  {
    badge: "Signature",
    title: "Full Interior Detail",
    summary:
      "Complete cabin reset: vacuuming, steam cleaning, glass, and trim care for daily drivers and luxury interiors.",
    href: "/services/interior-detail",
    icon: Sparkles,
  },
  {
    badge: "Deep Clean",
    title: "Pet Hair & Stain Removal",
    summary:
      "Targeted extraction lifts embedded pet hair and set-in stains from carpet, seats, and headliner.",
    href: "/services/interior-detail",
    icon: Droplets,
  },
  {
    badge: "Leather Care",
    title: "Leather Cleaning & Conditioning",
    summary:
      "Gentle cleansers and pH-balanced conditioners keep leather supple, clean, and protected from Arizona sun.",
    href: "/services/full-car-detailing",
    icon: Armchair,
  },
  {
    badge: "Protection",
    title: "Ceramic Interior Coating",
    summary:
      "A hydrophobic barrier on upholstery, trim, and screens that resists spills, UV fade, and daily wear.",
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
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <article
                key={card.title}
                className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card p-6 transition-colors duration-200 hover:ring-1 hover:ring-amber-400/40 focus-within:ring-2 focus-within:ring-amber-400/60"
              >
                <div className="mb-1.5">
                  <Badge
                    variant="outline"
                    className="inline-flex max-w-full truncate border-border text-neutral-400"
                  >
                    {card.badge}
                  </Badge>
                </div>
                <Icon
                  aria-hidden="true"
                  className="mb-4 h-6 w-6 text-[var(--primary)]"
                />
                <h3 className="min-w-0 font-display text-lg tracking-tight text-white line-clamp-2 text-balance">
                  {card.title}
                </h3>
                <p className="mt-3 min-w-0 text-sm text-neutral-400">
                  {card.summary}
                </p>
                <div className="mt-auto pt-6">
                  <div className="flex flex-wrap gap-2">
                    <Button
                      type="button"
                      size="sm"
                      className="flex-1 min-w-[110px] whitespace-nowrap shrink-0 bg-primary text-primary-foreground"
                      onClick={() => openQuote(card.title)}
                    >
                      Request Quote
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="flex-1 min-w-[110px] whitespace-nowrap shrink-0 border-border bg-background text-foreground"
                    >
                      <a href="tel:4805550182">
                        <Phone aria-hidden="true" className="h-4 w-4" />
                        Call
                      </a>
                    </Button>
                  </div>
                </div>
                <Link
                  href={card.href}
                  className="absolute inset-0 z-0"
                  aria-label={`Learn more about ${card.title}`}
                >
                  <span className="sr-only">View details</span>
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}