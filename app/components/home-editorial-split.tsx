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
  { num: "02", label: "Execute", body: "Detailing, correction, and coating performed in the studio." },
  { num: "03", label: "Verify", body: "Photo-documented inspection and handoff on every vehicle." },
];

export default function HomeEditorialSplit() {
  return (
    <section
      id="why-trust"
      className="wlr-bg-editorial-rules bg-[#f5f0e6] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16 lg:divide-x lg:divide-neutral-300">
          {/* Left column: heading + paragraphs */}
          <div className="lg:pr-16">
            <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">
              Craft Standards &amp; Service Guide
            </p>
            <h2 className="mt-4 font-display text-3xl md:text-5xl tracking-tight text-[#14161a]">
              Why Clients Trust Apex Finish Studio
            </h2>
            <p className="mt-6 text-base text-[#4a4f5a] max-w-prose">
              Explore Luxury Car Detailing In Scottsdale with a studio that documents every stage of the work.
            </p>
            <p className="mt-4 text-base text-[#4a4f5a] max-w-prose">
              From daily drivers to exotics, every vehicle moves through the same disciplined process: a written scope, controlled studio conditions, and a verified handoff. No shortcuts, no surprises.
            </p>
            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-[#14161a] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900"
            >
              About the Studio
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          {/* Right column: 3 numbered quality highlights */}
          <div className="lg:pl-16">
            <ul className="space-y-8">
              {highlights.map((item) => (
                <li key={item.num} className="flex gap-5">
                  <span
                    aria-hidden="true"
                    className="font-display text-sm tabular-nums text-neutral-500 pt-1"
                  >
                    {item.num}
                  </span>
                  <div>
                    <h3 className="flex items-center gap-2 font-display text-lg text-[#14161a]">
                      <span
                        aria-hidden="true"
                        className="inline-block h-1.5 w-1.5 rounded-full bg-[#e0a32e]"
                      />
                      {item.title}
                    </h3>
                    <p className="mt-2 text-base text-[#4a4f5a] max-w-prose">
                      {item.body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 3-step process row separated by hairlines */}
        <div className="mt-16 md:mt-20 grid grid-cols-1 gap-8 border-t border-neutral-300 pt-10 md:grid-cols-3 md:divide-x md:divide-neutral-300 md:gap-0">
          {steps.map((step, i) => (
            <div key={step.num} className={i > 0 ? "md:pl-10" : "md:pr-10"}>
              <p className="font-display text-sm tabular-nums text-neutral-500">
                {step.num}
              </p>
              <h3 className="mt-2 font-display text-xl tracking-tight text-[#14161a]">
                {step.label}
              </h3>
              <p className="mt-2 text-sm text-[#4a4f5a] max-w-prose">
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
