import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

const inspectionPoints = [
  "Paint thickness mapped panel by panel with a digital gauge",
  "Swirl and scratch severity graded under 3-point inspection light",
  "Water spot and mineral etching cataloged on horizontal surfaces",
  "Trim, rubber, and badge condition verified before chemical contact",
  "Wheel barrels and calipers inspected for baked-on brake dust",
  "Glass scanned for wiper arc wear and bonded contamination",
  "Interior leather and vinyl assessed for correct conditioner selection",
  "Undercarriage rinse check for road film and salt residue",
  "Panel edges and door jambs decontaminated before taping",
  "Cure-space humidity and bay temperature logged for coating spec",
];

export default function SpringCeramicV2Entries() {
  return (
    <section
      id="spring-ceramic-v2-entries"
      aria-labelledby="spring-ceramic-v2-entries-heading"
      className="wlr-bg-editorial-rules border-t border-[var(--border)] bg-[var(--surface-alt)]"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-28">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <div className="min-w-0">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--muted-foreground)]">
              Process Rigor
            </p>
            <h2
              id="spring-ceramic-v2-entries-heading"
              className="mt-3 font-display text-3xl font-semibold tracking-[-0.02em] text-[var(--foreground)] md:text-4xl"
            >
              Pre-Coat Inspection Checklist
            </h2>
            <p className="mt-5 max-w-[65ch] text-base leading-relaxed text-[var(--muted-foreground)]">
              Every vehicle passes a documented inspection before a single drop
              of coating is opened. If a panel is not ready, we correct it
              first. No exceptions, no shortcuts.
            </p>
            <div className="mt-8 overflow-hidden rounded-[14px] border border-[var(--border)]">
              <img
                src="/assets/images/novel-spring-ceramic-v2__paint-gauge-macro.webp"
                alt="Paint thickness gauge measuring corrected paint on a dark vehicle panel"
                loading="eager"
                decoding="sync"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
            <Link
              href="/services"
              className="mt-6 inline-flex whitespace-nowrap rounded-[10px] border border-[var(--primary)] px-6 py-3 text-sm font-medium text-[var(--primary)] transition-colors hover:bg-[var(--primary)] hover:text-[var(--primary-foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
            >
              See Full Process
            </Link>
          </div>

          <ul className="min-w-0 grid grid-cols-1 gap-x-10 gap-y-4 sm:grid-cols-2">
            {inspectionPoints.map((point, i) => (
              <li
                key={point}
                className="flex min-w-0 items-start gap-3 border-b border-[var(--border)] pb-4"
              >
                <CheckCircle2
                  aria-hidden="true"
                  className="mt-0.5 h-5 w-5 shrink-0 text-[var(--primary)]"
                />
                <div className="min-w-0">
                  <span className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                    // {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-[var(--foreground)]/85">
                    {point}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
