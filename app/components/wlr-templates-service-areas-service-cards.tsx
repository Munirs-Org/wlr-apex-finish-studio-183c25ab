import Link from "next/link";

const services = [
  {
    badge: "Interior",
    title: "Interior Detailing",
    summary:
      "Cabin deep clean, leather care, and streak-free glass for a refreshed interior.",
    href: "/services/interior-detail",
  },
  {
    badge: "Exterior",
    title: "Exterior Detailing",
    summary:
      "Hand wash, full decontamination, and machine polish for a flawless finish.",
    href: "/services/exterior-detail",
  },
  {
    badge: "Protection",
    title: "Full Car Protection",
    summary:
      "PPF clear bra and ceramic coating applied for long-term paint defense.",
    href: "/services/full-car-detailing",
  },
  {
    badge: "Correction",
    title: "Paint Correction",
    summary:
      "Multi-stage defect removal that restores depth, clarity, and gloss.",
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
            Available across Scottsdale, Paradise Valley, and Phoenix.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <article
              key={service.title}
              className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card p-6 transition-colors duration-200 hover:ring-1 hover:ring-[var(--primary)]/40 focus-within:ring-2 focus-within:ring-[var(--primary)]/60"
            >
              <span className="mb-1.5 inline-flex max-w-full truncate self-start rounded-full border border-border bg-[var(--surface-alt)] px-3 py-1 text-xs uppercase tracking-[0.15em] text-muted-foreground">
                {service.badge}
              </span>
              <h3 className="font-display text-lg tracking-tight text-white">
                <Link
                  href={service.href}
                  className="after:absolute after:inset-0 after:z-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]/60"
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
                <button
                  type="button"
                  data-open-quote={service.title}
                  data-quote-mode="quote"
                  className="flex-1 min-w-[110px] whitespace-nowrap shrink-0 rounded-md bg-[var(--primary)] px-4 py-2 text-sm font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]/60"
                >
                  Request Quote
                </button>
                <a
                  href="tel:4805550182"
                  aria-label="Call Apex Finish Studio at (480) 555-0182"
                  className="flex-1 min-w-[110px] whitespace-nowrap shrink-0 rounded-md border border-border bg-background px-4 py-2 text-center text-sm font-medium text-foreground transition-colors hover:border-[var(--primary)]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]/60"
                >
                  Call Now
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--primary)] transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]/60"
          >
            View All Services
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
