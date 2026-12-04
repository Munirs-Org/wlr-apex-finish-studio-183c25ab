import { Button } from "@/components/ui/button";

const keyPoints = [
  "Serving Scottsdale, Paradise Valley, and Phoenix",
  "Studio and mobile appointments available",
  "PPF, ceramic coating, and paint correction",
];

export default function ServiceAreasHero() {
  return (
    <section
      className="wlr-bg-studio-glow relative overflow-hidden bg-background"
      aria-labelledby="service-areas-hero-heading"
    >
      <div className="relative min-h-[78svh] md:min-h-[85svh] flex items-center">
        {/* Background image layer */}
        <div className="absolute inset-0 w-full h-full">
          <img
            src="/assets/images/service-areas__hero__background.webp"
            alt="Glossy black sedan under a single overhead inspection light in a dark detailing studio"
            loading="eager"
            decoding="sync"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          {/* Directional scrim: solid on the copy side, fading toward the vehicle */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[var(--background)] via-[var(--background)]/80 to-transparent md:via-[var(--background)]/60"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[var(--background)] to-transparent"
          />
        </div>

        {/* Copy overlay */}
        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12 py-20 md:py-28 w-full">
          <div className="max-w-2xl text-left">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-foreground/70 border-b border-primary/60 pb-2 inline-block">
              // Service Areas
            </p>
            <h1
              id="service-areas-hero-heading"
              className="mt-6 text-5xl md:text-7xl font-semibold tracking-tight text-balance text-foreground"
            >
              Precision Detailing Across the Valley
            </h1>
            <p className="mt-6 text-base md:text-lg text-muted-foreground max-w-prose">
              From Scottsdale to Paradise Valley and Phoenix, Apex Finish Studio
              brings studio-grade care to your driveway.
            </p>

            <ul className="mt-8 space-y-3">
              {keyPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-sm md:text-base text-foreground/90"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10">
              <Button
                type="button"
                data-open-quote="Service Area Detail"
                data-quote-mode="book"
                className="bg-primary text-primary-foreground focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Book a Detail
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
