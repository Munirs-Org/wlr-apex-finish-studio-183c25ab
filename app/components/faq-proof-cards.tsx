import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const cards = [
  {
    badge: "Craft",
    title: "Precision Craftsmanship",
    body: "Multi-stage paint correction, ceramic coating, and PPF clear bra installed by hand on daily drivers, luxury vehicles, and exotics.",
    href: "/services/paint-correction",
    cta: "View Details",
  },
  {
    badge: "Standards",
    title: "Service Standards",
    body: "Clear scheduling, documented process steps, and honest before-and-after walkthroughs on every appointment at our studio.",
    href: "/services/full-car-detailing",
    cta: "View Details",
  },
  {
    badge: "Coverage",
    title: "Greater Phoenix Coverage",
    body: "Serving Scottsdale, Paradise Valley, and Phoenix from our Camelback Rd studio with dedicated client care.",
    href: "/service-areas/scottsdale-az",
    cta: "View Details",
  },
];

export default function FaqProofCards() {
  return (
    <section
      id="faq-proof-cards"
      aria-labelledby="faq-proof-cards-heading"
      className="wlr-bg-editorial-rules w-full bg-[#f5f0e6] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">
            Why Clients Choose Us
          </p>
          <h2
            id="faq-proof-cards-heading"
            className="mt-3 font-display text-3xl md:text-4xl tracking-tight text-[#14161a]"
          >
            The Apex Standard
          </h2>
          <p className="mt-4 text-base text-[#4a4f5a]">
            What every visit to our Scottsdale studio includes, from first
            inspection to final hand-off.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {cards.map((card) => (
            <article
              key={card.title}
              className="group relative flex flex-col overflow-hidden rounded-xl border border-black/15 bg-white p-6 transition-transform duration-200 hover:-translate-y-1 hover:border-[#e0a32e] focus-within:border-[#e0a32e]"
            >
              <span className="mb-1.5 inline-flex max-w-full">
                <Badge
                  variant="outline"
                  className="truncate border-[#e0a32e]/60 text-[#14161a]"
                >
                  {card.badge}
                </Badge>
              </span>
              <h3 className="line-clamp-2 text-balance font-display text-xl tracking-tight text-[#14161a]">
                {card.title}
              </h3>
              <p className="mt-3 min-w-0 flex-1 text-sm leading-relaxed text-[#4a4f5a]">
                {card.body}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-2">
                <Button
                  asChild
                  variant="outline"
                  className="relative z-10 flex-1 min-w-[110px] whitespace-nowrap border-black/20 bg-white text-[#14161a] hover:bg-black/5"
                >
                  <Link href={card.href}>
                    {card.cta}
                    <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button
                  type="button"
                  data-open-quote={card.title}
                  data-quote-mode="quote"
                  className="relative z-10 flex-1 min-w-[110px] whitespace-nowrap bg-primary text-primary-foreground hover:opacity-90"
                >
                  Get Quote
                </Button>
              </div>
              <Link
                href={card.href}
                className="after:absolute after:inset-0"
                aria-label={`Learn more about ${card.title}`}
              >
                <span className="sr-only">Learn more about {card.title}</span>
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Button
            type="button"
            data-open-quote="Book a Detail"
            data-quote-mode="book"
            className="whitespace-nowrap bg-primary text-primary-foreground hover:opacity-90"
          >
            Book a Detail
            <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </section>
  );
}
