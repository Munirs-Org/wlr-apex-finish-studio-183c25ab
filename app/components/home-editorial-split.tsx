"use client";

import { Button } from "@/components/ui/button";

const specs = [
  "// Multi-stage polish",
  "// High-gloss seal",
  "// Deep scratch removal",
];

export default function HomeEditorialSplit() {
  return (
    <section
      id="studio-craft-editorial"
      aria-labelledby="studio-craft-heading"
      className="bg-background py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-12">
          <div className="relative min-w-0 overflow-hidden rounded-xl border border-border">
            <img
              src="/assets/images/home__features-2__card-image.webp"
              alt="Polisher refining clearcoat to a mirror finish"
              loading="eager"
              decoding="sync"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>

          <div className="min-w-0">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
              Studio Craft
            </p>
            <h2
              id="studio-craft-heading"
              className="mt-4 text-3xl font-semibold tracking-tight text-foreground md:text-4xl"
            >
              Obsessed with the finish line
            </h2>
            <div aria-hidden="true" className="mt-6 h-px w-16 bg-primary" />
            <p className="mt-6 max-w-md text-base text-muted-foreground">
              Detailing here is the relentless pursuit of perfection: precise
              technique, advanced products, and an undeniable mirror-like
              finish.
            </p>
            <ul className="mt-8 space-y-3">
              {specs.map((spec) => (
                <li
                  key={spec}
                  className="font-mono text-sm tabular-nums text-foreground"
                >
                  <span className="text-primary">{spec.slice(0, 2)}</span>
                  {spec.slice(2)}
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <Button
                type="button"
                data-open-quote="Studio Craft Detailing"
                data-quote-mode="quote"
                className="whitespace-nowrap"
              >
                Request an Estimate
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
