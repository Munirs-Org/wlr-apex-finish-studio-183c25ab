"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

type Area = {
  slug: string;
  label: string;
  spec: string;
  city: string;
  note: string;
  image: string;
  alt: string;
};

const AREAS: Area[] = [
  {
    slug: "scottsdale",
    label: "SCOTTSDALE, AZ",
    spec: "// 33.4942 N, 111.9261 W",
    city: "Scottsdale",
    note: "Studio appointments at our Camelback Rd suite plus mobile service across the city.",
    image: "/assets/images/service-areas__product-grid__card-image.webp",
    alt: "Polisher refining clearcoat on a dark panel in the Apex Finish Studio",
  },
  {
    slug: "paradise-valley",
    label: "PARADISE VALLEY, AZ",
    spec: "// 33.5312 N, 111.9426 W",
    city: "Paradise Valley",
    note: "Door-side pickup and return for ceramic coating and paint protection work.",
    image: "/assets/images/service-areas__product-grid__card-image-2.webp",
    alt: "Ceramic coating applicator on a dark hood under studio lighting",
  },
  {
    slug: "phoenix",
    label: "PHOENIX, AZ",
    spec: "// 33.4484 N, 112.0740 W",
    city: "Phoenix",
    note: "Scheduled mobile detailing routes covering Arcadia, Biltmore, and Camelback East.",
    image: "/assets/images/service-areas__product-grid__card-image-3.webp",
    alt: "Paint protection film edge installation on a painted panel",
  },
  {
    slug: "valley-wide",
    label: "VALLEY-WIDE MOBILE",
    spec: "// AZ METRO COVERAGE",
    city: "Greater Phoenix Metro",
    note: "Fully equipped mobile units bring the studio standard to your driveway.",
    image: "/assets/images/service-areas__product-grid__card-image-4.webp",
    alt: "Mobile detailing tools and microfiber weave under studio lighting",
  },
];

function requestEstimate(area: Area) {
  window.dispatchEvent(
    new CustomEvent("wlr:open-quote", {
      detail: {
        item: `Detailing service in ${area.city}`,
        model: area.city,
        currency: "USD",
        mode: "quote",
      },
    })
  );
}

export default function ServiceAreasServiceAreaGrid() {
  return (
    <section id="service-area-cards" className="bg-surface py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
            {"// Coverage"}
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl">
            Explore Service Areas Apex Finish Studio
          </h2>
          <p className="mt-4 text-sm text-muted-foreground">
            Dedicated routes across the Valley with studio and mobile
            appointments.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {AREAS.map((area) => (
            <article
              key={area.slug}
              className="group relative flex min-w-0 flex-col overflow-hidden rounded-xl border border-border bg-background transition-colors duration-200 focus-within:ring-2 focus-within:ring-primary hover:border-primary/60"
            >
              <div className="px-5 pt-5">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-foreground/80">
                  {area.label}
                </p>
                <p className="mt-1 font-mono text-xs tabular-nums text-muted-foreground">
                  {area.spec}
                </p>
              </div>

              <div className="mt-4 aspect-[4/3] w-full overflow-hidden bg-surface-alt">
                <img
                  src={area.image}
                  alt={area.alt}
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>

              <div className="flex min-w-0 flex-1 flex-col px-5 pb-5 pt-4">
                <h3 className="text-lg font-semibold tracking-tight">
                  {area.city}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">{area.note}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Button
                    type="button"
                    size="sm"
                    className="relative z-10 min-w-[110px] flex-1 whitespace-nowrap"
                    onClick={() => requestEstimate(area)}
                  >
                    Request an Estimate
                  </Button>
                </div>
              </div>

              <Link
                href="/contact"
                aria-label={`Book detailing service in ${area.city}`}
                className="after:absolute after:inset-0"
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
