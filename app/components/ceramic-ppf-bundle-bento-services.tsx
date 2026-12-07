import Link from "next/link";
import { Check } from "lucide-react";

const ppfSpecs = [
  "Self-healing top coat",
  "Edge-wrapped panel coverage",
  "Optically clear finish",
  "Lifetime yellowing warranty",
];

const ceramicSpecs = [
  "Multi-stage paint correction",
  "Deep gloss and extreme water beading",
  "Chemical and UV resistance",
  "5-year verified warranty",
];

export default function CeramicPpfBundleBentoServices() {
  return (
    <section
      id="ceramic-ppf-bundle-bento-services"
      aria-label="What the bundle includes"
      className="wlr-bg-studio-glow bg-[var(--background)] border-t border-[var(--border)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12 py-20 md:py-28">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#e0a32e]">
          Two Services, One Price
        </p>
        <h2 className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-white">
          What the Bundle Includes
        </h2>
        <p className="mt-4 max-w-[65ch] text-sm md:text-base text-white/70">
          Every bundle ships with the full prep, correction, and warranty stack
          for both services.
        </p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Front-Clip PPF card */}
          <article className="group relative overflow-hidden rounded-[14px] border border-[var(--border)] bg-card">
            <div className="relative aspect-[3/2] overflow-hidden">
              <img
                src="/assets/images/novel-ceramic-ppf-bundle__ppf-edge-macro.webp"
                alt="Macro detail of paint protection film edge wrapping a body panel"
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"
              />
            </div>
            <div className="p-6 md:p-8">
              <span className="mb-1.5 inline-flex max-w-full truncate rounded-full border border-[var(--border)] bg-[var(--muted)] px-3 py-1 text-xs font-medium uppercase tracking-[0.08em] text-[#9ea0a4]">
                Deliverable 01
              </span>
              <h3 className="line-clamp-2 text-balance text-xl md:text-2xl font-semibold text-white">
                Front-Clip Clear Bra PPF
              </h3>
              <ul className="mt-4 space-y-2">
                {ppfSpecs.map((spec) => (
                  <li key={spec} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e0a32e]"
                    />
                    <span className="text-sm text-white/70">{spec}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2">
                <button
                  type="button"
                  data-open-quote="Front-Clip PPF"
                  data-quote-mode="quote"
                  className="relative z-10 flex-1 min-w-[110px] whitespace-nowrap rounded-[10px] bg-[var(--primary)] px-5 py-2.5 text-sm font-semibold text-[var(--primary-foreground)] transition-transform hover:scale-[1.02] motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b0c0e]"
                >
                  Get Quote
                </button>
                <Link
                  href="/services/ppf-clear-bra"
                  className="relative z-10 flex-1 min-w-[110px] whitespace-nowrap rounded-[10px] border border-[var(--border)] bg-[var(--background)] px-5 py-2.5 text-center text-sm font-medium text-[var(--foreground)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                >
                  View Details
                </Link>
              </div>
            </div>
          </article>

          {/* 5-Year Ceramic card */}
          <article className="group relative overflow-hidden rounded-[14px] border border-[var(--border)] bg-card">
            <div className="relative aspect-[3/2] overflow-hidden">
              <img
                src="/assets/images/novel-ceramic-ppf-bundle__ceramic-coating-car.webp"
                alt="Dark coupe with deep ceramic coating gloss under studio lighting"
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"
              />
            </div>
            <div className="p-6 md:p-8">
              <span className="mb-1.5 inline-flex max-w-full truncate rounded-full border border-[var(--border)] bg-[var(--muted)] px-3 py-1 text-xs font-medium uppercase tracking-[0.08em] text-[#9ea0a4]">
                Deliverable 02
              </span>
              <h3 className="line-clamp-2 text-balance text-xl md:text-2xl font-semibold text-white">
                5-Year Ceramic Coating
              </h3>
              <ul className="mt-4 space-y-2">
                {ceramicSpecs.map((spec) => (
                  <li key={spec} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e0a32e]"
                    />
                    <span className="text-sm text-white/70">{spec}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2">
                <button
                  type="button"
                  data-open-quote="5-Year Ceramic Coating"
                  data-quote-mode="quote"
                  className="relative z-10 flex-1 min-w-[110px] whitespace-nowrap rounded-[10px] bg-[var(--primary)] px-5 py-2.5 text-sm font-semibold text-[var(--primary-foreground)] transition-transform hover:scale-[1.02] motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b0c0e]"
                >
                  Get Quote
                </button>
                <Link
                  href="/services/ceramic-coating"
                  className="relative z-10 flex-1 min-w-[110px] whitespace-nowrap rounded-[10px] border border-[var(--border)] bg-[var(--background)] px-5 py-2.5 text-center text-sm font-medium text-[var(--foreground)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                >
                  View Details
                </Link>
              </div>
            </div>
          </article>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            href="/services"
            className="inline-flex items-center rounded-[10px] border border-[var(--border)] bg-[var(--background)] px-6 py-3 text-sm font-medium text-[var(--foreground)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
          >
            See Full Services
          </Link>
          <p className="flex items-center gap-2 text-sm text-white/70">
            <Check aria-hidden="true" className="h-4 w-4 text-[#e0a32e]" />
            Bundled pricing beats booking each service separately.
          </p>
        </div>
      </div>
    </section>
  );
}
