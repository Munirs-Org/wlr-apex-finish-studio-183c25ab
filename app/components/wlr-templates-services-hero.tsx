import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const keyPoints = [
  "Serving Scottsdale, Paradise Valley, and Phoenix",
  "Daily drivers, luxury vehicles, and exotics",
  "One overhead-light studio, one car at a time",
];

export default function WlrTemplatesServicesHero() {
  return (
    <section className="wlr-bg-studio-glow relative overflow-hidden bg-background">
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-28">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-neutral-400 before:mr-2 before:content-['//'] before:text-amber-400/80">
              Service Master
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-balance text-foreground [text-wrap:balance] md:text-6xl">
              Interior Detail
            </h1>
            <p className="mt-5 max-w-prose text-base text-neutral-300 md:text-lg">
              Deep cleansing, conditioning, and protection for every cabin
              surface, finished to our Scottsdale studio standard.
            </p>
            <ul className="mt-7 space-y-3">
              {keyPoints.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-neutral-300">
                  <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[var(--primary)]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="mt-9">
              <Button
                type="button"
                size="lg"
                data-open-quote="Interior Detail"
                data-quote-mode="book"
                className="bg-primary text-primary-foreground hover:brightness-110 focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Book a Detail
              </Button>
            </div>
          </div>
          <div className="hidden lg:col-span-6 lg:block" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
