import Link from "next/link";
import {
  Armchair,
  Sparkles,
  Waves,
  Wind,
  ArrowUpRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const scopeCards = [
  {
    title: "Full Cabin Disinfection",
    description:
      "Steam cleaning and sanitizing of every high-touch surface, from seat belts to door pulls.",
    keyPoints: [
      "Full cabin disinfection and steam cleaning of all touchpoints",
      "Safe, material-appropriate methods for leather, vinyl, and plastics",
    ],
    icon: Sparkles,
    href: "/services/interior-detail",
  },
  {
    title: "Leather Care",
    description:
      "Deep cleaning followed by conditioning and a protective layer that keeps hides supple.",
    keyPoints: [
      "Leather cleaning, conditioning, and protectant application",
      "Color-safe products that leave no greasy residue",
    ],
    icon: Armchair,
    href: "/services/interior-detail",
  },
  {
    title: "Carpet & Upholstery Extraction",
    description:
      "Hot-water extraction pulls embedded soil from fibers, with targeted odor treatment.",
    keyPoints: [
      "Carpets and upholstery deep soil extraction with odor treatment",
      "Stain treatment tailored to each fabric type",
    ],
    icon: Waves,
    href: "/services/interior-detail",
  },
  {
    title: "Dash, Vents & Trim Detail",
    description:
      "Precision work on the surfaces you see and touch daily, finished with UV-safe dressings.",
    keyPoints: [
      "Precision detail of dash, vents, and trim with UV-safe dressings",
      "Vent and crevice cleaning with soft detail brushes",
    ],
    icon: Wind,
    href: "/services/interior-detail",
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
          {scopeCards.map((card) => (
            <article
              key={card.title}
              className="group relative overflow-hidden rounded-xl border border-border bg-card p-6 transition-colors duration-200 hover:border-amber-400/40 md:p-8"
            >
              <Link
                href={card.href}
                className="after:absolute after:inset-0"
                aria-label={`Learn more about ${card.title}`}
              >
                <span className="sr-only">Learn more about {card.title}</span>
              </Link>

              <div className="flex min-w-0 items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border bg-[var(--surface)] text-[var(--primary)]">
                  <card.icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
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

              <ul className="mt-6 space-y-3">
                {card.keyPoints.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span
                      className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--primary)]"
                      aria-hidden="true"
                    />
                    <span className="text-sm text-muted-foreground">{point}</span>
                  </li>
                ))}
              </ul>

              <div className="relative z-10 mt-6 flex flex-wrap items-center gap-2">
                <Button
                  type="button"
                  data-open-quote={card.title}
                  data-quote-mode="quote"
                  className="min-w-[110px] flex-1 whitespace-nowrap bg-[var(--primary)] text-[var(--primary-foreground)] sm:flex-none"
                >
                  Get Quote
                </Button>
                <Link
                  href={card.href}
                  className="inline-flex min-w-[110px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-md border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-amber-400/40 sm:flex-none"
                >
                  View Details
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10">
          <Button
            type="button"
            data-open-quote="Interior Detail"
            data-quote-mode="quote"
            className="whitespace-nowrap bg-[var(--primary)] text-[var(--primary-foreground)]"
          >
            Request an Estimate
          </Button>
        </div>
      </div>
    </section>
  );
}
