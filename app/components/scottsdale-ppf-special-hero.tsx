import Link from "next/link";
import { Check } from "lucide-react";

const keyPoints = [
  "Front-clip PPF clear bra included",
  "5-year ceramic coating on full paint",
  "Flat summer pricing, no hidden line items",
];

export default function ScottsdalePpfSpecialHero({ heading }: { heading: string }) {
  return (
    <section
      id="scottsdale-ppf-special-hero"
      aria-labelledby="scottsdale-ppf-special-hero-heading"
      className="wlr-bg-studio-glow relative isolate flex min-h-[78svh] items-center justify-center overflow-hidden bg-[var(--background)]"
    >
      <img
        src="/assets/images/novel-scottsdale-ppf-special__hero-studio-coupe.webp"
        alt="Black coupe under studio key light in the Apex Finish Studio bay"
        loading="eager"
        decoding="sync"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/20 to-black/35"
      />
      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center px-6 py-20 text-center md:py-28">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--primary)]">
          Scottsdale, AZ · Summer Offer
        </p>
        <h1
          id="scottsdale-ppf-special-hero-heading"
          className="mt-4 text-balance font-display text-4xl font-semibold tracking-tight text-[#f5f1e8] md:text-6xl"
        >
          {heading}
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-[#c9c6bd] md:text-lg">
          Front-clip PPF, 5-year ceramic coating, and multi-stage paint
          correction bundled into one flat price at our Scottsdale studio.
        </p>
        <ul className="mt-7 flex flex-col items-center gap-2.5">
          {keyPoints.map((point) => (
            <li
              key={point}
              className="flex items-center gap-2.5 text-sm text-[#f2efe9] md:text-base"
            >
              <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--primary)]">
                <Check className="h-3 w-3 text-[var(--primary-foreground)]" strokeWidth={3} />
              </span>
              <span className="min-w-0">{point}</span>
            </li>
          ))}
        </ul>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            data-open-quote="Scottsdale Summer PPF & Ceramic Bundle"
            data-quote-mode="quote"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-[10px] bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] motion-reduce:transition-none"
          >
            Request Your Quote
          </button>
          <Link
            href="/services"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-[10px] border border-border bg-background px-7 py-3.5 text-sm font-semibold text-foreground transition-colors duration-200 hover:border-[var(--primary)] hover:text-[var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] motion-reduce:transition-none"
          >
            Explore Services
          </Link>
        </div>
      </div>
    </section>
  );
}
