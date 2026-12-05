import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const services = [
  {
    title: "Interior Detail",
    badge: "Cabin Care",
    href: "/services/interior-detail",
    image: "/assets/images/home__product-grid__card-image.webp",
    alt: "Detailed stitched leather interior",
    summary:
      "Deep clean of cabin, upholstery, and trim with odor treatment for a refreshed interior.",
  },
  {
    title: "Exterior Detail & Paint Correction",
    badge: "Paint Work",
    href: "/services/exterior-detail",
    image: "/assets/images/home__product-grid__card-image-2.webp",
    alt: "Corrected paint panel line with gloss reflection",
    summary:
      "Hand wash, decontamination, and multi-stage machine polishing that restores true gloss.",
  },
  {
    title: "PPF Clear Bra & Ceramic Coating",
    badge: "Protection",
    href: "/services/ppf-clear-bra",
    image: "/assets/images/home__product-grid__card-image-3.webp",
    alt: "PPF clear bra edge detail",
    summary:
      "Self-healing film and ceramic gloss protection that shields paint from road wear.",
  },
];

export default function HomeServicesCatalog() {
  return (
    <section
      id="core-services"
      aria-labelledby="core-services-heading"
      className="w-full bg-[#14161a] py-20 md:py-28"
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
              className="group relative overflow-hidden rounded-xl border border-[#2a2d33] bg-[#1d2025] focus-within:ring-2 focus-within:ring-[#e0a32e]"
            >
              <CardContent className="flex h-full flex-col p-0">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex min-w-0 flex-1 flex-col p-6">
                  <div className="mb-1.5 flex flex-wrap min-w-0 gap-2">
                    <Badge
                      variant="outline"
                      className="inline-flex max-w-full truncate border-[#2a2d33] bg-transparent text-neutral-300"
                    >
                      {service.badge}
                    </Badge>
                  </div>
                  <h3 className="line-clamp-2 text-balance font-display text-lg md:text-xl tracking-tight text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm text-neutral-300">
                    {service.summary}
                  </p>
                  <div className="mt-auto pt-6">
                    <Link
                      href={service.href}
                      className="relative z-10 inline-flex items-center gap-1.5 text-sm font-medium text-neutral-200 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e0a32e]"
                    >
                      View Details
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <button
                        type="button"
                        data-open-quote={service.title}
                        data-quote-mode="quote"
                        className="flex-1 min-w-[110px] whitespace-nowrap shrink-0 rounded-md bg-[#e0a32e] px-4 py-2 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e0a32e] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1d2025]"
                      >
                        Request Quote
                      </button>
                      <a
                        href="tel:4805550182"
                        className="flex-1 min-w-[110px] whitespace-nowrap shrink-0 inline-flex items-center justify-center gap-1.5 rounded-md border border-[#2a2d33] bg-[#14161a] px-4 py-2 text-sm font-medium text-[#f2efe9] hover:border-[#e0a32e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e0a32e]"
                      >
                        <Phone className="h-4 w-4" aria-hidden="true" />
                        Call Studio
                      </a>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
