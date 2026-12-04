import Link from "next/link";
import { ChevronRight } from "lucide-react";

const areas: string[] = [
  "Scottsdale, AZ",
  "Paradise Valley, AZ",
  "Phoenix, AZ",
  "Tempe, AZ",
  "Mesa, AZ",
  "Chandler, AZ",
  "Gilbert, AZ",
  "Glendale, AZ",
  "Peoria, AZ",
];

export default function HomeServiceAreas() {
  return (
    <section
      id="service-areas"
      aria-labelledby="service-areas-heading"
      className="wlr-bg-grid relative w-full bg-surface-alt py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
      />
      <div className="relative mx-auto max-w-7xl px-6 md:px-12">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
          // Coverage
        </p>
        <h2
          id="service-areas-heading"
          className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-foreground"
        >
          Where we serve: Scottsdale to the Valley
        </h2>
        <p className="mt-4 max-w-xl font-mono text-sm text-muted-foreground">
          Mobile-ready scheduling across the Valley, with pickup and drop-off
          from the studio.
        </p>

        <ul className="mt-10 grid grid-cols-1 gap-2 md:grid-cols-3 md:gap-x-8">
          {areas.map((area) => (
            <li
              key={area}
              className="flex items-center gap-3 border-b border-border py-3"
            >
              <ChevronRight
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-primary"
              />
              <span className="font-mono text-sm tabular-nums text-foreground">
                {area}
              </span>
            </li>
          ))}
        </ul>

        <p className="mt-10 font-mono text-sm text-muted-foreground">
          Studio: 7420 E Camelback Rd, Suite 110, Scottsdale, AZ 85251 ·{" "}
          <a
            href="tel:+14805550182"
            className="text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            (480) 555-0182
          </a>
        </p>

        <div className="mt-8">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Get Directions &amp; Hours
          </Link>
        </div>
      </div>
    </section>
  );
}
