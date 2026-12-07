import Link from "next/link";

export default function SummerPpfOfferCtaBand() {
  return (
    <section
      id="summer-ppf-offer-cta"
      aria-label="Reserve Your Summer Slot"
      className="w-full bg-[var(--primary)] wlr-bg-studio-glow py-20 md:py-28"
    >
      <div className="mx-auto max-w-3xl px-6 text-center md:px-12">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#14161a]/70">
          Limited Summer Bays
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#14161a] md:text-4xl">
          Reserve Your Summer Slot
        </h2>
        <p className="mx-auto mt-4 max-w-[65ch] text-sm leading-relaxed text-[#14161a]/80 md:text-base">
          Studio bay availability for the PPF + ceramic bundle is limited while
          summer install demand lasts. Lock your date with a quote request.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            data-open-quote="Summer PPF + Ceramic Bundle"
            data-quote-mode="quote"
            className="inline-flex items-center justify-center rounded-[10px] bg-[#14161a] px-7 py-3 text-sm font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14161a] focus-visible:ring-offset-2 focus-visible:ring-[#e0a32e] motion-reduce:transition-none"
          >
            Request Estimate
          </button>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-[10px] border border-[#14161a]/40 px-7 py-3 text-sm font-semibold text-[#14161a] transition-colors hover:border-[#14161a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14161a] focus-visible:ring-offset-2 focus-visible:ring-[#e0a32e]"
          >
            Contact the Studio
          </Link>
        </div>
      </div>
    </section>
  );
}
