import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";

type AreaCard = {
  badge: string;
  title: string;
  description: string;
  href: string;
  image: string;
  alt: string;
};

const areaCards: AreaCard[] = [
  {
    badge: "Studio + Mobile",
    title: "Scottsdale, AZ",
    description:
      "Full studio and mobile detailing from our Camelback Rd studio, covering interior detail, exterior detail, and ceramic coating.",
    href: "/service-areas/scottsdale-az",
    image: "/assets/images/service-areas__features__card-image.webp",
    alt: "Ceramic coating gloss on a detailed panel in Scottsdale",
  },
  {
    badge: "White-Glove Care",
    title: "Paradise Valley, AZ",
    description:
      "White-glove care for collector and luxury vehicles, scheduled around your garage and your calendar.",
    href: "/service-areas/paradise-valley-az",
    image: "/assets/images/service-areas__features__card-image-2.webp",
    alt: "PPF clear bra edge on a luxury vehicle in Paradise Valley",
  },
  {
    badge: "Greater Phoenix",
    title: "Phoenix, AZ",
    description:
      "Complete detailing and PPF clear bra installation extending across the Greater Phoenix area.",
    href: "/service-areas/phoenix-az",
    image: "/assets/images/service-areas__features__card-image-3.webp",
    alt: "Interior detail stitching on a vehicle serviced in Phoenix",
  },
];

export default function ServiceAreasAreaCards() {
  return (
    <section
      id="service-areas-grid"
      aria-labelledby="service-areas-grid-heading"
      className="wlr-bg-editorial-rules bg-[var(--background)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
          Coverage
        </p>
        <h2
          id="service-areas-grid-heading"
          className="mt-3 font-display text-3xl md:text-4xl tracking-tight text-foreground"
        >
          Explore Luxury Car Detailing Service Areas
        </h2>
        <p className="mt-4 max-w-2xl text-sm md:text-base text-muted-foreground leading-relaxed">
          Three communities, one standard of finish. Choose your area to see how
          we work there.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-border">
          {areaCards.map((card) => (
            <Card
              key={card.href}
              className="group relative overflow-hidden rounded-xl border-border bg-card transition-colors focus-within:ring-2 focus-within:ring-amber-500 md:rounded-none md:border-0"
            >
              <CardContent className="p-0">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="min-w-0 p-6">
                  <Badge
                    variant="outline"
                    className="mb-1.5 inline-flex max-w-full truncate border-border text-muted-foreground"
                  >
                    {card.badge}
                  </Badge>
                  <h3 className="line-clamp-2 text-balance font-display text-xl tracking-tight text-foreground transition-colors group-hover:text-[var(--primary)]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {card.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    <button
                      type="button"
                      data-open-quote={card.title}
                      data-quote-mode="quote"
                      className="relative z-10 flex-1 min-w-[110px] whitespace-nowrap shrink-0 rounded-md bg-[var(--primary)] px-4 py-2 text-sm font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                    >
                      Get Quote
                    </button>
                    <span className="flex-1 min-w-[110px] whitespace-nowrap shrink-0 rounded-md border border-border bg-background px-4 py-2 text-center text-sm font-medium text-foreground">
                      View Details
                      <ArrowRight
                        aria-hidden="true"
                        className="ml-1.5 inline h-4 w-4 align-[-3px]"
                      />
                    </span>
                  </div>
                </div>
              </CardContent>
              <Link
                href={card.href}
                aria-label={`Learn more about detailing in ${card.title}`}
                className="after:absolute after:inset-0 after:content-[''] focus-visible:ring-2 focus-visible:ring-amber-500"
              />
            </Card>
          ))}
        </div>

        <div className="mt-16">
          <DynamicPostFeed postTypeSlug="service-areas" limit={24} />
        </div>
      </div>
    </section>
  );
}
