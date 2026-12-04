import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const cards = [
  {
    title: "Paint Protection Film",
    badge: "PPF Clear Bra",
    spec: "// Self-healing film, edges wrapped clean",
    image: "/assets/images/services__features__card-image.webp",
    alt: "Installer smoothing paint protection film edge on a gloss black panel",
    offset: "",
  },
  {
    title: "Ceramic Coating",
    badge: "Ceramic",
    spec: "// Leveled flash-free, cured under inspection light",
    image: "/assets/images/services__features__card-image-2.webp",
    alt: "Ceramic coating applicator working across a dark clearcoat panel",
    offset: "lg:mt-16",
  },
];

export default function ServicesFeaturedProtection() {
  return (
    <section
      id="protection-features"
      aria-labelledby="protection-features-heading"
      className="wlr-bg-diagonal bg-surface-alt py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-amber-400/80">
          {"// PROTECTION, UP CLOSE"}
        </p>
        <h2
          id="protection-features-heading"
          className="mt-3 max-w-2xl text-3xl md:text-4xl font-semibold tracking-tight text-foreground"
        >
          Film and ceramic, installed by hand
        </h2>
        <p className="mt-3 max-w-xl text-sm md:text-base text-muted-foreground">
          Macro-level craft on every panel: film edges wrapped clean, ceramic
          leveled flash-free.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 md:mt-16 md:grid-cols-2 md:gap-8 lg:gap-12">
          {cards.map((card) => (
            <Card
              key={card.title}
              className={`group relative overflow-hidden rounded-xl border border-border bg-surface ${card.offset}`}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <img
                  src={card.image}
                  alt={card.alt}
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02] group-hover:opacity-95"
                />
              </div>
              <CardContent className="min-w-0 p-6">
                <div className="mb-1.5 flex flex-wrap min-w-0 gap-2">
                  <Badge
                    variant="outline"
                    className="max-w-full truncate border-border text-muted-foreground"
                  >
                    {card.badge}
                  </Badge>
                </div>
                <h3 className="text-2xl md:text-3xl font-semibold tracking-tight text-foreground">
                  {card.title}
                </h3>
                <p className="mt-2 font-mono text-xs md:text-sm text-muted-foreground">
                  {card.spec}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Button
                    type="button"
                    data-open-quote={card.title}
                    data-quote-mode="quote"
                    className="bg-primary text-primary-foreground whitespace-nowrap shrink-0"
                  >
                    Get a Quote
                  </Button>
                  <Link
                    href="/services"
                    className="relative z-10 inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    View Details
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </CardContent>
              <Link
                href="/services"
                aria-label={`Learn more about ${card.title}`}
                className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              />
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
