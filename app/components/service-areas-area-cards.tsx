import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";

const areas = [
  {
    title: "Scottsdale, AZ",
    badge: "Studio + Mobile",
    href: "/service-areas/scottsdale-az",
    image: "/assets/images/service-areas__features__card-image.webp",
    alt: "Ceramic coating gloss on a detailed panel in Scottsdale",
    copy: "Full studio and mobile detailing from our Camelback Rd studio, covering interior detail, exterior detail, and ceramic coating.",
  },
  {
    title: "Paradise Valley, AZ",
    badge: "White-Glove Care",
    href: "/service-areas/paradise-valley-az",
    image: "/assets/images/service-areas__features__card-image-2.webp",
    alt: "PPF clear bra edge on a luxury vehicle in Paradise Valley",
    copy: "White-glove care for collector and luxury vehicles, scheduled around your garage and your calendar.",
  },
  {
    title: "Phoenix, AZ",
    badge: "Greater Phoenix",
    href: "/service-areas/phoenix-az",
    image: "/assets/images/service-areas__features__card-image-3.webp",
    alt: "Interior detail stitching on a vehicle serviced in Phoenix",
    copy: "Complete detailing and PPF clear bra installation extending across the Greater Phoenix area.",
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

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-y-0 divide-border">
          {areas.map((area) => (
            <div key={area.title} className="md:px-6 first:md:pl-0 last:md:pr-0">
              <Card className="group relative h-full overflow-hidden rounded-xl border-border bg-card transition-colors focus-within:ring-2 focus-within:ring-amber-500 hover:border-amber-500/40">
                <Link
                  href={area.href}
                  className="after:absolute after:inset-0"
                  aria-label={`View detailing services in ${area.title}`}
                >
                  <span className="sr-only">View {area.title}</span>
                </Link>
                <CardContent className="p-0">
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={area.image}
                      alt={area.alt}
                      loading="eager"
                      decoding="sync"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                </CardContent>
                <CardHeader className="min-w-0">
                  <Badge
                    variant="outline"
                    className="mb-1.5 inline-flex max-w-full w-fit truncate border-border text-muted-foreground"
                  >
                    {area.badge}
                  </Badge>
                  <CardTitle className="font-display text-xl tracking-tight text-foreground transition-colors group-hover:text-[var(--primary)]">
                    {area.title}
                  </CardTitle>
                  <CardDescription className="text-sm text-muted-foreground leading-relaxed">
                    {area.copy}
                  </CardDescription>
                </CardHeader>
                <CardContent className="relative z-10">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      data-open-quote={area.title}
                      data-quote-mode="quote"
                      className="inline-flex flex-1 min-w-[110px] items-center justify-center whitespace-nowrap rounded-md bg-[var(--primary)] px-4 py-2 text-sm font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90"
                    >
                      Get Quote
                    </button>
                    <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-medium text-foreground">
                      View Details
                      <ArrowRight
                        aria-hidden="true"
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      />
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <DynamicPostFeed postTypeSlug="service-areas" limit={24} />
        </div>
      </div>
    </section>
  );
}
