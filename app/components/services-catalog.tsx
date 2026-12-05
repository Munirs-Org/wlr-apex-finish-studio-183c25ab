"use client";

import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type Service = {
  title: string;
  category: string;
  summary: string;
  keyPoints: string[];
  href: string;
  image: string;
  alt: string;
};

const services: Service[] = [
  {
    title: "Interior Detail",
    category: "Cabin Care",
    summary:
      "A deep, careful reset for every surface inside the cabin, from stitched leather to vents and trim.",
    keyPoints: [
      "Steam-cleaned upholstery and carpets",
      "Leather cleaned and conditioned",
      "Glass, vents, and trim finished by hand",
    ],
    href: "/services/interior-detail",
    image: "/assets/images/services__product-grid__card-image.webp",
    alt: "Stitched leather interior detail after professional interior detailing",
  },
  {
    title: "Exterior Detail",
    category: "Paint Care",
    summary:
      "A safe, thorough wash process that restores clarity and depth without introducing swirl marks.",
    keyPoints: [
      "Two-bucket hand wash and wheel detail",
      "Iron and tar decontamination",
      "Hand-dried with plush microfiber",
    ],
    href: "/services/exterior-detail",
    image: "/assets/images/services__product-grid__card-image-2.webp",
    alt: "Dark car front end after exterior detailing with clean reflections",
  },
  {
    title: "Paint Correction",
    category: "Restoration",
    summary:
      "Multi-stage machine polishing that removes swirls, oxidation, and light scratches from the clear coat.",
    keyPoints: [
      "Paint depth measured before work",
      "Multi-stage compound and polish",
      "Panel wipe inspection under studio light",
    ],
    href: "/services/paint-correction",
    image: "/assets/images/services__product-grid__card-image-3.webp",
    alt: "Corrected paint panel showing mirror reflections after multi-stage paint correction",
  },
  {
    title: "Ceramic Coating",
    category: "Protection",
    summary:
      "A professional-grade ceramic layer that locks in gloss and shields paint from Arizona sun and dust.",
    keyPoints: [
      "Multi-year hydrophobic protection",
      "UV and chemical resistance",
      "Easier washes with lasting gloss",
    ],
    href: "/services/ceramic-coating",
    image: "/assets/images/services__product-grid__card-image-4.webp",
    alt: "Ceramic coated paint with water beading and deep gloss",
  },
  {
    title: "PPF Clear Bra",
    category: "Protection",
    summary:
      "Self-healing paint protection film installed on high-impact areas to stop chips before they start.",
    keyPoints: [
      "Full-front and custom coverage kits",
      "Self-healing top coat",
      "Precision-cut, edge-wrapped install",
    ],
    href: "/services/ppf-clear-bra",
    image: "/assets/images/services__product-grid__card-image-5.webp",
    alt: "PPF clear bra film edge installed on a headlight",
  },
  {
    title: "Full Car Detailing",
    category: "Complete Care",
    summary:
      "Our complete interior and exterior package, ideal before a sale, show, or simply a fresh start.",
    keyPoints: [
      "Full interior and exterior service",
      "Engine bay and wheels detailed",
      "Final walkaround with the client",
    ],
    href: "/services/full-car-detailing",
    image: "/assets/images/services__product-grid__card-image-6.webp",
    alt: "Fully detailed luxury coupe in low-key studio lighting",
  },
];

function openQuote(service: string) {
  window.dispatchEvent(
    new CustomEvent("wlr:open-quote", { detail: { service, mode: "quote" } })
  );
}

export default function ServicesCatalog() {
  return (
    <section
      id="services-catalog"
      aria-labelledby="services-catalog-heading"
      className="wlr-bg-studio-glow bg-surface py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">
            Core Services Directory
          </p>
          <h2
            id="services-catalog-heading"
            className="mt-3 font-display text-3xl md:text-4xl tracking-tight text-white"
          >
            Explore Luxury Car Detailing Services
          </h2>
          <p className="mt-4 text-sm text-neutral-300">
            Six focused capabilities, each delivered to a verified studio
            standard for daily drivers, luxury vehicles, and exotics.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              data-open-quote="Request an Estimate"
              data-quote-mode="quote"
              onClick={() => openQuote("Request an Estimate")}
              className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              Request an Estimate
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <a
              href="tel:4805550182"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-surface-alt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              (480) 555-0182
            </a>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:mt-16 md:grid-cols-3 md:gap-8">
          {services.map((service) => (
            <Card
              key={service.title}
              className="group relative overflow-hidden rounded-xl border border-border bg-surface-alt transition-shadow hover:shadow-[0_0_0_1px_rgba(224,163,46,0.4)] focus-within:ring-2 focus-within:ring-amber-400"
            >
              <CardContent className="p-0">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0 p-6">
                  <div className="mb-1.5 flex flex-wrap min-w-0 gap-2">
                    <Badge
                      variant="outline"
                      className="inline-flex max-w-full truncate border-border text-neutral-300"
                    >
                      {service.category}
                    </Badge>
                  </div>
                  <h3 className="line-clamp-2 text-balance font-display text-lg tracking-tight text-white">
                    <Link
                      href={service.href}
                      className="after:absolute after:inset-0 focus-visible:outline-none"
                    >
                      {service.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm text-neutral-300">
                    {service.summary}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {service.keyPoints.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-sm text-neutral-300"
                      >
                        <span
                          className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                          aria-hidden="true"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <div className="relative z-10 mt-6 flex flex-wrap gap-2">
                    <button
                      type="button"
                      data-open-quote={service.title}
                      data-quote-mode="quote"
                      onClick={() => openQuote(service.title)}
                      className="flex-1 min-w-[110px] whitespace-nowrap shrink-0 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                    >
                      Request Quote
                    </button>
                    <Link
                      href={service.href}
                      className="flex-1 min-w-[110px] whitespace-nowrap shrink-0 rounded-md border border-border bg-background px-4 py-2 text-center text-sm font-medium text-foreground transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                    >
                      View Details
                    </Link>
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
