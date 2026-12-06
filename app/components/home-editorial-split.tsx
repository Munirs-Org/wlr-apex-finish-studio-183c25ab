import Link from "next/link";

const highlights = [
  {
    num: "01",
    title: "Clear Written Scope",
    body: "Clear written scope and pricing before any work begins.",
  },
  {
    num: "02",
    title: "Controlled Studio Lighting",
    body: "Multi-stage paint correction performed under controlled studio lighting.",
  },
  {
    num: "03",
    title: "Documented Handoff",
    body: "Photo-documented inspection and handoff on every vehicle.",
  },
];

const steps = [
  { num: "01", label: "Consult", body: "Walk the vehicle together and agree on scope, timing, and pricing in writing." },
  { num: "02", label: "Execute", body: "Detailing, correction, and protection work performed in the studio to standard." },
  { num: "03", label: "Verify", body: "A photo-documented inspection and handoff so you see exactly what was done." },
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
          {/* Left column: heading + two short paragraphs */}
          <div className="lg:pr-16">
            <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">
              Craft Standards &amp; Service Guide
            </p>
            <h2
              id="why-trust-heading"
              className="mt-4 font-display text-3xl md:text-5xl tracking-tight text-[#14161a]"
            >
              Why Clients Trust Apex Finish Studio
            </h2>
            <p className="mt-6 text-base text-[#4a4f5a] max-w-prose">
              Explore Luxury Car Detailing In Scottsdale with a studio that documents every stage of the work. From the first walkthrough to the final handoff, you know what is being done and why.
            </p>
            <p className="mt-4 text-base text-[#4a4f5a] max-w-prose">
              Our process is built on precision, not shortcuts. Every vehicle is treated under controlled lighting with a written scope, so results are consistent and verifiable.
            </p>
            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-[#14161a] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 rounded-sm"
            >
              About the Studio
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          {/* Right column: 3 numbered quality highlights */}
          <div className="flex flex-col gap-8 lg:pl-16">
            {highlights.map((item) => (
              <div key={item.num} className="flex gap-5">
                <span
                  aria-hidden="true"
                  className="font-display text-sm tabular-nums text-[#e0a32e] pt-1"
                >
                  {item.num}
                </span>
                <div>
                  <h3 className="font-display text-lg tracking-tight text-[#14161a]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-base text-[#4a4f5a] max-w-prose">
                    {item.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3-step process row separated by hairlines */}
        <div className="mt-16 md:mt-20 grid grid-cols-1 md:grid-cols-3 border-t border-neutral-300">
          {steps.map((step, i) => (
            <div
              key={step.num}
              className={`py-8 md:py-10 ${i > 0 ? "md:border-l md:border-neutral-300 md:pl-10" : ""} ${i < steps.length - 1 ? "border-b md:border-b-0 border-neutral-300" : ""}`}
            >
              <div className="flex items-baseline gap-3">
                <span
                  aria-hidden="true"
                  className="font-display text-sm tabular-nums text-[#e0a32e]"
                >
                  {step.num}
                </span>
                <h3 className="font-display text-xl tracking-tight text-[#14161a]">
                  {step.label}
                </h3>
              </div>
              <p className="mt-3 text-sm text-[#4a4f5a] max-w-prose">
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
