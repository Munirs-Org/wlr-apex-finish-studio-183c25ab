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
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Left column: heading + copy */}
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">
              Our Process
            </p>
            <h2 className="mt-3 font-display text-3xl md:text-4xl tracking-tight text-[#14161a]">
              Precision Process for Interior Detailing
            </h2>
            <p className="mt-6 text-base text-[#4a4f5a] max-w-prose">
              Apex Finish Studio is a precision automotive detailing studio in
              Scottsdale specializing in interior detail, paint correction, and
              ceramic coating for daily drivers, luxury vehicles, and exotics.
            </p>
            <p className="mt-4 text-base text-[#4a4f5a] max-w-prose">
              Every interior follows the same disciplined sequence, so results
              stay consistent whether the cabin is a daily commuter or a
              weekend exotic.
            </p>
            <Link
              href="/service-areas"
              className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-[#14161a] underline-offset-4 hover:text-amber-600 focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:outline-none"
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
                {services.map((s) => (
                  <li key={s.href}>
                    <Link
                      href={s.href}
                      className="text-base text-[#14161a] underline-offset-4 hover:text-amber-600 focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:outline-none"
                    >
                      {s.label}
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
                {areas.map((a) => (
                  <li key={a.href}>
                    <Link
                      href={a.href}
                      className="text-base text-[#14161a] underline-offset-4 hover:text-amber-600 focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:outline-none"
                    >
                      {a.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Three-step numbered process row */}
        <div className="mt-16 grid grid-cols-1 gap-8 border-t border-neutral-300 pt-12 md:grid-cols-3 md:gap-12">
          {steps.map((step) => (
            <div key={step.num}>
              <p className="font-display text-sm tabular-nums tracking-[0.2em] text-amber-600">
                {step.num}
              </p>
              <h3 className="mt-3 font-display text-xl tracking-tight text-[#14161a]">
                {step.title}
              </h3>
              <p className="mt-2 text-base text-[#4a4f5a] max-w-prose">
                {step.copy}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
