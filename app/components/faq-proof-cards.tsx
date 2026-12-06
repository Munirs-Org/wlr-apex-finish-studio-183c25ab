import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const proofCards = [
  {
    badge: "Craft",
    title: "Precision Craftsmanship",
    body: "Multi-stage paint correction, ceramic coating, and PPF clear bra installed by hand on daily drivers, luxury vehicles, and exotics.",
  },
  {
    badge: "Process",
    title: "Service Standards",
    body: "Clear scheduling, documented process steps, and honest before-and-after walkthroughs on every vehicle we touch.",
  },
  {
    badge: "Coverage",
    title: "Greater Phoenix Coverage",
    body: "Serving Scottsdale, Paradise Valley, and Phoenix from our Camelback Rd studio in Scottsdale, AZ.",
  },
];

export default function FaqProofCards() {
  return (
    <section
      id="faq-proof-cards"
      aria-labelledby="faq-proof-cards-heading"
      className="wlr-bg-editorial-rules bg-[#f5f0e6] py-20 md:py-28"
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
            <article
              key={card.title}
              className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-black/15 bg-white/60 p-6 transition duration-200 hover:-translate-y-1 hover:border-[#e0a32e]/60 focus-within:ring-2 focus-within:ring-[#e0a32e]"
            >
              <div className="mb-1.5 flex flex-wrap min-w-0 gap-2">
                <Badge
                  variant="outline"
                  className="inline-flex max-w-full truncate border-black/20 text-[10px] uppercase tracking-[0.18em] text-[#4a4f5a]"
                >
                  {card.badge}
                </Badge>
              </div>
              <h3 className="line-clamp-2 text-balance font-display text-xl tracking-tight text-[#14161a]">
                {card.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#4a4f5a]">
                {card.body}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Button
            type="button"
            data-open-quote="Book a Detail"
            data-quote-mode="book"
            className="whitespace-nowrap shrink-0 bg-primary text-primary-foreground hover:bg-primary/90"
          >
            Book a Detail
          </Button>
        </div>
        <p className="mt-4 text-center text-sm text-[#4a4f5a]">
          Prefer to write to us first?{" "}
          <Link
            href="/contact"
            className="relative z-10 font-medium text-[#14161a] underline decoration-[#e0a32e] underline-offset-4 hover:text-[#e0a32e]"
          >
            Contact the studio
          </Link>
        </p>
      </div>
    </section>
  );
}
