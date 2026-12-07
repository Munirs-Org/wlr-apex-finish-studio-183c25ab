import Link from "next/link";
import { Sun, Zap, ShieldCheck, X, Check } from "lucide-react";

const threats = [
  {
    icon: Sun,
    threat: "Year-round UV and 110°F paint temps",
    solution: "Ceramic top layer blocks UV oxidation and heat fade",
  },
  {
    icon: Zap,
    threat: "Freeway rock chips on the 101 and Loop 202",
    solution: "Self-healing PPF absorbs and erases stone impacts",
  },
  {
    icon: ShieldCheck,
    threat: "Hard water spots and dust etching",
    solution: "Extreme beading keeps minerals off corrected paint",
  },
];

const rows: { label: string; values: [string, string, string] }[] = [
  {
    label: "Rock chip defense",
    values: ["None", "PPF only", "PPF + ceramic over film"],
  },
  {
    label: "UV / heat fade protection",
    values: ["None", "Ceramic only", "Full stack"],
  },
  {
    label: "Swirl resistance",
    values: ["None", "Partial", "Full"],
  },
  {
    label: "Warranty coverage",
    values: ["None", "Single service", "Both, 5-year ceramic"],
  },
];

export default function CeramicPpfBundleComparisonTable() {
  return (
    <section
      id="ceramic-ppf-bundle-comparison-table"
      aria-label="Built for Arizona heat and highway rock"
      className="wlr-bg-editorial-rules border-t border-black/10 bg-[#f2efe9]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12 py-20 md:py-28">
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-[#14161a]">
          Built for Arizona Heat &amp; Highway Rock
        </h2>
        <p className="mt-4 max-w-[65ch] text-sm md:text-base text-[#4a4f5a]">
          Scottsdale sun and freeway gravel punish unprotected paint. Here is
          how the bundle compares.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Threat / solution pairs */}
          <ul className="space-y-6">
            {threats.map((t) => (
              <li key={t.threat} className="flex items-start gap-4">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[#e0a32e]/15 text-[#14161a]">
                  <t.icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#14161a]">
                    {t.threat}
                  </p>
                  <p className="mt-1 text-sm text-[#4a4f5a]">{t.solution}</p>
                </div>
              </li>
            ))}
          </ul>

          {/* Comparison table */}
          <div className="overflow-hidden rounded-[14px] border border-black/10 bg-white">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">
                Protection comparison: unprotected paint, single service, and
                the Apex Finish Studio bundle
              </caption>
              <thead>
                <tr className="border-b border-black/10">
                  <th scope="col" className="px-4 py-3 font-semibold text-[#14161a]">
                    Protection
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold text-[#4a4f5a]">
                    Unprotected
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold text-[#4a4f5a]">
                    Single Service
                  </th>
                  <th
                    scope="col"
                    className="bg-[#e0a32e] px-4 py-3 font-semibold text-[#14161a]"
                  >
                    Bundle
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.label} className="border-b border-black/5 last:border-0">
                    <th
                      scope="row"
                      className="px-4 py-3 font-medium text-[#14161a]"
                    >
                      {row.label}
                    </th>
                    {row.values.map((value, i) => (
                      <td
                        key={i}
                        className={`px-4 py-3 ${
                          i === 2
                            ? "bg-[#e0a32e]/15 font-medium text-[#14161a]"
                            : "text-[#4a4f5a]"
                        }`}
                      >
                        {i === 0 ? (
                          <span className="inline-flex items-center gap-1.5">
                            <X aria-hidden="true" className="h-4 w-4 text-[#b04a3a]" />
                            {value}
                          </span>
                        ) : i === 2 ? (
                          <span className="inline-flex items-center gap-1.5">
                            <Check aria-hidden="true" className="h-4 w-4 text-[#14161a]" />
                            {value}
                          </span>
                        ) : (
                          value
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-12">
          <button
            type="button"
            data-open-quote="Ceramic & PPF Protection Bundle"
            data-quote-mode="quote"
            className="inline-flex items-center justify-center rounded-[10px] bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-transform hover:scale-[1.02] motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f2efe9]"
          >
            Get a Quote
          </button>
        </div>
      </div>
    </section>
  );
}
