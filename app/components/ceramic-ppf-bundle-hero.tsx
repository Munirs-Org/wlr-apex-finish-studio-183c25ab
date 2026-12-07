import Link from "next/link";
import { Check } from "lucide-react";

const keyPoints = [
  "Self-healing PPF with edge-wrapped coverage",
  "5-year verified ceramic warranty",
  "Multi-stage paint correction included",
];

export default function CeramicPpfBundleHero() {
  return (
    <section
      id="ceramic-ppf-bundle-hero"
      aria-label="Ceramic and PPF bundle offer"
      className="wlr-bg-studio-glow relative isolate overflow-hidden bg-[var(--background)]"
    >
      <div className="relative min-h-[78svh] overflow-hidden">
        <img
          src="/assets/images/novel-ceramic-ppf-bundle__hero-studio-coupe.webp"
          alt="Dark luxury coupe under a single studio spotlight on a black seamless floor"
          loading="eager"
          decoding="sync"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/25 to-transparent"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12 py-20 md:py-28 flex items-center">
          <div className="max-w-2xl text-left">
            <p className="text-xs md:text-sm font-medium uppercase tracking-[0.2em] text-[#e0a32e]">
              Bundle Offer for Scottsdale &amp; Paradise Valley
            </p>
            <h1 className="mt-4 text-4xl md:text-6xl font-semibold tracking-tight text-white max-w-3xl">
              Front-Clip PPF + 5-Year Ceramic, One Bundle
            </h1>
            <p className="mt-5 text-base md:text-lg text-white/70 max-w-xl">
              Combine professional front-clip Paint Protection Film with a full
              5-year ceramic coating in one streamlined package.
            </p>
            <ul className="mt-6 space-y-2.5">
              {keyPoints.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <Check
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#e0a32e]"
                  />
                  <span className="text-sm md:text-base text-white/80">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                data-open-quote="Ceramic & PPF Protection Bundle"
                data-quote-mode="quote"
                className="inline-flex items-center justify-center rounded-[10px] bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-transform hover:scale-[1.02] motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b0c0e]"
              >
                Request Bundle Quote
              </button>
              <Link
                href="/contact"
                className="text-sm font-medium text-white underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] rounded-sm"
              >
                Or contact the studio
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
