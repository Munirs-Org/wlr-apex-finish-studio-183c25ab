import Link from "next/link";

export default function CeramicPpfBundleCtaBand() {
  return (
    <section
      id="ceramic-ppf-bundle-cta-band"
      aria-label="Lock in your bundle quote"
      className="wlr-bg-studio-glow bg-[var(--primary)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12 py-20 md:py-28 text-center">
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-[var(--primary-foreground)]">
          Lock In Your Bundle Quote
        </h2>
        <p className="mx-auto mt-4 max-w-[65ch] text-sm md:text-base text-[var(--primary-foreground)]/80">
          Tell us about your vehicle and we will return a bundled front-clip
          PPF and 5-year ceramic estimate, usually within one business day.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            data-open-quote="Ceramic & PPF Protection Bundle"
            data-quote-mode="quote"
            className="inline-flex items-center justify-center rounded-[10px] bg-[#14161a] px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.02] motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14161a] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
          >
            Request Free Bundle Estimate
          </button>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-[10px] border border-[#14161a]/40 px-6 py-3 text-sm font-medium text-[#14161a] transition-colors hover:bg-[#14161a]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14161a]"
          >
            Contact the Studio
          </Link>
        </div>
      </div>
    </section>
  );
}
