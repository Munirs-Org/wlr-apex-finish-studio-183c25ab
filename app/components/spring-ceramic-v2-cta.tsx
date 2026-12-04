"use client";

import { useState } from "react";
import Link from "next/link";

export default function SpringCeramicV2Cta() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section
      id="spring-ceramic-v2-cta"
      aria-labelledby="spring-ceramic-v2-cta-heading"
      className="wlr-bg-studio-glow border-t border-[var(--border)] bg-[var(--surface-alt)]"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-28">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <div className="min-w-0">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--primary)]">
              Limited Bay Slots
            </p>
            <h2
              id="spring-ceramic-v2-cta-heading"
              className="mt-3 font-display text-3xl font-semibold tracking-[-0.02em] text-[var(--foreground)] md:text-4xl"
            >
              Reserve Your Bay
            </h2>
            <p className="mt-5 max-w-[65ch] text-base leading-relaxed text-[var(--muted-foreground)]">
              Spring slots fill week by week. Send your vehicle details and
              preferred week, and we confirm your bay within one business day.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                data-open-quote="Spring Ceramic V2 Package"
                data-quote-mode="reserve"
                className="whitespace-nowrap rounded-[10px] bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-alt)]"
              >
                Open Quick Reserve
              </button>
              <Link
                href="/contact"
                className="whitespace-nowrap rounded-[10px] border border-[var(--border)] bg-[var(--background)] px-6 py-3 text-sm font-medium text-[var(--foreground)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
              >
                Visit the Studio
              </Link>
            </div>
          </div>

          <form
            className="min-w-0 overflow-hidden rounded-[14px] border border-[var(--border)] bg-[var(--background)] p-6 md:p-8"
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
              window.dispatchEvent(
                new CustomEvent("wlr:open-quote", {
                  detail: {
                    service: "Spring Ceramic V2 Package",
                    mode: "reserve",
                  },
                })
              );
            }}
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-1">
                <label
                  htmlFor="reserve-name"
                  className="block text-xs font-medium uppercase tracking-[0.08em] text-[var(--muted-foreground)]"
                >
                  Name
                </label>
                <input
                  id="reserve-name"
                  name="name"
                  type="text"
                  required
                  className="mt-2 w-full rounded-[6px] border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2.5 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                  placeholder="Your name"
                />
              </div>
              <div className="sm:col-span-1">
                <label
                  htmlFor="reserve-phone"
                  className="block text-xs font-medium uppercase tracking-[0.08em] text-[var(--muted-foreground)]"
                >
                  Phone
                </label>
                <input
                  id="reserve-phone"
                  name="phone"
                  type="tel"
                  required
                  className="mt-2 w-full rounded-[6px] border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2.5 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                  placeholder="(480) 000-0000"
                />
              </div>
              <div className="sm:col-span-2">
                <label
                  htmlFor="reserve-vehicle"
                  className="block text-xs font-medium uppercase tracking-[0.08em] text-[var(--muted-foreground)]"
                >
                  Make and Model
                </label>
                <input
                  id="reserve-vehicle"
                  name="vehicle"
                  type="text"
                  required
                  className="mt-2 w-full rounded-[6px] border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2.5 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                  placeholder="e.g. Porsche 911 Carrera"
                />
              </div>
              <div className="sm:col-span-2">
                <label
                  htmlFor="reserve-week"
                  className="block text-xs font-medium uppercase tracking-[0.08em] text-[var(--muted-foreground)]"
                >
                  Preferred Week
                </label>
                <input
                  id="reserve-week"
                  name="preferredWeek"
                  type="text"
                  className="mt-2 w-full rounded-[6px] border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2.5 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                  placeholder="e.g. Week of April 14"
                />
              </div>
            </div>
            <button
              type="submit"
              className="mt-6 w-full whitespace-nowrap rounded-[10px] bg-[var(--primary)] px-6 py-3.5 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
            >
              Submit Bay Request
            </button>
            <p aria-live="polite" className="mt-3 text-xs text-[var(--muted-foreground)]">
              {submitted
                ? "Request received. We will confirm your bay within one business day."
                : "No deposit required to request a slot."}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
