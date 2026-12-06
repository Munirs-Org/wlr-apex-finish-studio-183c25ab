import Link from "next/link";

const highlights = [
  {
    num: "01",
    title: "Clear written scope",
    body: "Clear written scope and pricing before any work begins.",
  },
  {
    num: "02",
    title: "Controlled studio lighting",
    body: "Multi-stage paint correction performed under controlled studio lighting.",
  },
  {
    num: "03",
    title: "Documented handoff",
    body: "Photo-documented inspection and handoff on every vehicle.",
  },
];

const steps = [
  { num: "01", label: "Consult", body: "Walk the vehicle, agree on scope and pricing in writing." },
  { num: "02", label: "Execute", body: "Detailing, correction, and coating performed in studio." },
  { num: "03", label: "Verify", body: "Photo-documented inspection before the keys come back." },
];

export default function HomeEditorialSplit() {
  return (
    <section
      id="why-trust"
      aria-labelledby="why-trust-heading"
      className="wlr-bg-editorial-rules bg-[#f5f0e6] py-20 md:py-28"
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
              className="mt-4 font-display text-3xl tracking-tight text-neutral-950 md:text-5xl"
            >
              Why Clients Trust Apex Finish Studio
            </h2>
            <p className="mt-6 max-w-prose text-base text-neutral-700">
              Explore Luxury Car Detailing In Scottsdale with a studio that documents every stage of the work. From the first walkthrough to the final handoff, you see exactly what was done and how it was measured.
            </p>
            <p className="mt-4 max-w-prose text-base text-neutral-700">
              Our process is built for daily drivers, luxury vehicles, and exotics alike, with the same standards applied to every car that enters the studio.
            </p>
            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-neutral-950 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f5f0e6]"
            >
              About the Studio
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          {/* Right column: 3 numbered quality highlights */}
          <div className="space-y-8 lg:pl-16">
            {highlights.map((item) => (
              <div key={item.num} className="flex gap-5">
                <span
                  aria-hidden="true"
                  className="font-display text-sm tabular-nums text-neutral-500"
                >
                  {item.num}
                </span>
                <div>
                  <h3 className="font-display text-lg text-neutral-950">{item.title}</h3>
                  <p className="mt-1 max-w-prose text-sm text-neutral-700">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3-step process row separated by hairlines */}
        <div className="mt-16 grid grid-cols-1 border-t border-neutral-300 md:grid-cols-3 md:divide-x md:divide-neutral-300">
          {steps.map((step) => (
            <div key={step.num} className="px-0 py-8 md:px-8 md:first:pl-0 md:last:pr-0">
              <p className="font-display text-sm tabular-nums text-neutral-500">{step.num}</p>
              <h3 className="mt-2 font-display text-xl tracking-tight text-neutral-950">
                {step.label}
              </h3>
              <p className="mt-2 max-w-prose text-sm text-neutral-700">{step.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
