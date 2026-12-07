import Link from "next/link";

const comparisons = [
  {
    img: "/assets/images/novel-summer-ppf-offer__az-rock-chip.webp",
    alt: "PPF film absorbing rock chip impact on a hood",
    label: "Rock Chips",
    protected: "Film absorbs the impact, paint stays factory",
    unprotected: "Chips cut straight to primer on the hood edge",
  },
  {
    img: "/assets/images/novel-summer-ppf-offer__az-uv-exposure.webp",
    alt: "Intense desert sun over a Scottsdale road",
    label: "UV Exposure",
    protected: "Coating blocks oxidation and UV fade year round",
    unprotected: "Clear coat dulls and fades within a few summers",
  },
  {
    img: "/assets/images/novel-summer-ppf-offer__az-heat-panel.webp",
    alt: "Water beading on a ceramic-coated panel",
    label: "110°+ Summers",
    protected: "Hydrophobic surface sheds dust and hard water",
    unprotected: "Baked-on grime bonds to hot, porous clear coat",
  },
];

export default function SummerPpfOfferComparisonSplit() {
  return (
    <section
      id="summer-ppf-offer-heat"
      aria-label="Built for Arizona Heat"
      className="w-full border-t border-[var(--border)] bg-[var(--background)] wlr-bg-editorial-rules py-20 md:py-28"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 px-6 md:px-12 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-6">
          {comparisons.map((item) => (
            <article
              key={item.label}
              className="overflow-hidden rounded-[14px] border border-[var(--border)] bg-[var(--card)]"
            >
              <div className="aspect-[16/9] w-full overflow-hidden">
                <img
                  src={item.img}
                  alt={item.alt}
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-6">
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#e0a32e]">
                  {item.label}
                </p>
                <div className="mt-3 space-y-2">
                  <p className="flex items-start gap-2 text-sm leading-relaxed text-white">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e0a32e]"
                    />
                    <span>
                      <strong className="font-semibold">Protected:</strong>{" "}
                      {item.protected}
                    </span>
                  </p>
                  <p className="flex items-start gap-2 text-sm leading-relaxed text-[var(--muted-foreground)]">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--muted-foreground)]"
                    />
                    <span>
                      <strong className="font-semibold text-[var(--foreground)]">
                        Unprotected:
                      </strong>{" "}
                      {item.unprotected}
                    </span>
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="lg:pt-6">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#e0a32e]">
            Desert Standards
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-4xl">
            Built for Arizona Heat
          </h2>
          <p className="mt-5 max-w-[65ch] text-base leading-relaxed text-[var(--muted-foreground)]">
            Scottsdale and Paradise Valley roads punish front ends. Freeway
            gravel, monsoon dust, and a sun that never quits all land on the
            same two feet of paint. This bundle is specified for exactly that
            climate.
          </p>
          <ul className="mt-7 space-y-4">
            {[
              "Self-healing film top coat shrinks light swirls with sun warmth",
              "Ceramic rated for 5 years of full desert UV exposure",
              "Eligible for daily drivers, luxury vehicles, and exotics",
              "Installed indoors in our temperature-controlled studio bay",
            ].map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 text-sm leading-relaxed text-white"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e0a32e]"
                />
                {point}
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-wrap gap-3">
            <button
              type="button"
              data-open-quote="Summer PPF + Ceramic Bundle"
              data-quote-mode="quote"
              className="inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-[10px] bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e0a32e] focus-visible:ring-offset-2 focus-visible:ring-offset-black motion-reduce:transition-none"
            >
              Check My Vehicle's Fit
            </button>
            <Link
              href="/services/ceramic-coating"
              className="inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-[10px] border border-[var(--border)] bg-[var(--background)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] transition-colors hover:border-[#e0a32e] hover:text-[#e0a32e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e0a32e]"
            >
              About Ceramic Coating
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
