import Link from "next/link";

const parentServices = [
  { label: "Interior Detail", href: "/services" },
  { label: "Paint Correction", href: "/services" },
  { label: "Ceramic Coating", href: "/services" },
];

const localAreas = [
  { label: "Scottsdale, AZ", href: "/service-areas" },
  { label: "Paradise Valley, AZ", href: "/service-areas" },
  { label: "Phoenix, AZ", href: "/service-areas" },
];

const steps = [
  {
    num: "01",
    title: "Inspect",
    body: "Assess interior surfaces and agree on scope before any work begins.",
  },
  {
    num: "02",
    title: "Detail",
    body: "Deep clean, extract, condition, and protect every surface in the cabin.",
  },
  {
    num: "03",
    title: "Verify",
    body: "Final inspection with you before handoff, so nothing is left to chance.",
  },
];

export default function WlrTemplatesLocalServicesEditorialProcess() {
  return (
    <section
      id="precision-process"
      aria-labelledby="precision-process-heading"
      className="wlr-bg-editorial-rules bg-[var(--color-surface-alt)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Left column: heading + copy */}
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">
              Our Process
            </p>
            <h2
              id="precision-process-heading"
              className="mt-4 font-display text-3xl md:text-4xl tracking-tight text-[var(--color-foreground)]"
            >
              Precision Process for Interior Detailing
            </h2>
            <p className="mt-6 max-w-prose text-base text-neutral-300">
              Apex Finish Studio is a precision automotive detailing studio in
              Scottsdale specializing in interior detail, paint correction, and
              ceramic coating for daily drivers, luxury vehicles, and exotics.
            </p>
            <p className="mt-4 max-w-prose text-base text-neutral-300">
              Every interior follows the same disciplined sequence, so results
              stay consistent whether the cabin is a daily commuter or a
              weekend exotic.
            </p>
            <Link
              href="/service-areas"
              className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-[var(--color-primary)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
            >
              View Service Areas
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          {/* Right column: link lists separated by hairline rules */}
          <div className="lg:border-l lg:border-[var(--color-border)] lg:pl-12">
            <div>
              <h3 className="text-xs uppercase tracking-[0.2em] text-neutral-400">
                Parent Services
              </h3>
              <ul className="mt-4 space-y-3">
                {parentServices.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-base text-[var(--color-foreground)] underline-offset-4 hover:text-[var(--color-primary)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-8 border-t border-[var(--color-border)] pt-8">
              <h3 className="text-xs uppercase tracking-[0.2em] text-neutral-400">
                Local Areas
              </h3>
              <ul className="mt-4 space-y-3">
                {localAreas.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-base text-[var(--color-foreground)] underline-offset-4 hover:text-[var(--color-primary)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Three-step numbered process row */}
        <ol className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-12">
          {steps.map((step) => (
            <li
              key={step.num}
              className="border-t border-[var(--color-border)] pt-6"
            >
              <span className="font-display text-sm tabular-nums text-[var(--color-primary)]">
                {step.num}
              </span>
              <h3 className="mt-2 font-display text-xl tracking-tight text-[var(--color-foreground)]">
                {step.title}
              </h3>
              <p className="mt-2 max-w-prose text-sm text-neutral-300">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
