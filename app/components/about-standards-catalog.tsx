"use client";

import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const standards = [
  {
    title: "Paint Correction",
    badge: "Multi-Stage",
    href: "/services/paint-correction",
    image: "/assets/images/about__product-grid__card-image.webp",
    alt: "Corrected paint hood with mirror-like gloss",
    summary:
      "Machine polishing that removes swirls, oxidation, and defects to restore true depth and clarity in the paint.",
  },
  {
    title: "Ceramic Coating",
    badge: "Long-Term Protection",
    href: "/services/ceramic-coating",
    image: "/assets/images/about__product-grid__card-image-2.webp",
    alt: "Water beading on ceramic coated paint",
    summary:
      "A bonded hydrophobic layer that locks in corrected gloss and shields the finish from Arizona sun and dust.",
  },
  {
    title: "PPF Clear Bra",
    badge: "Impact Defense",
    href: "/services/ppf-clear-bra",
    image: "/assets/images/about__product-grid__card-image-3.webp",
    alt: "Clear bra film applied over a headlight",
    summary:
      "Self-healing film applied to high-impact panels to guard against rock chips, sand blasting, and road debris.",
  },
  {
    title: "Full Car Detailing",
    badge: "Complete Care",
    href: "/services/full-car-detailing",
    image: "/assets/images/about__product-grid__card-image-4.webp",
    alt: "Pristine detailed car interior with stitched leather",
    summary:
      "Interior and exterior detail combined into one meticulous session for daily drivers, luxury vehicles, and exotics.",
  },
];

function openQuote(service: string) {
  window.dispatchEvent(
    new CustomEvent("wlr:open-quote", {
      detail: { service, mode: "quote" },
    })
  );
}

export default function AboutStandardsCatalog() {
  return (
    <section
      id="craft-standards"
      aria-labelledby="craft-standards-heading"
      className="wlr-bg-editorial-rules bg-[#f5f0e6] py-20 md:py-28"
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
          <p className="mt-4 text-sm text-[#4a4f5a]">
            The core services behind every Apex Finish Studio booking.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {standards.map((item) => (
            <Card
              key={item.title}
              className="group relative overflow-hidden rounded-xl border border-[#2a2d33] bg-[#14161a] text-[#f2efe9] transition-colors duration-200 hover:border-[#e0a32e]/60 focus-within:ring-2 focus-within:ring-[#e0a32e]"
            >
              <CardContent className="p-0">
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6">
                  <div className="flex flex-wrap min-w-0 gap-2">
                    <Badge
                      variant="outline"
                      className="mb-1.5 inline-flex max-w-full truncate border-[#e0a32e]/50 bg-transparent text-[#e0a32e]"
                    >
                      {item.badge}
                    </Badge>
                  </div>
                  <h3 className="font-display text-xl tracking-tight text-[#f2efe9]">
                    <Link
                      href={item.href}
                      className="after:absolute after:inset-0 after:z-0 line-clamp-2 text-balance"
                    >
                      {item.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm text-[#b9b4a9]">
                    {item.summary}
                  </p>
                  <div className="relative z-10 mt-5 flex flex-wrap gap-2">
                    <Button
                      type="button"
                      size="sm"
                      className="flex-1 min-w-[110px] whitespace-nowrap shrink-0 bg-primary text-primary-foreground"
                      onClick={() => openQuote(item.title)}
                    >
                      Request Quote
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      className="flex-1 min-w-[110px] whitespace-nowrap shrink-0 border border-[#2a2d33] bg-transparent text-[#f2efe9] hover:bg-[#1d2025]"
                      onClick={() => (window.location.href = "tel:4805550182")}
                    >
                      <Phone className="mr-2 h-4 w-4" aria-hidden="true" />
                      Call
                    </Button>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm text-[#e0a32e] transition-transform duration-200 group-hover:translate-x-1">
                    Learn More
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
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
            className="whitespace-nowrap shrink-0 bg-primary text-primary-foreground"
            onClick={() => openQuote("Apex Finish Studio")}
          >
            Request an Estimate
          </Button>
          <Link
            href="/contact"
            className="text-sm font-medium text-[#14161a] underline-offset-4 hover:underline"
          >
            Or send a full inquiry
          </Link>
        </div>
      </div>
    </section>
  );
}
