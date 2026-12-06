import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const standards = [
  {
    badge: "Paint Correction",
    title: "Multi-Stage Paint Correction",
    description:
      "Machine polishing that removes swirls, oxidation, and light scratches to restore true depth and gloss.",
    href: "/services/paint-correction",
    image: "/assets/images/about__product-grid__card-image.webp",
    alt: "Corrected paint hood with mirror-like gloss",
  },
  {
    badge: "Ceramic Coating",
    title: "Ceramic Coating Protection",
    description:
      "A bonded ceramic layer that locks in gloss and shields paint from Arizona sun, dust, and hard water.",
    href: "/services/ceramic-coating",
    image: "/assets/images/about__product-grid__card-image-2.webp",
    alt: "Water beading on ceramic coated paint",
  },
  {
    badge: "PPF Clear Bra",
    title: "PPF Clear Bra Installation",
    description:
      "Self-healing film applied to high-impact panels to stop rock chips before they reach the paint.",
    href: "/services/ppf-clear-bra",
    image: "/assets/images/about__product-grid__card-image-3.webp",
    alt: "Clear bra film applied over a headlight",
  },
  {
    badge: "Full Car Detailing",
    title: "Full Car Detailing",
    description:
      "A complete interior and exterior reset, from deep cabin extraction to decontaminated, sealed paint.",
    href: "/services/full-car-detailing",
    image: "/assets/images/about__product-grid__card-image-4.webp",
    alt: "Pristine detailed car interior with stitched leather",
  },
];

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
          <p className="mt-4 text-sm text-[#4a4f5a] md:text-base">
            The core services behind every Apex Finish Studio booking. Each one
            follows a documented process, performed by hand at our Scottsdale
            studio.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {standards.map((item) => (
            <Card
              key={item.title}
              className="group relative overflow-hidden rounded-xl border border-black/10 bg-[#14161a] text-[#f2efe9] transition-transform duration-300 hover:-translate-y-1 focus-within:ring-2 focus-within:ring-[#e0a32e]"
            >
              <CardContent className="p-0">
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 md:p-8">
                  <div className="mb-1.5 flex flex-wrap min-w-0 gap-2">
                    <Badge className="inline-flex max-w-full truncate border border-[#e0a32e]/40 bg-[#e0a32e]/10 text-[#e0a32e]">
                      {item.badge}
                    </Badge>
                  </div>
                  <h3 className="font-display text-xl tracking-tight text-[#f2efe9]">
                    <Link
                      href={item.href}
                      className="line-clamp-2 text-balance after:absolute after:inset-0 focus-visible:outline-none"
                    >
                      {item.title}
                    </Link>
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#b9bdc6]">
                    {item.description}
                  </p>
                  <div className="relative z-10 mt-6 flex flex-wrap items-center gap-2">
                    <Button
                      type="button"
                      data-open-quote={item.title}
                      data-quote-mode="quote"
                      className="bg-primary text-primary-foreground whitespace-nowrap shrink-0"
                    >
                      Request Quote
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      className="flex-1 min-w-[110px] whitespace-nowrap border-[#2a2d33] bg-transparent text-[#f2efe9] hover:bg-white/5 hover:text-[#f2efe9]"
                    >
                      <Link href={item.href}>
                        View Details
                        <ArrowRight
                          aria-hidden="true"
                          className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                        />
                      </Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Button
            type="button"
            data-open-quote="Apex Finish Studio"
            data-quote-mode="quote"
            className="bg-primary text-primary-foreground whitespace-nowrap shrink-0"
          >
            Request an Estimate
          </Button>
          <a
            href="tel:4805550182"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#14161a] underline-offset-4 hover:underline"
          >
            <Phone aria-hidden="true" className="h-4 w-4" />
            Call (480) 555-0182
          </a>
        </div>
      </div>
    </section>
  );
}
