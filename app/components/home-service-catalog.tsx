"use client";

import Link from "next/link";
import {
  Sparkles,
  ShieldCheck,
  Layers,
  CircleDot,
  Wind,
  Car,
  ArrowUpRight,
  ShoppingCart,
  CalendarClock,
} from "lucide-react";

type Service = {
  index: string;
  title: string;
  slug: string;
  href: string;
  image: string;
  alt: string;
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
};

const services: Service[] = [
  {
    index: "01",
    title: "Paint Correction",
    slug: "paint-correction",
    href: "/services/paint-correction",
    image: "/assets/images/home__product-grid__card-image.webp",
    alt: "Paint thickness gauge measuring a corrected panel",
    icon: Sparkles,
  },
  {
    index: "02",
    title: "Ceramic Coating",
    slug: "ceramic-coating",
    href: "/services/ceramic-coating",
    image: "/assets/images/home__product-grid__card-image-2.webp",
    alt: "Ceramic coating applicator block and cloth",
    icon: ShieldCheck,
  },
  {
    index: "03",
    title: "PPF Clear Bra",
    slug: "ppf-clear-bra",
    href: "/services/ppf-clear-bra",
    image: "/assets/images/home__product-grid__card-image-3.webp",
    alt: "Roll of PPF clear bra film",
    icon: Layers,
  },
  {
    index: "04",
    title: "Wheel & Detail Finishing",
    slug: "exterior-detail",
    href: "/services/exterior-detail",
    image: "/assets/images/home__product-grid__card-image-4.webp",
    alt: "Polished alloy wheel face",
    icon: CircleDot,
  },
  {
    index: "05",
    title: "Interior Steam Detail",
    slug: "interior-detail",
    href: "/services/interior-detail",
    image: "/assets/images/home__product-grid__card-image-5.webp",
    alt: "Steam cleaning a car interior",
    icon: Wind,
  },
  {
    index: "06",
    title: "Full Car Detailing",
    slug: "full-car-detailing",
    href: "/services/full-car-detailing",
    image: "/assets/images/home__product-grid__card-image-6.webp",
    alt: "Microfiber wash mitt detail",
    icon: Car,
  },
];

function addToCart(service: Service) {
  window.dispatchEvent(
    new CustomEvent("wlr:cart-add", {
      detail: {
        slug: service.slug,
        title: service.title,
        price: 0,
        currency: "USD",
        image: service.image,
        quantity: 1,
      },
    })
  );
}

function reserve(service: Service) {
  window.dispatchEvent(
    new CustomEvent("wlr:open-quote", {
      detail: {
        item: service.title,
        model: service.title,
        price: 0,
        currency: "USD",
        mode: "reserve",
      },
    })
  );
}

export default function HomeServiceCatalog() {
  return (
    <section id="services-catalog" className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
            What We Do
          </p>
          <h2 className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
            Detailing, protection, correction
          </h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Explore luxury car detailing &amp; paint protection Scottsdale, Az
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.slug}
                className="group relative overflow-hidden rounded-xl border border-border bg-surface transition-transform duration-200 hover:-translate-y-0.5 hover:border-primary/40 focus-within:ring-2 focus-within:ring-primary"
              >
                <Link
                  href={service.href}
                  aria-label={service.title}
                  className="after:absolute after:inset-0"
                >
                  <span className="block aspect-[16/10] w-full overflow-hidden bg-surface-alt">
                    <img
                      src={service.image}
                      alt={service.alt}
                      loading="eager"
                      decoding="sync"
                      className="h-full w-full object-cover"
                    />
                  </span>
                </Link>

                <div className="flex flex-col gap-3 p-5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs tabular-nums text-primary">
                      {service.index}
                    </span>
                    <Icon className="h-4 w-4 text-primary" aria-hidden />
                  </div>

                  <h3 className="min-w-0 truncate text-base font-semibold text-foreground">
                    {service.title}
                  </h3>

                  <div className="h-px w-full bg-primary/40" aria-hidden />

                  <div className="relative z-10 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => addToCart(service)}
                      className="flex-1 min-w-[110px] whitespace-nowrap shrink-0 rounded-md bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                    >
                      <ShoppingCart className="mr-1.5 inline h-3.5 w-3.5" aria-hidden />
                      Add to Cart
                    </button>
                    <button
                      type="button"
                      onClick={() => reserve(service)}
                      className="flex-1 min-w-[110px] whitespace-nowrap shrink-0 rounded-md border border-border bg-background px-3 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary/60"
                    >
                      <CalendarClock className="mr-1.5 inline h-3.5 w-3.5" aria-hidden />
                      Reserve
                    </button>
                  </div>
                </div>

                <ArrowUpRight
                  className="pointer-events-none absolute right-4 top-4 z-10 h-4 w-4 text-foreground/40 opacity-0 transition-opacity group-hover:opacity-100"
                  aria-hidden
                />
              </div>
            );
          })}
        </div>

        <div className="mt-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            View All Services
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
