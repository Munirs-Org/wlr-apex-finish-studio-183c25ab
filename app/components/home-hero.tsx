import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const keyPoints = [
  "Paint correction // PPF // Ceramic coating // Full detail",
  "Studio-built for daily drivers, luxury vehicles, and exotics",
  "Serving Scottsdale, Paradise Valley, and Phoenix",
];

export default function HomeHero() {
  return (
    <section
      id="hero-showroom"
      aria-labelledby="hero-showroom-heading"
      className="wlr-bg-studio-glow relative overflow-hidden bg-background"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 py-20 md:grid-cols-12 md:px-12 md:py-28">
        {/* Copy column */}
        <div className="col-span-12 md:col-span-5">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
            The Showroom // Scottsdale, AZ
          </p>
          <h1
            id="hero-showroom-heading"
            className="mt-4 text-balance text-4xl font-semibold tracking-tight text-foreground md:text-6xl"
          >
            Gloss, engineered under inspection light
          </h1>
          <p className="mt-5 max-w-md text-base text-muted-foreground md:text-lg">
            Precision detailing, paint correction, PPF, and ceramic coating for
            luxury and exotic vehicles across Scottsdale and the Valley.
          </p>
          <ul className="mt-6 space-y-2.5">
            {keyPoints.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2.5 text-sm text-muted-foreground"
              >
                <Check
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button
              type="button"
              data-open-quote="Book a Detail"
              data-quote-mode="book"
              className="bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Book a Detail
            </Button>
            <Link
              href="/services"
              className="inline-flex h-10 items-center justify-center rounded-md border border-border bg-background px-6 text-sm font-medium text-foreground transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Explore Services
            </Link>
          </div>
        </div>

        {/* Media column: vehicle under radial overhead inspection light */}
        <div className="relative col-span-12 md:col-span-7">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-border md:aspect-[16/11]">
            <img
              src="/assets/images/home__hero__background.webp"
              alt="Dark luxury sedan under a single overhead inspection light in the Apex Finish Studio showroom"
              loading="eager"
              decoding="sync"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(255,244,214,0.18),transparent_65%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-background/80 to-transparent"
            />
          </div>
          {/* '//'-prefixed spec strip anchored bottom-right of the media column */}
          <p className="mt-3 text-right font-mono text-xs tabular-nums text-muted-foreground">
            <span className="text-primary">//</span> PPF · CERAMIC · CORRECTION
            <span className="mx-2 text-primary">//</span> SCOTTSDALE, AZ
          </p>
        </div>
      </div>
    </section>
  );
}
