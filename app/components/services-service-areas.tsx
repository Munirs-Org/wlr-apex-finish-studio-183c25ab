import Link from "next/link";
import { ArrowRight } from "lucide-react";

const cities = [
  { name: "Scottsdale, AZ", note: "Home studio" },
  { name: "Paradise Valley, AZ", note: "Pickup & drop-off" },
  { name: "Phoenix, AZ", note: "Pickup & drop-off" },
];

export default function ServicesServiceAreas() {
  return (
    <section className="w-full bg-surface py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-amber-400/80">
          {"// COVERAGE"}
        </p>
        <h2 className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
          Where We Serve: Scottsdale to the Valley
        </h2>
        <p className="mt-3 max-w-xl text-sm text-foreground/70">
          Pickup and drop-off available across our core service cities.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-3">
          {cities.map((city) => (
            <div
              key={city.name}
              className="group bg-surface px-6 py-8 transition-colors duration-200 hover:bg-white/[0.03] focus-within:bg-white/[0.03]"
            >
              <p className="font-mono text-sm text-foreground/90">
                <span className="mr-2 text-amber-400/80">&gt;</span>
                {city.name}
              </p>
              <p className="mt-2 font-mono text-xs uppercase tracking-[0.2em] text-foreground/50">
                {city.note}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8">
          <Link
            href="/service-areas"
            className="inline-flex items-center gap-2 font-mono text-sm text-amber-400 transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60 focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            View Service Areas
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
