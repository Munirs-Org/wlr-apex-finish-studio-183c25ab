import Link from "next/link";
import {
  Sparkles,
  Armchair,
  Waves,
  Wind,
  ArrowRight,
} from "lucide-react";

type ScopeCard = {
  title: string;
  description: string;
  keyPoints: string[];
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
};

const cards: ScopeCard[] = [
  {
    title: "Full Cabin Disinfection",
    description:
      "Steam cleaning of every high-touch surface, from seat belts to door pulls, so the cabin is sanitized, not just wiped down.",
    keyPoints: [
      "Steam treatment of all touchpoints",
      "Enzyme-safe sanitizing agents",
      "Vent and duct deodorizing pass",
    ],
    icon: Sparkles,
  },
  {
    title: "Leather Care & Protection",
    description:
      "Leather is gently cleaned, conditioned, and protected so it stays supple and resists cracking in the Arizona sun.",
    keyPoints: [
      "pH-balanced leather cleaner",
      "Conditioner worked into grain",
      "UV-safe protectant finish",
    ],
    icon: Armchair,
  },
  {
    title: "Carpet & Upholstery Extraction",
    description:
      "Deep soil extraction lifts embedded grit and stains from carpets and fabric seats, followed by targeted odor treatment.",
    keyPoints: [
      "Hot-water extraction method",
      "Stain and spot pre-treatment",
      "Odor neutralizing treatment",
    ],
    icon: Waves,
  },
  {
    title: "Dash, Vents & Trim Detail",
    description:
      "Precision detail work on the dash, vents, and trim with UV-safe dressings that leave a clean, factory-matte finish.",
    keyPoints: [
      "Swab-level vent detailing",
      "UV-safe trim dressings",
      "Streak-free glass finishing",
    ],
    icon: Wind,
  },
];

export default function WlrTemplatesServicesFeatureGrid() {
  return (
    <section
      id="scope-deliverables"
      aria-labelledby="scope-deliverables-heading"
      className="w-full bg-background py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Scope &amp; Deliverables
          </p>
          <h2
            id="scope-deliverables-heading"
            className="mt-3 font-display text-3xl md:text-4xl tracking-tight text-foreground"
          >
            What This Service Covers
          </h2>
          <p className="mt-4 text-sm text-muted-foreground">
            Every Interior Detail is completed to a fixed studio checklist, so
            nothing on the cabin list is left to chance.
          </p>
          <div className="mt-6">
            <button
              type="button"
              data-open-quote="Interior Detail"
              data-quote-mode="quote"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Request an Estimate
              <ArrowRight className="h-4 w-4" aria-hidden />
            </button>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 md:mt-16 md:grid-cols-2 md:gap-6">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <article
                key={card.title}
                className="group relative min-w-0 overflow-hidden rounded-xl border border-border bg-surface p-6 transition-colors duration-200 hover:border-amber-400/40 md:p-8"
              >
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-alt">
                    <Icon className="h-5 w-5 text-primary" aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <h3 className="line-clamp-2 text-balance font-display text-lg tracking-tight text-foreground">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {card.description}
                    </p>
                  </div>
                </div>

                <ul className="mt-6 space-y-2.5">
                  {card.keyPoints.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-foreground/90"
                    >
                      <span
                        className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                        aria-hidden
                      />
                      <span className="min-w-0">{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  <button
                    type="button"
                    data-open-quote={card.title}
                    data-quote-mode="quote"
                    className="relative z-10 inline-flex flex-1 min-w-[110px] items-center justify-center whitespace-nowrap rounded-md border border-primary px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    Get Quote
                  </button>
                  <Link
                    href="/services"
                    className="relative z-10 inline-flex flex-1 min-w-[110px] items-center justify-center whitespace-nowrap rounded-md border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-surface-alt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    View Details
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
