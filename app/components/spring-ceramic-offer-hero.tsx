"use client";

import Link from "next/link";

export default function SpringCeramicOfferHero() {
  const openQuote = () => {
    window.dispatchEvent(
      new CustomEvent("wlr:open-quote", {
        detail: { service: "Spring Ceramic Coating Package", mode: "quote" },
      })
    );
  };

  return (
    <section
      id="spring-offer"
      className="wlr-bg-studio-glow relative overflow-hidden bg-[var(--background)]"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--primary)]">
              // Limited Spring Release · Scottsdale, AZ
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.08] tracking-[-0.02em] text-[var(--foreground)] sm:text-5xl lg:text-6xl">
              The Spring Coating Package
            </h1>
            <p className="mt-5 max-w-[65ch] text-base leading-[1.55] text-[var(--muted-foreground)] sm:text-lg">
              Multi-stage paint correction paired with a 5-year ceramic coating,
              reserved for a limited number of bays this season. One appointment,
              one price, gloss that holds through another Arizona summer.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={openQuote}
                className="rounded-[10px] bg-[var(--primary)] px-7 py-3.5 text-sm font-semibold text-[var(--primary-foreground)] transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] motion-reduce:transition-none"
              >
                Reserve Your Bay
              </button>
              <Link
                href="#included"
                className="rounded-[10px] border border-[var(--border)] bg-[var(--background)] px-7 py-3.5 text-sm font-medium text-[var(--foreground)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
              >
                See What&apos;s Included
              </Link>
            </div>
            <dl className="mt-10 grid max-w-md grid-cols-3 gap-6 border-t border-[var(--border)] pt-6">
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                  Coating Life
                </dt>
                <dd className="mt-1 font-display text-2xl font-semibold tabular-nums text-[var(--primary)]">
                  5 YR
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                  Correction
                </dt>
                <dd className="mt-1 font-display text-2xl font-semibold tabular-nums text-[var(--primary)]">
                  3-Stage
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                  Bays Left
                </dt>
                <dd className="mt-1 font-display text-2xl font-semibold tabular-nums text-[var(--primary)]">
                  6
                </dd>
              </div>
            </dl>
          </div>
          <div className="relative">
            <div className="overflow-hidden rounded-[14px] border border-[var(--border)] bg-[var(--surface-alt)]">
              <img
                src="/assets/images/spring-ceramic-hero.jpg"
                alt="Gloss black sports car under a single overhead inspection light in the Apex Finish Studio bay"
                loading="eager"
                decoding="sync"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
              // Studio bay 02 · post-correction gloss check
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
