import Link from "next/link";
import { ShieldCheck, Armchair, Sparkles, Wind } from "lucide-react";
import { Button } from "@/components/ui/button";

const cards = [
  {
    icon: ShieldCheck,
    title: "Full Cabin Disinfection",
    body: "Every touchpoint in the cabin is sanitized and steam cleaned, from seat belts and door pulls to steering wheel and controls.",
    points: ["Steam cleaning of all touchpoints", "Hospital-grade disinfectant process"],
  },
  {
    icon: Armchair,
    title: "Leather Care & Protection",
    body: "Leather surfaces are gently cleaned, conditioned, and treated with a protectant that keeps the hide supple in Arizona heat.",
    points: ["pH-balanced leather cleaning", "Conditioning and UV-safe protectant"],
  },
  {
    icon: Sparkles,
    title: "Carpet & Upholstery Extraction",
    body: "Deep soil extraction lifts embedded grit from carpets and fabric seats, followed by targeted odor treatment.",
    points: ["Hot-water soil extraction", "Enzyme-based odor treatment"],
  },
  {
    icon: Wind,
    title: "Dash, Vents & Trim Detail",
    body: "Precision brushes and swabs clear vents, seams, and trim lines, finished with UV-safe dressings on every hard surface.",
    points: ["Vent and seam precision detail", "UV-safe dressing on dash and trim"],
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
            className="mt-3 font-display text-3xl md:text-4xl tracking-tight text-foreground"
          >
            What This Service Covers
          </h2>
          <p className="mt-4 text-sm text-muted-foreground">
            Every Interior Detail is completed to a fixed studio checklist, so
            nothing on the cabin list is left to chance.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 md:gap-6 md:grid-cols-2">
          {cards.map((card) => (
            <article
              key={card.title}
              className="group relative overflow-hidden rounded-xl border border-border bg-card p-6 md:p-8 transition-colors duration-200 hover:border-amber-400/40"
            >
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border bg-[var(--surface)] text-[var(--primary)]">
                  <card.icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h3 className="line-clamp-2 text-balance font-display text-lg tracking-tight text-foreground">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">{card.body}</p>
                  <ul className="mt-4 space-y-2">
                    {card.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                        <span
                          className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--primary)]"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Button
            type="button"
            data-open-quote="Interior Detail"
            data-quote-mode="quote"
            className="whitespace-nowrap shrink-0 bg-[var(--primary)] text-[var(--primary-foreground)] hover:bg-[var(--primary)]/90"
          >
            Request an Estimate
          </Button>
          <Link
            href="/services"
            className="inline-flex h-10 shrink-0 items-center whitespace-nowrap rounded-md border border-border bg-background px-4 text-sm font-medium text-foreground transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
          >
            Explore All Services
          </Link>
        </div>
      </div>
    </section>
  );
}
