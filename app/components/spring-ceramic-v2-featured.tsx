import Link from "next/link";

const lineItems = [
  { label: "Multi-stage paint correction", note: "Swirls, scratches, haze", value: "$1,200" },
  { label: "Exterior hand wash + full decontamination", note: "Iron, tar, clay bar", value: "$250" },
  { label: "Interior detail + leather conditioning", note: "Full cabin reset", value: "$350" },
  { label: "5-year pro-grade ceramic coating", note: "Panels, trim, badges", value: "$1,800" },
  { label: "Wheel and glass ceramic seal", note: "Barrels, faces, windshield", value: "$300" },
];

export default function SpringCeramicV2Featured() {
  return (
    <section
      id="spring-ceramic-v2-featured"
      aria-labelledby="spring-ceramic-v2-featured-heading"
      className="border-t border-[var(--border)] bg-[var(--surface)]"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-28">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <div className="min-w-0">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--muted-foreground)]">
              The Package
            </p>
            <h2
              id="spring-ceramic-v2-featured-heading"
              className="mt-3 font-display text-3xl font-semibold tracking-[-0.02em] text-[var(--foreground)] md:text-4xl"
            >
              The Package, Line by Line
            </h2>
            <p className="mt-5 max-w-[65ch] text-base leading-relaxed text-[var(--muted-foreground)]">
              One transparent scope. No upsells mid-bay, no vague line items.
              Every stage below is performed in-house at our Scottsdale studio
              by the same certified installer from drop-off to final cure
              inspection.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                data-open-quote="Spring Ceramic V2 Package"
                data-quote-mode="reserve"
                className="whitespace-nowrap rounded-[10px] bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface)]"
              >
                Reserve Your Bay
              </button>
              <Link
                href="/services/paint-correction"
                className="whitespace-nowrap rounded-[10px] border border-[var(--border)] bg-[var(--background)] px-6 py-3 text-sm font-medium text-[var(--foreground)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
              >
                See Paint Correction
              </Link>
            </div>
          </div>

          <div className="min-w-0 overflow-hidden rounded-[14px] border border-[var(--border)] bg-[var(--surface-alt)]">
            <ul className="divide-y divide-[var(--border)]">
              {lineItems.map((item) => (
                <li
                  key={item.label}
                  className="flex min-w-0 items-baseline justify-between gap-4 px-6 py-4"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-[var(--foreground)]">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-xs text-[var(--muted-foreground)]">
                      {item.note}
                    </p>
                  </div>
                  <span className="shrink-0 text-sm font-semibold tabular-nums text-[var(--primary)]">
                    {item.value}
                  </span>
                </li>
              ))}
            </ul>
            <div className="flex items-baseline justify-between gap-4 border-t border-[var(--border)] bg-[var(--background)] px-6 py-5">
              <p className="text-sm font-semibold uppercase tracking-[0.08em] text-[var(--foreground)]">
                Total value
              </p>
              <p className="text-lg font-semibold tabular-nums text-[var(--primary)]">
                $3,900
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
