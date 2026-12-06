"use client";

import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const standards = [
  {
    badge: "Paint Correction",
    title: "Multi-Stage Paint Correction",
    summary:
      "Machine polishing that removes swirls, oxidation, and light scratches to restore true depth and gloss.",
    href: "/services/paint-correction",
    image: "/assets/images/about__product-grid__card-image.webp",
    alt: "Corrected paint hood with mirror-like gloss",
  },
  {
    badge: "Ceramic Coating",
    title: "Ceramic Coating",
    summary:
      "A bonded hydrophobic layer that locks in corrected gloss and shields paint from Arizona sun and dust.",
    href: "/services/ceramic-coating",
    image: "/assets/images/about__product-grid__card-image-2.webp",
    alt: "Water beading on ceramic coated paint",
  },
  {
    badge: "PPF Clear Bra",
    title: "PPF Clear Bra",
    summary:
      "Self-healing film guarding high-impact panels against rock chips, road debris, and daily wear.",
    href: "/services/ppf-clear-bra",
    image: "/assets/images/about__product-grid__card-image-3.webp",
    alt: "Clear bra film applied over a headlight",
  },
  {
    badge: "Full Detail",
    title: "Full Car Detailing",
    summary:
      "A complete interior and exterior reset, from deep cabin extraction to decontaminated, sealed paint.",
    href: "/services/full-car-detailing",
    image: "/assets/images/about__product-grid__card-image-4.webp",
    alt: "Pristine detailed car interior with stitched leather",
  },
];

function openQuote(service: string) {
  window.dispatchEvent(
    new CustomEvent("wlr:open-quote", { detail: { service, mode: "quote" } })
  );
}

export default function AboutStandardsCatalog() {
  return (
    <section
      id="craft-standards"
      aria-labelledby="craft-standards-heading"
      className="wlr-bg-editorial-rules w-full bg-[#f5f0e6] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">
            Verified Craft Standards
          </p>
          <h2
            id="craft-standards-heading"
            className="mt-3 font-display text-3xl md:text-4xl tracking-tight text-[#14161a]"
          >
            Verified Craft Standards
          </h2>
          <p className="mt-4 text-sm text-[#4a4f5a] md:text-base">
            The core services behind every Apex Finish Studio booking. Each one
            follows a documented process, performed by hand in our Scottsdale
            studio.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:mt-16 md:grid-cols-2 md:gap-8">
          {standards.map((item) => (
            <Card
              key={item.href}
              className="group relative overflow-hidden rounded-xl border border-[#2a2d33] bg-[#14161a] text-[#f2efe9] transition-transform duration-300 hover:-translate-y-1 focus-within:ring-2 focus-within:ring-[#e0a32e]"
            >
              <Link
                href={item.href}
                className="after:absolute after:inset-0 after:z-0 focus-visible:outline-none"
                aria-label={`${item.title} service details`}
              />
              <CardContent className="p-0">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-6 md:p-8">
                  <div className="mb-1.5 flex flex-wrap min-w-0 gap-2">
                    <Badge
                      variant="outline"
                      className="inline-flex max-w-full truncate border-[#e0a32e]/40 bg-[#e0a32e]/10 text-[#e0a32e]"
                    >
                      {item.badge}
                    </Badge>
                  </div>
                  <h3 className="font-display text-xl tracking-tight text-[#f2efe9] md:text-2xl">
                    <span className="line-clamp-2 text-balance">
                      {item.title}
                    </span>
                  </h3>
                  <p className="mt-3 text-sm text-[#b9b4a9]">
                    {item.summary}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-2">
                    <Button
                      type="button"
                      size="sm"
                      onClick={() => openQuote(item.title)}
                      className="relative z-10 flex-1 min-w-[110px] whitespace-nowrap shrink-0 bg-[#e0a32e] text-[var(--primary-foreground)] hover:bg-[#c98f22]"
                    >
                      Request Quote
                    </Button>
                    <a
                      href="tel:4805550182"
                      className="relative z-10 inline-flex h-9 min-w-[110px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md border border-[#2a2d33] px-4 text-sm text-[#f2efe9] transition-colors hover:border-[#e0a32e]/50 hover:text-[#e0a32e]"
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      Call
                    </a>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm text-[#e0a32e]">
                    Learn More
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-4">
          <Button
            type="button"
            size="lg"
            onClick={() => openQuote("Verified Craft Standards")}
            className="whitespace-nowrap shrink-0 bg-[#e0a32e] text-[var(--primary-foreground)] hover:bg-[#c98f22]"
          >
            Request an Estimate
          </Button>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#14161a] underline-offset-4 hover:underline"
          >
            Or send us a message
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}