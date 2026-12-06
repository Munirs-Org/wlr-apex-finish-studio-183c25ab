import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const proofCards = [
  {
    badge: "Craft",
    title: "Precision Craftsmanship",
    body: "Multi-stage paint correction, ceramic coating, and PPF installed by hand on daily drivers, luxury vehicles, and exotics.",
    href: "/services/paint-correction",
  },
  {
    badge: "Process",
    title: "Service Standards",
    body: "Clear scheduling, documented process steps, and honest before-and-after walkthroughs on every visit.",
    href: "/services/full-car-detailing",
  },
  {
    badge: "Coverage",
    title: "Greater Phoenix Coverage",
    body: "Serving Scottsdale, Paradise Valley, and Phoenix from our Camelback Rd studio in Scottsdale.",
    href: "/service-areas/scottsdale-az",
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
          {proofCards.map((card) => (
            <Card
              key={card.title}
              className="group relative overflow-hidden rounded-xl border border-black/15 bg-white transition-transform duration-200 hover:-translate-y-1 hover:border-[#e0a32e] focus-within:ring-2 focus-within:ring-[#e0a32e]"
            >
              <CardHeader className="flex-col items-start gap-1.5">
                <Badge
                  variant="outline"
                  className="mb-1.5 inline-flex max-w-full truncate border-black/20 text-[#4a4f5a]"
                >
                  {card.badge}
                </Badge>
                <CardTitle className="line-clamp-2 text-balance font-display text-xl tracking-tight text-[#14161a]">
                  {card.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-5">
                <p className="min-w-0 text-base text-[#4a4f5a]">{card.body}</p>
                <div className="flex flex-wrap gap-2">
                  <Button
                    type="button"
                    data-open-quote={card.title}
                    data-quote-mode="quote"
                    className="relative z-10 flex-1 min-w-[110px] whitespace-nowrap shrink-0 bg-[var(--primary)] text-[var(--primary-foreground)] hover:bg-[#c98f22]"
                  >
                    Get Quote
                  </Button>
                  <Link
                    href={card.href}
                    className="relative z-10 inline-flex min-w-[110px] flex-1 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-md border border-black/20 bg-white px-4 py-2 text-sm font-medium text-[#14161a] transition-colors hover:border-[#e0a32e] hover:text-[#e0a32e]"
                  >
                    View Details
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </CardContent>
              <Link
                href={card.href}
                aria-label={`Learn more about ${card.title}`}
                className="after:absolute after:inset-0"
              >
                <span className="sr-only">{card.title}</span>
              </Link>
            </Card>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Button
            type="button"
            data-open-quote="Apex Finish Studio Detail"
            data-quote-mode="book"
            className="whitespace-nowrap shrink-0 bg-[var(--primary)] text-[var(--primary-foreground)] hover:bg-[#c98f22]"
          >
            Book a Detail
          </Button>
        </div>
      </div>
    </section>
  );
}
