import Link from "next/link";

const services = [
  { label: "Interior Detail", href: "/services/interior-detail" },
  { label: "Exterior Detail", href: "/services/exterior-detail" },
  { label: "Full Car Detailing", href: "/services/full-car-detailing" },
  { label: "Paint Correction", href: "/services/paint-correction" },
  { label: "Ceramic Coating", href: "/services/ceramic-coating" },
];

const areas = [
  { label: "Scottsdale, AZ", href: "/service-areas/scottsdale-az" },
  { label: "Paradise Valley, AZ", href: "/service-areas/paradise-valley-az" },
  { label: "Phoenix, AZ", href: "/service-areas/phoenix-az" },
];

const steps = [
  {
    num: "01",
    title: "Inspect",
    copy: "Assess interior surfaces and agree on scope before any work begins.",
  },
  {
    num: "02",
    title: "Detail",
    copy: "Deep clean, extract, condition, and protect every surface in the cabin.",
  },
  {
    num: "03",
    title: "Verify",
    copy: "Final inspection with you before handoff, so nothing is left to chance.",
  },
];

export default function WlrTemplatesLocalServicesEditorialProcess() {
  return (
    <section
      id="precision-process"
      className="wlr-bg-editorial-rules bg-[#f5f0e6] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Left column: heading + copy */}
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">
              Our Process
            </p>
            <h2 className="mt-3 font-display text-3xl tracking-tight text-neutral-900 md:text-4xl">
              Precision Process for Interior Detailing
            </h2>
            <p className="mt-5 max-w-prose text-base text-neutral-700">
              Apex Finish Studio is a precision automotive detailing studio in
              Scottsdale specializing in interior detail, paint correction, and
              ceramic coating for daily drivers, luxury vehicles, and exotics.
            </p>
            <p className="mt-4 max-w-prose text-base text-neutral-700">
              Every interior follows the same disciplined sequence, so results
              stay consistent whether the cabin is a daily commuter or a
              weekend exotic.
            </p>
            <Link
              href="/service-areas"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-neutral-900 underline-offset-4 transition-colors hover:text-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
            >
              View Service Areas
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          {/* Right column: link lists separated by hairline rules */}
          <div className="lg:border-l lg:border-neutral-300 lg:pl-12">
            <div>
              <h3 className="text-xs uppercase tracking-[0.2em] text-neutral-500">
                Parent Services
              </h3>
              <ul className="mt-4 space-y-3">
                {services.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-base font-medium text-neutral-900 underline-offset-4 transition-colors hover:text-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-8 border-t border-neutral-300 pt-8">
              <h3 className="text-xs uppercase tracking-[0.2em] text-neutral-500">
                Local Areas
              </h3>
              <ul className="mt-4 space-y-3">
                {areas.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-base font-medium text-neutral-900 underline-offset-4 transition-colors hover:text-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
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
        <div className="mt-16 grid grid-cols-1 gap-8 border-t border-neutral-300 pt-12 md:grid-cols-3 md:gap-10">
          {steps.map((step) => (
            <div key={step.num}>
              <p className="font-display text-4xl tabular-nums text-amber-600">
                {step.num}
              </p>
              <h3 className="mt-3 font-display text-xl tracking-tight text-neutral-900">
                {step.title}
              </h3>
              <p className="mt-2 max-w-prose text-base text-neutral-700">
                {step.copy}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
