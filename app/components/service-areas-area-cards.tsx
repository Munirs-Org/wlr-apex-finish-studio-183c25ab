import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";

export default function ServiceAreasAreaCards() {
  return (
    <section
      id="service-areas-grid"
      aria-labelledby="service-areas-grid-heading"
      className="wlr-bg-editorial-rules bg-[var(--background)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Coverage
          </p>
          <h2
            id="service-areas-grid-heading"
            className="mt-3 font-display text-3xl md:text-4xl tracking-tight text-foreground"
          >
            Explore Luxury Car Detailing Service Areas
          </h2>
          <p className="mt-4 text-sm md:text-base text-muted-foreground leading-relaxed">
            Three communities, one standard of finish. Choose your area to see
            how we work there.
          </p>
        </div>

        <div className="mt-10 md:mt-12">
          <DynamicPostFeed postTypeSlug="service-areas" limit={24} />
        </div>
      </div>
    </section>
  );
}
