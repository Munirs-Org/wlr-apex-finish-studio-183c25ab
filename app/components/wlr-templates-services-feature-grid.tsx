import {
  Armchair,
  Droplets,
  Sparkles,
  Wind,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";

type ScopeCard = {
  title: string;
  body: string;
  icon: LucideIcon;
  keyPoints: string[];
};

const cards: ScopeCard[] = [
  {
    title: "Full Cabin Disinfection",
    body: "Steam cleaning of every touchpoint, from door pulls to seat belts, so the cabin is sanitized rather than surface wiped.",
    icon: Sparkles,
    keyPoints: [
      "Steam treatment of all high-contact surfaces",
      "Headliner and pillar care with safe, low-moisture methods",
    ],
  },
  {
    title: "Leather Care",
    body: "Cleaning, conditioning, and protectant application that keeps hides supple and guards against Arizona sun exposure.",
    icon: Armchair,
    keyPoints: [
      "pH-balanced leather cleaning and conditioning",
      "UV-safe protectant on all leather surfaces",
    ],
  },
  {
    title: "Carpet & Upholstery Extraction",
    body: "Deep soil extraction lifts embedded grit and stains from carpets and fabric, followed by targeted odor treatment.",
    icon: Droplets,
    keyPoints: [
      "Hot-water extraction on carpets and cloth seats",
      "Enzyme-based odor treatment where needed",
    ],
  },
  {
    title: "Dash, Vents & Trim Detail",
    body: "Precision detailing of the dash, vents, and trim with UV-safe dressings for a clean, factory-fresh finish.",
    icon: Wind,
    keyPoints: [
      "Vent and crevice detailing with soft brushes",
      "UV-safe dressing on dash and trim",
    ],
  },
];

export default function WlrTemplatesServicesFeatureGrid() {
  return (
    <section
      id="scope-deliverables"
      aria-labelledby="scope-deliverables-heading"
      className="bg-[var(--background)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Scope &amp; Deliverables
          </p>
          <h2
            id="scope-deliverables-heading"
            className="mt-3 font-display text-3xl tracking-tight text-foreground md:text-4xl"
          >
            What This Service Covers
          </h2>
          <p className="mt-4 text-sm text-muted-foreground">
            Every Interior Detail is completed to a fixed studio checklist, so
            nothing on the cabin list is left to chance.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 md:mt-14 md:grid-cols-2 md:gap-6">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <article
                key={card.title}
                className="group relative overflow-hidden rounded-xl border border-border bg-card p-6 transition-colors duration-200 hover:border-amber-400/40 md:p-8"
              >
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border bg-[var(--surface)] text-[var(--primary)]">
                    <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <h3 className="line-clamp-2 text-balance font-display text-lg tracking-tight text-foreground">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {card.body}
                    </p>
                  </div>
                </div>
                <ul className="mt-6 space-y-3 border-t border-border pt-6">
                  {card.keyPoints.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm text-muted-foreground"
                    >
                      <span
                        className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--primary)]"
                        aria-hidden
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Button
            type="button"
            data-open-quote="Interior Detail"
            data-quote-mode="quote"
            className="whitespace-nowrap bg-[var(--primary)] text-[var(--primary-foreground)] hover:bg-[var(--primary)]/90"
          >
            Request an Estimate
          </Button>
        </div>
      </div>
    </section>
  );
}
