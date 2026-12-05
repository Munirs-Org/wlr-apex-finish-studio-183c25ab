import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const standards = [
  {
    title: "Paint Correction",
    badge: "Multi-Stage",
    href: "/services/paint-correction",
    image: "/assets/images/about__product-grid__card-image.webp",
    alt: "Corrected paint hood with mirror-like gloss",
    summary:
      "Machine polishing that removes swirls, oxidation, and light scratches to restore true depth and clarity.",
  },
  {
    title: "Ceramic Coating",
    badge: "Long-Term Protection",
    href: "/services/ceramic-coating",
    image: "/assets/images/about__product-grid__card-image-2.webp",
    alt: "Water beading on ceramic coated paint",
    summary:
      "A bonded hydrophobic layer that locks in gloss and shields paint from Arizona sun and dust.",
  },
  {
    title: "PPF Clear Bra",
    badge: "Impact Defense",
    href: "/services/ppf-clear-bra",
    image: "/assets/images/about__product-grid__card-image-3.webp",
    alt: "Clear bra film applied over a headlight",
    summary:
      "Self-healing film guarding high-strike panels against rock chips, road debris, and daily wear.",
  },
  {
    title: "Full Car Detailing",
    badge: "Complete Care",
    href: "/services/full-car-detailing",
    image: "/assets/images/about__product-grid__card-image-4.webp",
    alt: "Pristine detailed car interior with stitched leather",
    summary:
      "Interior and exterior detail combined into one meticulous, top-to-bottom service visit.",
  },
];

export default function AboutStandardsCatalog() {
  return (
    <section
      id="craft-standards"
      aria-labelledby="craft-standards-heading"
      className="wlr-bg-editorial-rules bg-[var(--color-surface-alt,#f2efe9)] bg-[#f2efe9] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">
            Verified Craft Standards
          </p>
          <h2
            id="craft-standards-heading"
            className="mt-3 font-display text-3xl md:text-4xl tracking-tight text-neutral-900"
          >
            Verified Craft Standards
          </h2>
          <p className="mt-4 text-sm text-neutral-600">
            The core services behind every Apex Finish Studio booking.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {standards.map((item) => (
            <Card
              key={item.title}
              className="group relative overflow-hidden rounded-xl border border-[#2a2d33] bg-[#14161a] text-[#f2efe9] transition-transform duration-300 hover:-translate-y-0.5 focus-within:ring-2 focus-within:ring-[#e0a32e]"
            >
              <CardContent className="p-0">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6">
                  <div className="mb-1.5 flex flex-wrap min-w-0 gap-2">
                    <Badge
                      variant="outline"
                      className="inline-flex max-w-full truncate border-[#2a2d33] bg-[#1d2025] text-[#e0a32e]"
                    >
                      {item.badge}
                    </Badge>
                  </div>
                  <h3 className="font-display text-xl tracking-tight text-[#f2efe9]">
                    <Link
                      href={item.href}
                      className="line-clamp-2 text-balance after:absolute after:inset-0 after:z-0 focus-visible:outline-none"
                    >
                      {item.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm text-neutral-400">{item.summary}</p>
                  <div className="relative z-10 mt-5 flex flex-wrap gap-2">
                    <button
                      type="button"
                      data-open-quote={item.title}
                      data-quote-mode="quote"
                      className="flex-1 min-w-[110px] whitespace-nowrap shrink-0 rounded-md bg-primary text-primary-foreground px-4 py-2 text-sm font-medium transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e0a32e]"
                    >
                      Request Quote
                    </button>
                    <a
                      href="tel:4805550182"
                      aria-label="Call Apex Finish Studio at (480) 555-0182"
                      className="flex-1 min-w-[110px] whitespace-nowrap shrink-0 inline-flex items-center justify-center gap-2 rounded-md border border-border bg-background text-foreground px-4 py-2 text-sm font-medium hover:bg-[#1d2025] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e0a32e]"
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      Call
                    </a>
                  </div>
                  <span className="relative z-10 mt-4 inline-flex items-center gap-1.5 text-sm text-[#e0a32e] transition-transform duration-300 group-hover:translate-x-1">
                    Learn More
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
