import Link from "next/link";
import { Check } from "lucide-react";

const keyPoints = [
  "Front-clip PPF coverage",
  "5-year ceramic coating",
  "Scottsdale studio installation",
];

export default function SummerPpfOfferHero() {
  return (
    <section
      id="summer-ppf-offer-hero"
      aria-label="Summer Protection, Locked In"
      className="relative isolate flex min-h-[78svh] w-full items-center justify-center overflow-hidden bg-[var(--background)] wlr-bg-studio-glow"
    >
      <img
        src="/assets/images/novel-summer-ppf-offer__hero-studio-bay.webp"
        alt="Dark sedan under studio lighting in the Apex Finish Studio bay"
        loading="eager"
        decoding="sync"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/20 to-black/35"
      />
      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center px-6 py-20 text-center md:px-12 md:py-28">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#e0a32e]">
          Summer PPF + Ceramic Bundle
        </p>
        <h1 className="mt-4 text-balance text-4xl font-semibold leading-[1.08] tracking-[-0.02em] text-white md:text-6xl">
          Summer Protection, Locked In
        </h1>
        <p className="mt-5 max-w-[65ch] text-base leading-relaxed text-white/80 md:text-lg">
          Front-end PPF and 5-year ceramic coating, installed in our Scottsdale
          studio bay for daily drivers, luxury vehicles, and exotics.
        </p>
        <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {keyPoints.map((point) => (
            <li
              key={point}
              className="inline-flex items-center gap-2 text-sm font-medium text-white/90"
            >
              <Check
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-[#e0a32e]"
              />
              {point}
            </li>
          ))}
        </ul>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            data-open-quote="Summer PPF + Ceramic Bundle"
            data-quote-mode="quote"
            className="inline-flex items-center justify-center rounded-[10px] bg-[var(--primary)] px-7 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e0a32e] focus-visible:ring-offset-2 focus-visible:ring-offset-black motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            Request a Summer Quote
          </button>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-[10px] border border-white/40 bg-black/20 px-7 py-3 text-sm font-semibold text-white transition-colors hover:border-[#e0a32e] hover:text-[#e0a32e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e0a32e] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            Contact the Studio
          </Link>
        </div>
      </div>
    </section>
  );
}
