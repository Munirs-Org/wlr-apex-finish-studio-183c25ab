import Link from "next/link";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";

const services = [
  "Interior Detail",
  "Exterior Detail",
  "Full Car Detailing",
  "PPF Clear Bra",
  "Paint Correction",
  "Ceramic Coating",
];

export default function ServicesCatalog() {
  return (
    <section
      id="core-services-catalog"
      aria-labelledby="core-services-catalog-heading"
      className="wlr-bg-studio-glow relative w-full bg-[var(--background)] py-20 md:py-28"
    >
      <div className="relative mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">
            Core Services Directory
          </p>
          <h2
            id="core-services-catalog-heading"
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
              className="inline-flex items-center justify-center whitespace-nowrap rounded-md bg-[var(--primary)] px-5 py-2.5 text-sm font-semibold text-[var(--primary-foreground)] transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              Request an Estimate
            </button>
            <a
              href="tel:4805550182"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-md border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground transition hover:border-primary hover:text-primary"
            >
              Call (480) 555-0182
            </a>
          </div>
        </div>

        <div className="mt-12">
          <DynamicPostFeed postTypeSlug="services" limit={24} />
        </div>

        <p className="mt-10 text-sm text-neutral-400">
          Serving{" "}
          {services.map((s, i) => (
            <span key={s}>
              <Link
                href="/services"
                className="text-neutral-300 underline-offset-4 hover:text-primary hover:underline"
              >
                {s}
              </Link>
              {i < services.length - 1 ? ", " : ""}
            </span>
          ))}{" "}
          across Scottsdale, AZ, Paradise Valley, AZ, and Phoenix, AZ.
        </p>
      </div>
    </section>
  );
}
