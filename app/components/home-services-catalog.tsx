import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const services = [
  {
    badge: "Interior",
    title: "Interior Detail",
    href: "/services/interior-detail",
    image: "/assets/images/home__product-grid__card-image.webp",
    alt: "Detailed stitched leather interior",
    copy: "Deep clean of cabin, upholstery, and trim with odor treatment, leaving every surface refreshed.",
  },
  {
    badge: "Exterior",
    title: "Exterior Detail & Paint Correction",
    href: "/services/exterior-detail",
    image: "/assets/images/home__product-grid__card-image-2.webp",
    alt: "Corrected paint panel line with gloss reflection",
    copy: "Hand wash, decontamination, and multi-stage machine polishing to restore true gloss and clarity.",
  },
  {
    badge: "Protection",
    title: "PPF Clear Bra & Ceramic Coating",
    href: "/services/ppf-clear-bra",
    image: "/assets/images/home__product-grid__card-image-3.webp",
    alt: "PPF clear bra edge detail",
    copy: "Self-healing film and ceramic gloss protection that shields paint from chips, sun, and daily wear.",
  },
];

export default function HomeServicesCatalog() {
  return (
    <section
      id="core-services"
      aria-labelledby="core-services-heading"
      className="bg-[var(--background)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">
            Core Services Directory
          </p>
          <h2
            id="core-services-heading"
            className="mt-3 font-display text-3xl md:text-5xl tracking-tight text-white"
          >
            What We Deliver
          </h2>
          <p className="mt-4 text-sm md:text-base text-neutral-300">
            Clear scope before work begins, direct studio service, and clean
            scheduling with follow-through.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {services.map((service) => (
            <Card
              key={service.title}
              className="group relative overflow-hidden rounded-xl border-border bg-card transition-colors duration-200 focus-within:ring-2 focus-within:ring-[var(--primary)] hover:border-[var(--primary)]/50"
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
                <div className="p-6">
                  <div className="mb-1.5 flex flex-wrap min-w-0 gap-2">
                    <Badge
                      variant="outline"
                      className="inline-flex max-w-full truncate border-border text-neutral-300"
                    >
                      {service.badge}
                    </Badge>
                  </div>
                  <h3 className="font-display text-lg tracking-tight text-white">
                    <Link
                      href={service.href}
                      className="after:absolute after:inset-0 after:z-10 line-clamp-2 text-balance"
                    >
                      {service.title}
                    </Link>
                  </h3>
                  <p className="mt-2 min-w-0 text-sm text-neutral-300">
                    {service.copy}
                  </p>
                  <div className="relative z-20 mt-5 flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      data-open-quote={service.title}
                      data-quote-mode="quote"
                      className="inline-flex min-w-[110px] flex-1 items-center justify-center whitespace-nowrap rounded-md bg-[var(--primary)] px-4 py-2 text-sm font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                    >
                      Request Quote
                    </button>
                    <a
                      href="tel:4805550182"
                      aria-label="Call Apex Finish Studio at (480) 555-0182"
                      className="inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-md border border-border bg-background px-4 py-2 text-sm text-foreground transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                    >
                      <Phone className="mr-2 h-4 w-4" aria-hidden="true" />
                      Call
                    </a>
                  </div>
                  <Link
                    href={service.href}
                    className="relative z-20 mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--primary)] hover:underline"
                  >
                    View service details
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-md border border-primary px-6 py-3 text-sm font-medium text-primary transition-colors hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
          >
            View All Services
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
