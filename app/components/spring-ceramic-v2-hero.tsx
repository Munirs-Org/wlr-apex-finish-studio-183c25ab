import Link from "next/link";
import { Check } from "lucide-react";

const keyPoints = [
  "5-year pro-grade ceramic coating",
  "Multi-stage paint correction included",
  "Interior detail and leather conditioning",
  "Wheel and glass ceramic sealed",
];

export default function SpringCeramicV2Hero() {
  return (
    <section
      id="spring-ceramic-v2-hero"
      aria-labelledby="spring-ceramic-v2-hero-heading"
      className="wlr-bg-studio-glow relative isolate overflow-hidden bg-[var(--background)]"
    >
      <div className="relative flex min-h-[78svh] flex-col items-center justify-center py-20 md:py-28">
        <img
          src="/assets/images/novel-spring-ceramic-v2__hero-studio-car.webp"
          alt="Black sports car under a warm overhead studio light in Apex Finish Studio's Scottsdale bay"
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[var(--background)]/70"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[var(--background)] to-transparent"
        />

        <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center px-6 text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--primary)]">
            Spring Ceramic V2 // Limited Spring Release
          </p>
          <h1
            id="spring-ceramic-v2-hero-heading"
            className="mt-4 font-display text-4xl font-semibold uppercase leading-[1.08] tracking-[-0.02em] text-[var(--foreground)] md:text-6xl"
          >
            Scottsdale Spring Ceramic Offer
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--foreground)]/70 md:text-lg">
            5-year ceramic coating paired with multi-stage paint correction for
            a glass-like, showroom finish. Limited bays for the season.
          </p>

          <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {keyPoints.map((point) => (
              <li
                key={point}
                className="flex items-center gap-2 text-sm text-[var(--foreground)]/80"
              >
                <Check
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[var(--primary)]"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              data-open-quote="Spring Ceramic V2 Package"
              data-quote-mode="reserve"
              className="rounded-[10px] bg-[var(--primary)] px-7 py-3.5 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
            >
              Reserve Your Bay
            </button>
            <Link
              href="/services/ceramic-coating"
              className="rounded-[10px] border border-[var(--border)] bg-[var(--background)] px-7 py-3.5 text-sm font-medium text-[var(--foreground)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
            >
              Explore Ceramic Coating
            </Link>
          </div>
        </div>

        <div className="relative z-10 mt-14 w-full border-t border-[var(--border)]/60">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-3 px-6 py-5">
            {[
              "Gtechniq Certified",
              "XPEL Accredited",
              "Scottsdale, AZ",
              "Paradise Valley",
              "Phoenix",
            ].map((mark) => (
              <span
                key={mark}
                className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--foreground)]/40"
              >
                {mark}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
