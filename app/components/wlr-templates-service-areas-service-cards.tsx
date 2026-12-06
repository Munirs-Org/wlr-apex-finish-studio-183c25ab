import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const services = [
  {
    badge: "Interior",
    title: "Interior Detailing",
    href: "/services/interior-detail",
    summary:
      "Cabin deep clean, leather care, and streak-free glass for a refreshed interior.",
  },
  {
    badge: "Exterior",
    title: "Exterior Detailing",
    href: "/services/exterior-detail",
    summary:
      "Hand wash, full decontamination, and machine polish for a flawless finish.",
  },
  {
    badge: "Protection",
    title: "Full Car Protection",
    href: "/services/full-car-detailing",
    summary:
      "PPF clear bra and ceramic coating to shield paint from daily driving wear.",
  },
  {
    badge: "Correction",
    title: "Paint Correction",
    href: "/services/paint-correction",
    summary:
      "Multi-stage defect removal that restores depth, clarity, and gloss.",
  },
];

export default function WlrTemplatesServiceAreasServiceCards() {
  return (
    <section className="wlr-bg-studio-glow bg-[var(--background)] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-amber-400">
            Core Services Directory
          </p>
          <h2 className="mt-3 font-display text-3xl md:text-4xl tracking-tight text-white">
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
                {service.badge}
              </Badge>
              <h3 className="font-display text-lg tracking-tight text-foreground">
                <Link
                  href={service.href}
                  className="focus-visible:ring-2 focus-visible:ring-amber-400 after:absolute after:inset-0"
                >
                  <span className="line-clamp-2 text-balance">
                    {service.title}
                  </span>
                </Link>
              </h3>
              <p className="mt-3 min-w-0 flex-1 text-sm text-muted-foreground">
                {service.summary}
              </p>
              <div className="relative z-10 mt-6 flex flex-wrap gap-2">
                <Button
                  type="button"
                  data-open-quote={service.title}
                  data-quote-mode="quote"
                  className="min-w-[110px] flex-1 whitespace-nowrap bg-primary text-primary-foreground"
                >
                  Request Quote
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="min-w-[110px] flex-1 whitespace-nowrap border-border bg-background text-foreground"
                >
                  <a href="tel:4805550182" aria-label="Call Apex Finish Studio">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    Call
                  </a>
                </Button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-medium text-amber-400 transition-opacity hover:opacity-80"
          >
            View All Services
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
