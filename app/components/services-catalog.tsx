import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";

type Service = {
  title: string;
  category: string;
  href: string;
  image: string;
  alt: string;
  summary: string;
  keyPoints: string[];
};

const services: Service[] = [
  {
    title: "Interior Detail",
    category: "Cabin Care",
    href: "/services/interior-detail",
    image: "/assets/images/services__product-grid__card-image.webp",
    alt: "Stitched leather interior detail after professional interior detailing",
    summary:
      "A meticulous cabin reset for leather, trim, carpet, and glass, finished with odor-neutralizing treatment.",
    keyPoints: [
      "Deep extraction of carpet and upholstery",
      "Leather clean, condition, and protect",
      "Interior glass and vent detailing",
    ],
  },
  {
    title: "Exterior Detail",
    category: "Paint Care",
    href: "/services/exterior-detail",
    image: "/assets/images/services__product-grid__card-image-2.webp",
    alt: "Dark car front end after exterior detailing with clean reflections",
    summary:
      "A safe, thorough wash process that restores gloss and protects every exterior surface from the wheels up.",
    keyPoints: [
      "Two-bucket hand wash with pH-neutral soap",
      "Iron and tar decontamination",
      "Sealant or wax protection applied",
    ],
  },
  {
    title: "Full Car Detailing",
    category: "Complete Care",
    href: "/services/full-car-detailing",
    image: "/assets/images/services__product-grid__card-image-6.webp",
    alt: "Fully detailed luxury coupe in low-key studio lighting",
    summary:
      "Our complete interior and exterior program, ideal for daily drivers and luxury vehicles ready for a full reset.",
    keyPoints: [
      "Combined interior and exterior detail",
      "Engine bay and wheel well cleaning",
      "Final inspection to studio standard",
    ],
  },
  {
    title: "PPF Clear Bra",
    category: "Protection",
    href: "/services/ppf-clear-bra",
    image: "/assets/images/services__product-grid__card-image-5.webp",
    alt: "PPF clear bra film edge installed on a headlight",
    summary:
      "Self-healing paint protection film installed with precision patterns to guard high-impact panels from stone chips.",
    keyPoints: [
      "Computer-cut film for exact panel fit",
      "Self-healing topcoat against swirls",
      "High-impact zones: hood, bumper, mirrors",
    ],
  },
  {
    title: "Paint Correction",
    category: "Restoration",
    href: "/services/paint-correction",
    image: "/assets/images/services__product-grid__card-image-3.webp",
    alt: "Corrected paint panel showing mirror reflections after multi-stage paint correction",
    summary:
      "Multi-stage machine polishing that removes swirls, oxidation, and light scratches to reveal true paint depth.",
    keyPoints: [
      "Paint depth measured before polishing",
      "Multi-stage compound and polish",
      "Gloss verified under inspection lighting",
    ],
  },
  {
    title: "Ceramic Coating",
    category: "Protection",
    href: "/services/ceramic-coating",
    image: "/assets/images/services__product-grid__card-image-4.webp",
    alt: "Ceramic coated paint with water beading and deep gloss",
    summary:
      "A professional-grade ceramic layer that locks in corrected gloss and makes every future wash dramatically easier.",
    keyPoints: [
      "Hydrophobic, high-gloss barrier",
      "UV and chemical etch resistance",
      "Multi-year durability options",
    ],
  },
];

export default function ServicesCatalog() {
  return (
    <section
      id="services-catalog"
      aria-labelledby="services-catalog-heading"
      className="wlr-bg-studio-glow w-full bg-[var(--background)] py-20 md:py-28"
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
          <div className="mt-6">
            <button
              type="button"
              data-open-quote="Request an Estimate"
              data-quote-mode="quote"
              className="inline-flex items-center justify-center rounded-md bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              Request an Estimate
            </button>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:mt-16 md:grid-cols-3 md:gap-8">
          {services.map((service) => (
            <Card
              key={service.title}
              className="group relative overflow-hidden rounded-xl border border-[var(--border)] bg-card transition-shadow hover:shadow-lg focus-within:ring-2 focus-within:ring-amber-400"
            >
              <CardContent className="p-0">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.alt}
                    loading="eager"
                    decoding="sync"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <div className="mb-1.5 flex flex-wrap min-w-0 gap-2">
                    <Badge
                      variant="outline"
                      className="inline-flex max-w-full truncate border-[var(--border)] text-xs uppercase tracking-wider text-neutral-300"
                    >
                      {service.category}
                    </Badge>
                  </div>
                  <h3 className="min-w-0 font-display text-lg tracking-tight text-white line-clamp-2 text-balance">
                    {service.title}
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
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--primary)]"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      data-open-quote={service.title}
                      data-quote-mode="quote"
                      className="relative z-10 inline-flex items-center justify-center whitespace-nowrap shrink-0 rounded-md bg-[var(--primary)] px-4 py-2 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                    >
                      Request Quote
                    </button>
                    <Link
                      href={service.href}
                      className="relative z-10 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--primary)] transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                    >
                      View Details
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </CardContent>
              <Link
                href={service.href}
                aria-label={`Learn more about ${service.title}`}
                className="after:absolute after:inset-0 after:z-0"
              >
                <span className="sr-only">{service.title}</span>
              </Link>
            </Card>
          ))}
        </div>

        <div className="mt-16">
          <DynamicPostFeed postTypeSlug="services" limit={24} />
        </div>
      </div>
    </section>
  );
}
