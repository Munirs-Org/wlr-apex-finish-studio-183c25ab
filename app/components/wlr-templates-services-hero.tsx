import { Button } from "@/components/ui/button";

export default function WlrTemplatesServicesHero() {
  return (
    <section
      aria-labelledby="interior-detail-hero-heading"
      className="wlr-bg-studio-glow relative overflow-hidden bg-[var(--background)]"
    >
      {/* Full-bleed photographic layer: dark ground fallback with directional studio-light gradient */}
      <div
        aria-hidden="true"
        className="absolute inset-0 w-full h-full bg-[#0b0c0e]"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/20 to-black/35" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#0b0c0e]" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[78svh] max-w-7xl items-center justify-center px-6 py-20 md:px-12 md:py-28">
        <div className="flex max-w-2xl flex-col items-center gap-6 text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-white/60">
            Interior Detail
          </p>
          <h1
            id="interior-detail-hero-heading"
            className="font-display text-5xl md:text-7xl tracking-tight text-white"
          >
            Interior Detail
          </h1>
          <p className="max-w-xl text-base md:text-lg text-white/80">
            A meticulous restorative deep-clean and preservation of every cabin
            surface, from leather to trim.
          </p>
          <Button
            type="button"
            size="lg"
            data-open-quote="Interior Detail"
            data-quote-mode="book"
            className="mt-2 focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2"
          >
            Book a Detail
          </Button>
        </div>
      </div>
    </section>
  );
}
