import Link from "next/link";
import { Armchair, Droplets, Layers, Wind } from "lucide-react";

const cards = [
  {
    icon: Wind,
    title: "Full Cabin Sanitization",
    body: "Complete disinfection and steam cleaning of every touchpoint, from door pulls to seat belts.",
    points: ["Steam-cleaned high-touch surfaces", "Ventilation system treatment"],
  },
  {
    icon: Armchair,
    title: "Leather Care",
    body: "Leather is gently cleaned, conditioned, and protected so it stays supple and crack-free.",
    points: ["pH-balanced leather cleaning", "Conditioner and UV-safe protectant"],
  },
  {
    icon: Droplets,
    title: "Carpet & Upholstery Extraction",
    body: "Deep soil extraction lifts embedded grime from carpets and fabric, with odor treatment included.",
    points: ["Hot-water extraction process", "Enzyme-based odor treatment"],
  },
  {
    icon: Layers,
    title: "Dash, Vents & Trim Detail",
    body: "Precision detail work on the dash, vents, and trim using UV-safe dressings that never leave shine.",
    points: ["Swab-cleaned vents and seams", "UV-safe matte dressings"],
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

        <div className="mt-12 grid grid-cols-1 gap-4 md:mt-14 md:grid-cols-2 md:gap-6">
          {cards.map((card) => (
            <article
              key={card.title}
              className="group relative overflow-hidden rounded-xl border border-border bg-card p-6 transition-colors duration-200 hover:border-amber-400/40 md:p-8"
            >
              <span className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-[var(--surface)] text-[var(--primary)]">
                <card.icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <h3 className="font-display text-lg tracking-tight text-foreground">
                {card.title}
              </h3>
              <p className="mt-2 min-w-0 text-sm text-muted-foreground">{card.body}</p>
              <ul className="mt-5 space-y-2.5">
                {card.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                    <span
                      className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--primary)]"
                      aria-hidden="true"
                    />
                    <span className="min-w-0">{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <button
            type="button"
            data-open-quote="Interior Detail"
            data-quote-mode="quote"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-md bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity duration-200 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
          >
            Request an Estimate
          </button>
          <Link
            href="/services"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-md border border-border bg-background px-6 py-3 text-sm font-semibold text-foreground transition-colors duration-200 hover:border-[var(--primary)] hover:text-[var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
          >
            View All Services
          </Link>
        </div>
      </div>
    </section>
  );
}
