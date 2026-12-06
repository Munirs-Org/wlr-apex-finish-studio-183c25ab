import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const services = [
  {
    category: "Interior",
    title: "Interior Detail",
    href: "/services/interior-detail",
    summary:
      "Cabin deep clean, leather care, and streak-free glass for a like-new interior.",
  },
  {
    category: "Exterior",
    title: "Exterior Detail",
    href: "/services/exterior-detail",
    summary:
      "Hand wash, decontamination, and machine polish that restores true gloss.",
  },
  {
    category: "Protection",
    title: "Full Car Detailing",
    href: "/services/full-car-detailing",
    summary:
      "Complete inside-and-out service with PPF clear bra and ceramic coating options.",
  },
  {
    category: "Paint",
    title: "Paint Correction",
    href: "/services/paint-correction",
    summary:
      "Multi-stage defect removal that eliminates swirls, scratches, and haze.",
  },
];

export default function WlrTemplatesServiceAreasServiceCards() {
  return (
    <section
      id="core-services-directory"
      aria-labelledby="core-services-directory-heading"
      className="wlr-bg-studio-glow bg-[var(--background)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-amber-400">
            Core Services Directory
          </p>
          <h2
            id="core-services-directory-heading"
            className="mt-3 font-display text-3xl md:text-4xl tracking-tight text-white"
          >
            Detailing Services in the Scottsdale Area
          </h2>
          <p className="mt-4 text-sm text-muted-foreground">
            Available across Scottsdale, Paradise Valley, and Phoenix.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <article
              key={service.title}
              className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card p-6 transition-colors duration-200 hover:ring-1 hover:ring-amber-400/40"
            >
              <Badge
                variant="outline"
                className="mb-1.5 inline-flex max-w-full self-start truncate border-border text-muted-foreground"
              >
                {service.category}
              </Badge>
              <h3 className="font-display text-lg tracking-tight text-white">
                <Link
                  href={service.href}
                  className="after:absolute after:inset-0 after:z-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60 rounded-xl"
                >
                  <span className="line-clamp-2 text-balance">
                    {service.title}
                  </span>
                </Link>
              </h3>
              <p className="mt-2 min-w-0 text-sm text-muted-foreground">
                {service.summary}
              </p>

              <div className="relative z-10 mt-6 flex flex-wrap gap-2 pt-2">
                <button
                  type="button"
                  data-open-quote={service.title}
                  data-quote-mode="quote"
                  className="flex-1 min-w-[110px] whitespace-nowrap shrink-0 rounded-md bg-primary px-4 py-2 text-sm font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60"
                >
                  Request Quote
                </button>
                <a
                  href="tel:4805550182"
                  aria-label={`Call Apex Finish Studio about ${service.title}`}
                  className="inline-flex min-w-[110px] items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-md border border-border bg-background px-4 py-2 text-sm text-foreground transition-colors hover:border-amber-400/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call
                </a>
              </div>

              <span
                aria-hidden="true"
                className="relative z-10 mt-4 inline-flex items-center gap-1.5 text-sm text-amber-400 transition-transform duration-200 group-hover:translate-x-1"
              >
                View Details
                <ArrowRight className="h-4 w-4" />
              </span>
            </article>
          ))}
        </div>

        <div className="mt-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-medium text-amber-400 transition-colors hover:text-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60 rounded-md"
          >
            View All Services
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
