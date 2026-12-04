import Link from "next/link";
import {
  Armchair,
  Droplets,
  Sparkles,
  ShieldCheck,
  Wind,
  Layers,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const deliverables = [
  {
    category: "Fabric Care",
    title: "Upholstery and carpet deep clean",
    spec: "Hot extraction lifts embedded soil from cloth seats and carpet.",
    icon: Armchair,
  },
  {
    category: "Leather",
    title: "Leather cleansing and conditioning",
    spec: "pH-balanced cleanse, then conditioner restores suppleness.",
    icon: Droplets,
  },
  {
    category: "Surfaces",
    title: "Precision dashboard detailing",
    spec: "Vents, seams, and stitching detailed brush by brush.",
    icon: Sparkles,
  },
  {
    category: "Air Quality",
    title: "Cabin sanitization and odor removal",
    spec: "Enzyme treatment neutralizes odor at the source.",
    icon: Wind,
  },
  {
    category: "Glass",
    title: "Premium glass and window clarity",
    spec: "Streak-free interior glass, including the windshield line.",
    icon: ShieldCheck,
  },
  {
    category: "Finishing",
    title: "Plastic and trim restoration",
    spec: "Faded hard plastics cleaned, conditioned, and UV protected.",
    icon: Layers,
  },
];

export default function WlrTemplatesServicesFeatureGrid() {
  return (
    <section
      id="scope-deliverables-grid"
      aria-labelledby="scope-deliverables-heading"
      className="w-full bg-surface py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-neutral-400 before:mr-2 before:content-['//'] before:text-amber-400/80">
            What We Do
          </p>
          <h2
            id="scope-deliverables-heading"
            className="mt-3 text-3xl font-semibold tracking-tight text-foreground md:text-4xl"
          >
            Scope and Deliverables
          </h2>
          <p className="mt-4 text-sm text-neutral-400">
            Every interior detail includes these six deliverables, itemized
            before work begins.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 md:mt-14 md:grid-cols-3 md:gap-6">
          {deliverables.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group relative flex min-w-0 flex-col overflow-hidden rounded-xl border border-neutral-800 bg-background p-6 transition-colors duration-200 hover:border-amber-400/40 focus-within:border-amber-400/40"
              >
                <div className="flex flex-col">
                  <Badge
                    variant="outline"
                    className="mb-1.5 inline-flex max-w-full self-start truncate border-neutral-700 font-mono text-[10px] uppercase tracking-[0.15em] text-neutral-400"
                  >
                    {item.category}
                  </Badge>
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-neutral-800 bg-surface text-amber-400">
                      <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <h3 className="min-w-0 text-base font-semibold leading-snug text-foreground">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm text-neutral-400">{item.spec}</p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  <Button
                    type="button"
                    data-open-quote={item.title}
                    data-quote-mode="quote"
                    className="relative z-10 flex-1 min-w-[110px] whitespace-nowrap bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    Get Quote
                  </Button>
                  <Link
                    href="/services"
                    className="relative z-10 inline-flex h-9 flex-1 min-w-[110px] items-center justify-center whitespace-nowrap rounded-md border border-border bg-background px-4 text-sm font-medium text-foreground transition-colors hover:border-amber-400/40 hover:text-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-4">
          <Button
            type="button"
            data-open-quote="Interior Detail"
            data-quote-mode="quote"
            className="whitespace-nowrap shrink-0 bg-primary text-primary-foreground hover:bg-primary/90"
          >
            Request an Estimate
          </Button>
          <Link
            href="/contact"
            className="text-sm font-medium text-neutral-300 underline-offset-4 transition-colors hover:text-amber-400 hover:underline"
          >
            Or send us a message
          </Link>
        </div>
      </div>
    </section>
  );
}
