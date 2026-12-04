import { Button } from "@/components/ui/button";

const steps = [
  {
    num: "1.",
    title: "Inspect and plan",
    body: "Flashlight pass on cabin imperfections, then a documented plan for every surface.",
  },
  {
    num: "2.",
    title: "Deep clean",
    body: "Stain removal and vacuuming across carpet, upholstery, and every seam.",
  },
  {
    num: "3.",
    title: "Conditioning",
    body: "Leather and plastics nourished to restore suppleness and a factory-clean feel.",
  },
  {
    num: "4.",
    title: "Final polish and protect",
    body: "Detailed finish, protection applied, and a walkthrough of the completed cabin.",
  },
];

export default function WlrTemplatesServicesProcessSteps() {
  return (
    <section
      id="process-band"
      aria-labelledby="process-band-heading"
      className="wlr-bg-editorial-rules bg-surface-alt py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-neutral-400 before:mr-2 before:content-['//'] before:text-amber-400/80">
          Process
        </p>
        <h2
          id="process-band-heading"
          className="mt-3 text-3xl font-semibold tracking-tight text-foreground md:text-4xl"
        >
          Step by Step
        </h2>
        <p className="mt-3 max-w-xl text-sm text-neutral-400">
          A fixed four-stage interior protocol, documented and repeated on every
          vehicle.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-4 md:mt-16 md:grid-cols-4 md:gap-6 md:divide-x md:divide-neutral-800">
          {steps.map((step) => (
            <div key={step.num} className="md:px-6 md:first:pl-0">
              <p
                aria-hidden="true"
                className="font-display text-5xl font-semibold tabular-nums text-primary md:text-6xl"
              >
                {step.num}
              </p>
              <h3 className="mt-4 text-base font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-neutral-400">{step.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap gap-3">
          <Button
            type="button"
            data-open-quote="Interior Detail"
            data-quote-mode="book"
            className="whitespace-nowrap shrink-0"
          >
            Book a Detail
          </Button>
        </div>
      </div>
    </section>
  );
}
