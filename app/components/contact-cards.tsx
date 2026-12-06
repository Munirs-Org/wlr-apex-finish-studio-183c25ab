import Link from "next/link";
import { Phone, Clock, MapPin, ArrowRight } from "lucide-react";

const cards = [
  {
    icon: Phone,
    title: "Direct Service Inquiry",
    body: "Verified precision detailing studio in Scottsdale, AZ. Call to scope your interior detail, paint correction, or ceramic coating.",
    action: { label: "(480) 555-0182", href: "tel:+14805550182", external: true },
  },
  {
    icon: Clock,
    title: "Service Hours",
    body: "Monday to Friday 10:00 am to 5:00 pm, Saturday 10:00 am to 2:00 pm.",
    action: null,
  },
  {
    icon: MapPin,
    title: "Location and Areas",
    body: "7420 E Camelback Rd, Suite 110, Scottsdale, AZ 85251. Serving Scottsdale, Paradise Valley, and Phoenix, AZ.",
    action: null,
  },
];

const areas = [
  { label: "Scottsdale, AZ", href: "/service-areas/scottsdale-az" },
  { label: "Paradise Valley, AZ", href: "/service-areas/paradise-valley-az" },
  { label: "Phoenix, AZ", href: "/service-areas/phoenix-az" },
];

export default function ContactCards() {
  return (
    <section
      id="contact-channels"
      aria-labelledby="contact-channels-heading"
      className="wlr-bg-editorial-rules bg-[var(--background)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="text-xs uppercase tracking-[0.2em] text-[var(--primary)]">
          Direct Lines
        </p>
        <h2
          id="contact-channels-heading"
          className="mt-3 font-display text-3xl md:text-5xl tracking-tight text-white text-balance"
        >
          Contact Apex Finish Studio Directly
        </h2>
        <p className="mt-4 text-sm md:text-base text-muted-foreground">
          Clear scope before work begins <span className="text-border">|</span>{" "}
          Clean scheduling and follow-through
        </p>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="relative flex min-w-0 flex-col overflow-hidden rounded-xl border border-border bg-card p-6 md:p-8"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-[var(--surface-alt)]">
                  <Icon className="h-5 w-5 text-[var(--primary)]" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display text-lg tracking-tight text-white line-clamp-2 text-balance">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm text-muted-foreground">{card.body}</p>

                {card.action ? (
                  <a
                    href={card.action.href}
                    className="relative z-10 mt-6 inline-flex w-fit items-center gap-2 text-sm font-medium text-[var(--primary)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] rounded-sm whitespace-nowrap"
                  >
                    {card.action.label}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : null}

                {card.title === "Location and Areas" ? (
                  <div className="mt-6 flex flex-wrap gap-2">
                    {areas.map((area) => (
                      <Link
                        key={area.href}
                        href={area.href}
                        className="relative z-10 inline-flex items-center rounded-full border border-border bg-background px-3 py-1 text-xs text-foreground transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] whitespace-nowrap"
                      >
                        {area.label}
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
