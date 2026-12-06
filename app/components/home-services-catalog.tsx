import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const services = [
  {
    title: "Interior Detail",
    href: "/services/interior-detail",
    badge: "Cabin Care",
    image: "/assets/images/home__product-grid__card-image.webp",
    alt: "Detailed stitched leather interior",
    summary:
      "Deep clean of cabin, upholstery, and trim with odor treatment for a refreshed interior.",
  },
  {
    title: "Exterior Detail & Paint Correction",
    href: "/services/exterior-detail",
    badge: "Paint Care",
    image: "/assets/images/home__product-grid__card-image-2.webp",
    alt: "Corrected paint panel line with gloss reflection",
    summary:
      "Hand wash, decontamination, and multi-stage machine polishing that restores true gloss.",
  },
  {
    title: "PPF Clear Bra & Ceramic Coating",
    href: "/services/ppf-clear-bra",
    badge: "Protection",
    image: "/assets/images/home__product-grid__card-image-3.webp",
    alt: "PPF clear bra edge detail",
    summary:
      "Self-healing film and ceramic gloss protection that shields paint from Arizona roads.",
  },
];

export default function HomeServicesCatalog() {
  return (
    <section
      id="core-services"
      aria-labelledby="core-services-heading"
      className="w-full bg-[var(--background)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">
          Core Services Directory
        </p>
        <h2
          id="core-services-heading"
          className="mt-3 font-display text-3xl md:text-5xl tracking-tight text-white"
        >
          What We Deliver
        </h2>
        <p className="mt-4 max-w-2xl text-sm md:text-base text-neutral-300">
          Clear scope before work begins, direct studio service, and clean
          scheduling with follow-through.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {services.map((service) => (
            <Card
              key={service.title}
              className="group relative overflow-hidden bg-card border-border focus-within:ring-2 focus-within:ring-[var(--primary)]"
            >
              <CardContent className="p-0">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6 min-w-0">
                  <div className="mb-1.5 flex flex-wrap min-w-0 gap-2">
                    <Badge
                      variant="outline"
                      className="inline-flex max-w-full truncate border-border text-neutral-300"
                    >
                      {service.badge}
                    </Badge>
                  </div>
                  <h3 className="font-display text-lg md:text-xl tracking-tight text-white line-clamp-2 text-balance">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm text-neutral-300">
                    {service.summary}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <Link
                      href={service.href}
                      className="relative z-10 inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-[var(--primary)] focus-visible:ring-2 focus-visible:ring-[var(--primary)] rounded-sm"
                    >
                      View Details
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <button
                      type="button"
                      data-open-quote={service.title}
                      data-quote-mode="quote"
                      className="relative z-10 inline-flex items-center whitespace-nowrap shrink-0 rounded-md bg-primary text-primary-foreground px-4 py-2 text-sm font-medium hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                    >
                      Request Quote
                    </button>
                  </div>
                </div>
              </CardContent>
              <Link
                href={service.href}
                aria-label={`Learn more about ${service.title}`}
                className="after:absolute after:inset-0"
              />
            </Card>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-md border border-primary px-5 py-2.5 text-sm font-medium text-primary hover:bg-primary/10 focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
          >
            View All Services
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <a
            href="tel:4805550182"
            className="inline-flex items-center gap-2 text-sm text-neutral-300 hover:text-white focus-visible:ring-2 focus-visible:ring-[var(--primary)] rounded-sm"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            (480) 555-0182
          </a>
        </div>
      </div>
    </section>
  );
}
