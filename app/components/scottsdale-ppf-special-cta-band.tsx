import Link from "next/link";

export default function ScottsdalePpfSpecialCtaBand({ heading }: { heading: string }) {
  return (
    <section
      id="scottsdale-ppf-special-cta"
      aria-labelledby="scottsdale-ppf-special-cta-heading"
      className="wlr-bg-grid bg-[var(--background)]"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--primary)]">
            Limited Summer Availability
          </p>
          <h2
            id="scottsdale-ppf-special-cta-heading"
            className="mt-4 font-display text-3xl font-semibold tracking-tight text-[#f5f1e8] md:text-4xl"
          >
            {heading}
          </h2>
          <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-[#c9c6bd]">
            Summer install slots fill fast for Scottsdale and Paradise Valley
            vehicles. Request your flat-price quote today and reserve your bay
            time before the heat peaks.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              data-open-quote="Scottsdale Summer PPF & Ceramic Bundle"
              data-quote-mode="quote"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-[10px] bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] motion-reduce:transition-none"
            >
              Request Quote Now
            </button>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-[10px] border border-border bg-background px-7 py-3.5 text-sm font-semibold text-foreground transition-colors duration-200 hover:border-[var(--primary)] hover:text-[var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] motion-reduce:transition-none"
            >
              Contact the Studio
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
