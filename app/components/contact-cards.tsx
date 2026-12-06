import Link from "next/link";
import { Phone, Clock, MapPin, ArrowRight } from "lucide-react";

const cards = [
  {
    icon: Phone,
    title: "Direct Service Inquiry",
    body: "Verified precision detailing studio in Scottsdale, AZ. Call to scope your interior detail, paint correction, or ceramic coating.",
    action: { label: "(480) 555-0182", href: "tel:+14805550182" },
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
    action: { label: "View Service Areas", href: "/service-areas" },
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
      className="wlr-bg-editorial-rules w-full bg-[var(--background)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="text-xs uppercase tracking-[0.2em] text-amber-400">
          Direct Lines
        </p>
        <h2
          id="contact-channels-heading"
          className="mt-3 font-display text-3xl md:text-5xl tracking-tight text-white"
        >
          Contact Apex Finish Studio Directly
        </h2>
        <p className="mt-4 text-sm md:text-base text-white/70">
          Clear scope before work begins
          <span className="mx-2 text-white/30" aria-hidden="true">|</span>
          Clean scheduling and follow-through
        </p>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-[var(--border)]">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="min-w-0 md:px-8 first:md:pl-0 last:md:pr-0"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-[10px] border border-[var(--border)] bg-[var(--surface)]">
                  <Icon className="h-5 w-5 text-amber-400" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display text-lg tracking-tight text-white">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/70">
                  {card.body}
                </p>
                {card.action ? (
                  <Link
                    href={card.action.href}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-amber-400 transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
                  >
                    {card.action.label}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                ) : (
                  <p className="mt-5 text-sm font-medium tabular-nums text-white/70">
                    Mon to Fri 10:00 am to 5:00 pm
                    <br />
                    Sat 10:00 am to 2:00 pm
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap gap-2">
          {areas.map((area) => (
            <Link
              key={area.label}
              href={area.href}
              className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-1.5 text-xs font-medium text-white/80 transition-colors hover:border-amber-400/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              {area.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
