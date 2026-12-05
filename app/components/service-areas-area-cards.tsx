import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const areas = [
  {
    badge: "Studio + Mobile",
    title: "Scottsdale, AZ",
    copy: "Full studio and mobile detailing from our Camelback Rd studio, covering interior detail, exterior detail, and full car detailing.",
    image: "/assets/images/service-areas__features__card-image.webp",
    alt: "Ceramic coating gloss on a detailed panel in Scottsdale",
  },
  {
    badge: "White-Glove Care",
    title: "Paradise Valley, AZ",
    copy: "White-glove care for collector and luxury vehicles, scheduled around your garage and your calendar.",
    image: "/assets/images/service-areas__features__card-image-2.webp",
    alt: "PPF clear bra edge on a luxury vehicle in Paradise Valley",
  },
  {
    badge: "Greater Phoenix",
    title: "Phoenix, AZ",
    copy: "Complete detailing and PPF clear bra installation extending across the Greater Phoenix area.",
    image: "/assets/images/service-areas__features__card-image-3.webp",
    alt: "Interior detail stitching on a vehicle serviced in Phoenix",
  },
];

export default function ServiceAreasAreaCards() {
  return (
    <section className="wlr-bg-editorial-rules bg-[#f2efe9] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="text-xs uppercase tracking-[0.2em] text-[#14161a]/60">
          Coverage
        </p>
        <h2 className="mt-3 font-display text-3xl md:text-4xl tracking-tight text-[#14161a]">
          Explore Luxury Car Detailing Service Areas
        </h2>
        <p className="mt-4 max-w-2xl text-sm md:text-base leading-relaxed text-[#14161a]/70">
          Three communities, one standard of finish. Choose your area to see how
          we work there.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-0 md:divide-x md:divide-y-0 divide-[#2a2d33]/15">
          {areas.map((area) => (
            <article
              key={area.title}
              className="group relative overflow-hidden rounded-xl md:rounded-none focus-within:ring-2 focus-within:ring-[#e0a32e] md:px-8"
            >
              <Link
                href="/services"
                className="after:absolute after:inset-0 after:z-0"
                aria-label={`Detailing services in ${area.title}`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg">
                  <img
                    src={area.image}
                    alt={area.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="min-w-0 pt-5">
                  <Badge
                    variant="outline"
                    className="mb-1.5 inline-flex max-w-full truncate border-[#2a2d33]/25 text-[#14161a]/70"
                  >
                    {area.badge}
                  </Badge>
                  <h3 className="line-clamp-2 text-balance font-display text-xl tracking-tight text-[#14161a] transition-colors group-hover:text-[#b57f1c]">
                    {area.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#14161a]/70">
                    {area.copy}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#14161a]">
                    View services
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
