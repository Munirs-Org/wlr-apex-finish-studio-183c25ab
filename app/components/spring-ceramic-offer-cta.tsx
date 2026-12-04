"use client";

import Link from "next/link";

export default function SpringCeramicOfferCta() {
  const openQuote = () => {
    window.dispatchEvent(
      new CustomEvent("wlr:open-quote", {
        detail: { service: "Spring Ceramic Coating Package", mode: "quote" },
      })
    );
  };

  return (
    <section
      id="reserve"
      className="wlr-bg-studio-glow bg-[var(--background)]"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--primary)]">
            // Limited Spring Bays · Scottsdale Studio
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.1] tracking-[-0.02em] text-[var(--foreground)] sm:text-4xl lg:text-5xl">
            Reserve Your Bay
          </h2>
          <p className="mx-auto mt-4 max-w-[65ch] text-base leading-[1.55] text-[var(--muted-foreground)] sm:text-lg">
            Spring packages are capped each season and released as bays open.
            Lock your spot now and we&apos;ll confirm your inspection and
            correction dates within one business day.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={openQuote}
              data-open-quote="Spring Ceramic Coating Package"
              className="rounded-[10px] bg-[var(--primary)] px-8 py-4 text-sm font-semibold text-[var(--primary-foreground)] transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] motion-reduce:transition-none"
            >
              Reserve My Spot
            </button>
            <Link
              href="/contact"
              className="rounded-[10px] border border-[var(--border)] bg-[var(--background)] px-8 py-4 text-sm font-medium text-[var(--foreground)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
            >
              Contact the Studio
            </Link>
          </div>
          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
            // Apex Finish Studio · 7420 E Camelback Rd, Suite 110, Scottsdale, AZ
          </p>
          <p className="mt-2 text-sm text-[var(--muted-foreground)]">
            Details on the full offer live on this{" "}
            <Link
              href="/spring-ceramic-offer"
              className="text-[var(--primary)] underline-offset-4 hover:underline"
            >
              spring ceramic coating offer
            </Link>{" "}
            page.
          </p>
        </div>
      </div>
    </section>
  );
}
