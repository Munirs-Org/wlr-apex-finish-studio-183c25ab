import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const proofCards = [
  {
    badge: "Craft",
    title: "Precision Craftsmanship",
    body: "Multi-stage paint correction, ceramic coating, and PPF installed by hand on daily drivers, luxury vehicles, and exotics.",
  },
  {
    badge: "Process",
    title: "Service Standards",
    body: "Clear scheduling, documented process steps, and honest before-and-after walkthroughs on every visit.",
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
      className="wlr-bg-editorial-rules relative w-full bg-[var(--color-surface-alt)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-neutral-dark)]/60">
            Why Clients Choose Us
          </p>
          <h2
            id="faq-proof-cards-heading"
            className="mt-3 font-display text-3xl md:text-4xl tracking-tight text-[var(--color-neutral-dark)] text-balance"
          >
            The Apex Standard
          </h2>
          <p className="mt-4 text-base text-[var(--color-neutral-dark)]/70">
            What every visit to our Scottsdale studio includes, from first
            inspection to final hand-off.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {proofCards.map((card) => (
            <article
              key={card.title}
              className="relative flex min-w-0 flex-col overflow-hidden rounded-xl border border-[var(--color-border)] bg-white p-6 transition-transform duration-200 hover:-translate-y-1 hover:border-[var(--color-primary)] focus-within:ring-2 focus-within:ring-[var(--color-primary)] md:p-8"
            >
              <div className="mb-1.5 flex min-w-0 flex-col items-start gap-2">
                <Badge
                  variant="outline"
                  className="inline-flex max-w-full truncate border-[var(--color-primary)]/40 bg-[var(--color-primary)]/10 text-[#8a5f10]"
                >
                  {card.badge}
                </Badge>
              </div>
              <h3 className="line-clamp-2 text-balance font-display text-xl tracking-tight text-[#14161a]">
                {card.title}
              </h3>
              <p className="mt-3 min-w-0 text-sm leading-relaxed text-neutral-600">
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
            className="bg-primary text-primary-foreground whitespace-nowrap"
          >
            Book a Detail
          </Button>
        </div>
      </div>
    </section>
  );
}
