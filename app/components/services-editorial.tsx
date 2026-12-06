"use client";

import { Button } from "@/components/ui/button";

const steps = [
  {
    index: "01",
    title: "Consult",
    body: "Walkthrough of paint, interior, and protection goals with a written scope.",
  },
  {
    index: "02",
    title: "Execute",
    body: "Multi-stage correction, coating, or PPF work in a controlled studio bay.",
  },
  {
    index: "03",
    title: "Verify",
    body: "Inspection under studio lighting with care guidance before handoff.",
  },
];

export default function ServicesEditorial() {
  return (
    <section
      id="process-steps"
      aria-labelledby="process-steps-heading"
      className="wlr-bg-editorial-rules bg-[#f5f0e6] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">
            How We Work
          </p>
          <h2
            id="process-steps-heading"
            className="mt-3 font-display text-3xl md:text-4xl tracking-tight text-[#14161a]"
          >
            Consult, Execute, Verify
          </h2>
          <p className="mt-4 text-sm text-[#4a4f5a]">
            Every service follows the same three-step studio process, from first
            walkthrough to final inspection under studio light.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:mt-16 md:grid-cols-3 md:gap-8 md:divide-x md:divide-neutral-300">
          {steps.map((step) => (
            <div key={step.index} className="md:px-8 first:md:pl-0">
              <span
                aria-hidden="true"
                className="block font-display text-4xl tabular-nums tracking-tight text-[#e0a32e]"
              >
                {step.index}
              </span>
              <h3 className="mt-4 font-display text-xl tracking-tight text-[#14161a]">
                {step.title}
              </h3>
              <p className="mt-3 text-sm text-[#4a4f5a]">{step.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <Button
            type="button"
            data-open-quote="Start a Project"
            data-quote-mode="inquiry"
            onClick={() =>
              window.dispatchEvent(
                new CustomEvent("wlr:open-quote", {
                  detail: { service: "Start a Project", mode: "inquiry" },
                })
              )
            }
            className="bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90"
          >
            Start a Project
          </Button>
        </div>
      </div>
    </section>
  );
}