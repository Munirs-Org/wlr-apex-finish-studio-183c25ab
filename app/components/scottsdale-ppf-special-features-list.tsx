import Link from "next/link";
import { Shield, Sparkles, Layers, BadgeCheck, Sun } from "lucide-react";

const inclusions = [
  {
    icon: Shield,
    title: "Front-clip clear bra PPF",
    detail: "Full hood, front bumper, fenders, mirrors, and handle cups",
  },
  {
    icon: Sparkles,
    title: "5-year ceramic coating",
    detail: "Full paint, trim, and wheels for deep gloss and hydro protection",
  },
  {
    icon: Layers,
    title: "Multi-stage paint correction",
    detail: "Performed before installation for a flawless base",
  },
  {
    icon: BadgeCheck,
    title: "Final inspection and detailing",
    detail: "Every edge checked and cured before handover",
  },
  {
    icon: Sun,
    title: "Premium window tint add-on",
    detail: "Available for maximum heat rejection this summer",
  },
];

export default function ScottsdalePpfSpecialFeaturesList({ heading }: { heading: string }) {
  return (
    <section
      id="scottsdale-ppf-special-bundle"
      aria-labelledby="scottsdale-ppf-special-bundle-heading"
      className="wlr-bg-grid bg-[var(--background)]"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-28">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--primary)]">
              The Offer
            </p>
            <h2
              id="scottsdale-ppf-special-bundle-heading"
              className="mt-4 font-display text-3xl font-semibold tracking-tight text-[#f5f1e8] md:text-4xl"
            >
              {heading}
            </h2>
            <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-[#c9c6bd]">
              One flat summer price covers every layer of protection your paint
              needs before the heat arrives.
            </p>
            <Link
              href="/services"
              className="mt-7 inline-flex items-center justify-center whitespace-nowrap rounded-[10px] border border-border bg-background px-6 py-3 text-sm font-semibold text-foreground transition-colors duration-200 hover:border-[var(--primary)] hover:text-[var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] motion-reduce:transition-none"
            >
              Learn More
            </Link>
          </div>
          <div className="lg:col-span-7">
            <ul className="divide-y divide-dashed divide-[var(--border)]">
              {inclusions.map(({ icon: Icon, title, detail }) => (
                <li
                  key={title}
                  className="flex items-start gap-4 py-5 first:pt-0 last:pb-0"
                >
                  <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-[var(--primary)]/40 bg-[var(--primary)]/10">
                    <Icon className="h-4 w-4 text-[var(--primary)]" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-base font-semibold text-[#f5f1e8] md:text-lg">
                      {title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#c9c6bd]">
                      {detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
