import Link from "next/link";
import { Button } from "@/components/ui/button";

const areas = [
  { name: "Scottsdale, AZ", note: "Home base studio on Camelback Rd" },
  { name: "Paradise Valley, AZ", note: "Concierge care for estate vehicles" },
  { name: "Phoenix, AZ", note: "Valley-wide scheduling by appointment" },
];

export default function AboutAreasList() {
  return (
    <section
      id="service-areas"
      aria-labelledby="about-areas-heading"
      className="bg-background py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-amber-500">
          // SERVICE AREAS
        </p>
        <h2
          id="about-areas-heading"
          className="mt-4 text-balance text-3xl md:text-4xl font-semibold tracking-tight text-neutral-50"
        >
          Serving Scottsdale to the Valley
        </h2>
        <p className="mt-4 max-w-xl text-base text-neutral-300">
          Client care from our Camelback Rd studio across the communities we
          serve.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-3 md:grid-cols-3">
          {areas.map((area) => (
            <div
              key={area.name}
              className="overflow-hidden rounded-xl border border-border bg-surface p-6"
            >
              <p className="font-mono text-sm tabular-nums text-neutral-300">
                <span className="text-amber-500">&gt;</span>{" "}
                <span className="text-neutral-50">{area.name}</span>
              </p>
              <p className="mt-2 text-sm text-neutral-400">{area.note}</p>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <Button asChild>
            <Link
              href="/service-areas"
              className="focus-visible:ring-2 focus-visible:ring-amber-500"
            >
              View Service Areas
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
