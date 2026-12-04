import Link from "next/link";
import { Sparkles, ShieldCheck, Layers } from "lucide-react";

const cards = [
  {
    icon: Layers,
    title: "Multi-Stage Paint Correction",
    body: "Multi-stage paint correction for deep, mirror gloss.",
  },
  {
    icon: Sparkles,
    title: "Ceramic Coating",
    body: "Ceramic coating with hydrophobic, high-slick protection.",
  },
  {
    icon: ShieldCheck,
    title: "PPF Clear Bra",
    body: "PPF clear bra against rock chips and road debris.",
  },
];

export default function WlrTemplatesServiceAreasFeatures() {
  return (
    <section className="bg-surface py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
              {"// What We Deliver"}
            </p>
            <h2 className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
              Protection-Grade Services, Valley-Wide
            </h2>
            <p className="mt-4 text-sm md:text-base text-muted-foreground">
              Every service below is available to clients across Scottsdale,
              Paradise Valley, and Phoenix.
            </p>
          </div>
          <Link
            href="/services"
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors rounded-md px-5 py-2.5 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            View All Services
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-px md:bg-border/40">
          {cards.map((card) => (
            <Link
              key={card.title}
              href="/services"
              className="group relative flex min-w-0 flex-col overflow-hidden rounded-xl border border-border bg-background p-8 transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary after:absolute after:inset-0 md:rounded-none md:border-0 md:border-t md:border-border md:bg-transparent md:rounded-t-none"
            >
              <span
                aria-hidden="true"
                className="mb-6 inline-block h-2 w-2 rounded-full bg-primary"
              />
              <card.icon
                aria-hidden="true"
                className="mb-5 h-6 w-6 text-primary"
              />
              <h3 className="mb-2 text-lg font-semibold text-foreground">
                {card.title}
              </h3>
              <p className="text-sm text-muted-foreground">{card.body}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
