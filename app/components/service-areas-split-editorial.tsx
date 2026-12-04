"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

const keyPoints = [
  "Same studio-grade process on location",
  "Flexible appointment windows",
  "Covering Scottsdale, Paradise Valley, and Phoenix",
];

export default function ServiceAreasSplitEditorial() {
  const openBookingModal = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("wlr:open-quote", { detail: { mode: "book" } })
      );
    }
  };

  return (
    <section
      id="mobile-excellence-split"
      aria-labelledby="mobile-excellence-heading"
      className="wlr-bg-editorial-rules bg-[var(--surface-alt)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12">
          <div className="md:col-span-7 min-w-0">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[var(--border)]">
              <img
                src="/assets/images/service-areas__features__card-image.webp"
                alt="Freshly detailed black luxury sedan in the Apex Finish Studio bay under overhead lighting"
                loading="eager"
                decoding="sync"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="md:col-span-5 min-w-0">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--primary)]">
              {"// Mobile Service"}
            </p>
            <h2
              id="mobile-excellence-heading"
              className="mt-4 text-3xl md:text-5xl font-semibold tracking-tight text-balance text-[var(--foreground)]"
            >
              Valley-Wide Mobile Detailing, Wherever You Are
            </h2>
            <p className="mt-5 text-base text-[var(--muted-foreground)] max-w-prose">
              Our mobile unit brings the full studio process to your home or
              office across Scottsdale, Paradise Valley, and Phoenix, using the
              same precision techniques and products as our in-shop bay.
            </p>

            <ul className="mt-7 space-y-3">
              {keyPoints.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--primary)]"
                  />
                  <span className="text-sm text-[var(--foreground)]">
                    {point}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={openBookingModal}
                className="inline-flex items-center gap-2 rounded-md bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-transform hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
              >
                Schedule Mobile Service
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </button>
              <Link
                href="/contact"
                className="text-sm font-medium text-[var(--foreground)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] rounded-sm"
              >
                Contact the studio
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
