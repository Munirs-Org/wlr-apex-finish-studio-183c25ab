import Link from "next/link";
import { ChevronRight } from "lucide-react";

const areas = [
  { label: "SCOTTSDALE, AZ" },
  { label: "PARADISE VALLEY, AZ" },
  { label: "PHOENIX, AZ" },
];

export default function ContactAreaIndex() {
  return (
    <section
      id="service-area-index"
      className="wlr-bg-diagonal bg-[var(--surface-alt)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
          {"// COVERAGE"}
        </p>
        <h2 className="mt-3 text-3xl md:text-5xl font-semibold tracking-tight text-foreground">
          Serving Scottsdale to the Valley
        </h2>
        <p className="mt-4 max-w-xl text-base md:text-lg text-foreground/70">
          Pickup and drop-off available across our core service cities.
        </p>

        <div className="mt-10 grid grid-cols-1 max-w-3xl gap-4">
          {areas.map((area) => (
            <Link
              key={area.label}
              href="/service-areas"
              className="group relative flex items-center justify-between gap-4 rounded-[10px] border border-border bg-[var(--surface)] px-5 py-4 transition-colors hover:border-accent/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent after:absolute after:inset-0"
            >
              <span className="min-w-0 truncate font-mono text-lg tracking-widest text-foreground tabular-nums">
                {area.label}
              </span>
              <ChevronRight
                aria-hidden="true"
                className="relative z-10 h-5 w-5 shrink-0 text-accent transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          ))}
        </div>

        <div className="mt-8">
          <Link
            href="/service-areas"
            className="inline-flex items-center gap-2 rounded-[8px] bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            View Service Areas
            <ChevronRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
