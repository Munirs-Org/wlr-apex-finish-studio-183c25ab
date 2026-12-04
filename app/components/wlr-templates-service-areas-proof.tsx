import Link from "next/link";

const stats = [
  {
    value: "Scottsdale",
    label: "Home of the Studio",
    detail: "7420 E Camelback Rd, Suite 110, Scottsdale, AZ 85251",
  },
  {
    value: "Paradise Valley",
    label: "By-Appointment Service",
    detail: "Scheduled detail and protection work at your driveway or our studio.",
  },
  {
    value: "Phoenix",
    label: "Greater Valley Coverage",
    detail: "Serving drivers across the Valley with the same Apex standard.",
  },
];

export default function WlrTemplatesServiceAreasProof() {
  return (
    <section
      className="w-full wlr-bg-editorial-rules bg-[var(--surface-alt)]"
      aria-labelledby="coverage-heading"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-28">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
          {"// Coverage"}
        </p>
        <h2
          id="coverage-heading"
          className="mt-3 text-3xl font-semibold tracking-tight text-foreground md:text-4xl"
        >
          Local Coverage &amp; Response
        </h2>
        <p className="mt-3 max-w-xl text-sm text-muted-foreground md:text-base">
          One studio, three communities, one standard of finish.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 divide-y divide-border/40 md:mt-16 md:grid-cols-3 md:gap-8 md:divide-x md:divide-y-0">
          {stats.map((stat) => (
            <div
              key={stat.value}
              className="md:px-8 first:md:pl-0 last:md:pr-0"
            >
              <p className="text-2xl font-semibold tabular-nums text-primary md:text-3xl">
                {stat.value}
              </p>
              <p className="mt-2 text-sm font-medium uppercase tracking-wide text-foreground">
                {stat.label}
              </p>
              <p className="mt-3 flex items-start gap-2 text-sm text-muted-foreground">
                <span
                  aria-hidden="true"
                  className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                />
                <span>{stat.detail}</span>
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] bg-primary px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-alt)]"
          >
            Contact the Studio
          </Link>
        </div>
      </div>
    </section>
  );
}
