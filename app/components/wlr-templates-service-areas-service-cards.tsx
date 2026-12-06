import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

type ServiceCard = {
  badge: string;
  title: string;
  summary: string;
  href: string;
};

const services: ServiceCard[] = [
  {
    badge: "Interior",
    title: "Interior Detail",
    summary:
      "Cabin deep clean with leather care and streak-free glass, restoring every surface inside the vehicle.",
    href: "/services/interior-detail",
  },
  {
    badge: "Exterior",
    title: "Exterior Detail",
    summary:
      "Hand wash, full decontamination, and machine polish that bring paint back to a clean, glossy finish.",
    href: "/services/exterior-detail",
  },
  {
    badge: "Protection",
    title: "Full Car Detailing",
    summary:
      "Complete interior and exterior service, with PPF clear bra and ceramic coating options for lasting protection.",
    href: "/services/full-car-detailing",
  },
  {
    badge: "Correction",
    title: "Paint Correction",
    summary:
      "Multi-stage defect removal that levels swirls, scratches, and oxidation for a refined, mirror-like finish.",
    href: "/services/paint-correction",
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
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--primary)]">
            Core Services Directory
          </p>
          <h2
            id="core-services-directory-heading"
            className="mt-3 font-display text-3xl md:text-4xl tracking-tight text-white"
          >
            Detailing Services in the Scottsdale Area
          </h2>
          <p className="mt-4 text-sm text-muted-foreground">
            Available across Scottsdale, Paradise Valley, and Phoenix. Every
            service is performed by hand at our studio with a written scope
            before work begins.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <article
              key={service.title}
              className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card p-6 transition-colors duration-200 hover:ring-1 hover:ring-[var(--primary)]/40 focus-within:ring-1 focus-within:ring-[var(--primary)]/40"
            >
              <div className="mb-1.5 flex min-w-0">
                <Badge
                  variant="secondary"
                  className="inline-flex max-w-full truncate"
                >
                  {service.badge}
                </Badge>
              </div>
              <h3 className="font-display text-lg tracking-tight text-foreground">
                <span className="line-clamp-2 text-balance">
                  {service.title}
                </span>
              </h3>
              <p className="mt-2 min-w-0 text-sm text-muted-foreground">
                {service.summary}
              </p>

              <div className="mt-6 flex flex-wrap gap-2 pt-2">
                <Button
                  type="button"
                  size="sm"
                  className="relative z-10 flex-1 min-w-[110px] whitespace-nowrap shrink-0 bg-primary text-primary-foreground"
                  data-open-quote={service.title}
                  data-quote-mode="quote"
                >
                  Request Quote
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="relative z-10 min-w-[110px] whitespace-nowrap shrink-0 border-border bg-background text-foreground"
                >
                  <a href="tel:4805550182" aria-label="Call Apex Finish Studio">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    Call
                  </a>
                </Button>
              </div>

              <Link
                href={service.href}
                className="after:absolute after:inset-0 focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
                aria-label={`View details for ${service.title}`}
              >
                <span className="mt-4 flex items-center gap-1.5 text-sm text-[var(--primary)]">
                  View Details
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-10">
          <Button asChild variant="outline" size="lg">
            <Link
              href="/services"
              className="border-border bg-background text-foreground"
            >
              View All Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
