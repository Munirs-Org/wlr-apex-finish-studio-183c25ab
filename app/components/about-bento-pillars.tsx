import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Crosshair, ShieldCheck, Sparkles } from "lucide-react";

const pillars = [
  {
    index: "01",
    title: "Precision",
    icon: Crosshair,
    copy: "Microscopic attention to panel prep for a flawless base.",
  },
  {
    index: "02",
    title: "Protection",
    icon: ShieldCheck,
    copy: "PPF clear bra and ceramic technology to safeguard every surface.",
  },
  {
    index: "03",
    title: "Gloss",
    icon: Sparkles,
    copy: "Multi-stage correction that produces undeniable mirror-like depth.",
  },
];

export default function AboutBentoPillars() {
  return (
    <section
      id="three-pillars"
      aria-labelledby="three-pillars-heading"
      className="wlr-bg-dots bg-surface py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-amber-500">
          {"// STANDARDS"}
        </p>
        <h2
          id="three-pillars-heading"
          className="mt-4 text-balance text-3xl font-semibold tracking-tight text-neutral-50 md:text-4xl"
        >
          Three Pillars of the Apex Standard
        </h2>
        <p className="mt-4 max-w-2xl text-base text-neutral-400">
          Every service, from an interior detail to multi-stage paint
          correction, is held to the same three measures.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <Card
                key={pillar.index}
                className="group relative h-full min-w-0 overflow-hidden rounded-xl border border-border bg-background transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-500/40 focus-within:border-amber-500/40"
              >
                <CardContent className="flex h-full flex-col p-6 md:p-8">
                  <div className="mb-5 flex flex-wrap items-center gap-3">
                    <span className="font-mono text-sm tabular-nums text-amber-500">
                      {pillar.index}
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-md border border-border bg-surface-alt">
                      <Icon className="h-5 w-5 text-amber-500" aria-hidden="true" />
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold tracking-tight text-neutral-50">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-neutral-400">
                    {pillar.copy}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2 pt-2">
                    <Button
                      type="button"
                      data-open-quote={pillar.title}
                      data-quote-mode="quote"
                      className="relative z-10 whitespace-nowrap shrink-0 min-w-[110px] flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
                    >
                      Request an Estimate
                    </Button>
                  </div>
                </CardContent>
                <Link
                  href="/services"
                  aria-label={`Learn more about ${pillar.title} at Apex Finish Studio`}
                  className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                />
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
