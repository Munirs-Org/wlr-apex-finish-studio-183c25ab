import Link from "next/link";
import { Phone, Clock, MapPin } from "lucide-react";

const proofLine = "Clear scope before work begins | Clean scheduling and follow-through";

const cards = [
  {
    icon: Phone,
    title: "Direct Service Inquiry",
    body: "Verified precision detailing studio in Scottsdale, AZ. Call to scope your interior detail, exterior detail, paint correction, or ceramic coating.",
    detail: "(480) 555-0182",
    href: "tel:+14805550182",
    linkLabel: "Call the studio",
  },
  {
    icon: Clock,
    title: "Service Hours",
    body: "Monday to Friday 10:00 am to 5:00 pm, Saturday 10:00 am to 2:00 pm.",
    detail: "Mon to Fri 10:00 am to 5:00 pm",
    detail2: "Sat 10:00 am to 2:00 pm",
  },
  {
    icon: MapPin,
    title: "Location and Areas",
    body: "7420 E Camelback Rd, Suite 110, Scottsdale, AZ 85251.",
    areas: [
      { label: "Scottsdale, AZ", href: "/service-areas/scottsdale-az" },
      { label: "Paradise Valley, AZ", href: "/service-areas/paradise-valley-az" },
      { label: "Phoenix, AZ", href: "/service-areas/phoenix-az" },
    ],
  },
];

export default function ContactCards() {
  return (
    <section
      id="contact-channels"
      aria-labelledby="contact-channels-heading"
      className="wlr-bg-editorial-rules bg-[var(--background)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="text-xs uppercase tracking-[0.2em] text-amber-400">Direct Lines</p>
        <h2
          id="contact-channels-heading"
          className="mt-3 font-display text-3xl md:text-5xl tracking-tight text-white"
        >
          Contact Apex Finish Studio Directly
        </h2>
        <p className="mt-4 text-sm md:text-base text-white/70">{proofLine}</p>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="min-w-0 overflow-hidden rounded-xl border border-border bg-card p-6 md:p-8"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-[var(--surface-alt)]">
                  <Icon className="h-5 w-5 text-amber-400" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display text-lg tracking-tight text-white line-clamp-2 text-balance">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm text-muted-foreground">{card.body}</p>

                {card.href ? (
                  <a
                    href={card.href}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                  >
                    {card.detail}
                    <span aria-hidden="true">&rarr;</span>
                  </a>
                ) : null}

                {card.detail2 ? (
                  <p className="mt-5 text-sm tabular-nums text-white/70">{card.detail}</p>
                ) : null}
                {card.detail2 ? (
                  <p className="mt-1 text-sm tabular-nums text-white/70">{card.detail2}</p>
                ) : null}

                {card.areas ? (
                  <ul className="mt-5 space-y-2">
                    {card.areas.map((area) => (
                      <li key={area.href}>
                        <Link
                          href={area.href}
                          className="inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                        >
                          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-amber-400" />
                          {area.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
