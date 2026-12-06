import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";

export default function ServicesCatalog() {
  return (
    <section
      id="services-catalog"
      aria-labelledby="services-catalog-heading"
      className="wlr-bg-studio-glow relative w-full bg-[var(--background)] py-20 md:py-28"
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
            <a
              href="/contact"
              data-open-quote="quote"
              className="inline-flex items-center justify-center rounded-md bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
            >
              Request an Estimate
            </a>
          </div>
        </div>

        <div className="mt-12 md:mt-16">
          <DynamicPostFeed postTypeSlug="services" limit={24} />
        </div>
      </div>
    </section>
  );
}
