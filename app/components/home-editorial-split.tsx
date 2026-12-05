import Link from "next/link";

const highlights = [
  {
    num: "01",
    title: "Clear written scope and pricing before any work begins",
  },
  {
    num: "02",
    title: "Multi-stage paint correction performed under controlled studio lighting",
  },
  {
    num: "03",
    title: "Photo-documented inspection and handoff on every vehicle",
  },
];

const steps = [
  { num: "01", title: "Consult", body: "We inspect the vehicle, discuss goals, and confirm a written scope and price." },
  { num: "02", title: "Execute", body: "Detailing, correction, and protection work is performed in the studio to standard." },
  { num: "03", title: "Verify", body: "A final inspection under studio lighting with photo documentation at handoff." },
];

export default function HomeEditorialSplit() {
  return (
    <section
      id="why-trust"
      aria-labelledby="why-trust-heading"
      className="wlr-bg-editorial-rules bg-[#f2efe9] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16 lg:divide-x lg:divide-neutral-300">
          {/* Left column: heading + paragraphs */}
          <div className="lg:pr-16">
            <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">
              Craft Standards &amp; Service Guide
            </p>
            <h2
              id="why-trust-heading"
              className="mt-4 font-display text-3xl md:text-5xl tracking-tight text-neutral-950 text-balance"
            >
              Why Clients Trust Apex Finish Studio
            </h2>
            <p className="mt-6 text-base text-neutral-700 max-w-prose">
              Explore Luxury Car Detailing In Scottsdale with a studio that documents every stage of the work.
            </p>
            <p className="mt-4 text-base text-neutral-700 max-w-prose">
              From daily drivers to exotics, every vehicle receives the same disciplined process, the same controlled environment, and the same written standards from first inspection to final handoff.
            </p>
            <div className="mt-8">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-md bg-[#e0a32e] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f2efe9]"
              >
                About the Studio
              </Link>
            </div>
          </div>

          {/* Right column: 3 numbered quality highlights */}
          <div className="lg:pl-16">
            <ul className="space-y-8">
              {highlights.map((item) => (
                <li key={item.num} className="flex items-start gap-5">
                  <span className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-neutral-300 font-display text-xs tabular-nums text-neutral-950">
                    {item.num}
                  </span>
                  <div>
                    <span aria-hidden="true" className="mb-2 block h-1.5 w-1.5 rounded-full bg-[#e0a32e]" />
                    <p className="text-base font-medium text-neutral-950 text-balance">{item.title}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 3-step process row separated by hairlines */}
        <div className="mt-16 md:mt-20 grid grid-cols-1 gap-10 border-t border-neutral-300 pt-12 md:grid-cols-3 md:gap-0 md:divide-x md:divide-neutral-300">
          {steps.map((step, i) => (
            <div key={step.num} className={i === 0 ? "md:pr-10" : i === 1 ? "md:px-10" : "md:pl-10"}>
              <p className="font-display text-sm tabular-nums text-neutral-500">{step.num}</p>
              <h3 className="mt-2 font-display text-xl tracking-tight text-neutral-950">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-700 max-w-prose">{step.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
