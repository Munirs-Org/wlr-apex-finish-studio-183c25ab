import Link from "next/link";
import { Phone, MapPin, Clock } from "lucide-react";

const cards = [
  {
    icon: Phone,
    title: "Direct Service Inquiry",
    body: "Verified precision detailing studio in Scottsdale, AZ. Call to scope interior, exterior, paint correction, PPF, or ceramic coating work.",
    action: { label: "Call (480) 555-0182", href: "tel:+14805550182" },
  },
  {
    icon: Clock,
    title: "Service Hours",
    body: "Monday to Friday 10:00 am to 5:00 pm, Saturday 10:00 am to 2:00 pm. Clean scheduling and follow-through on every booking.",
    action: { label: "Request a Quote", href: "/contact" },
  },
  {
    icon: MapPin,
    title: "Location and Areas",
    body: "7420 E Camelback Rd, Suite 110, Scottsdale, AZ 85251. Serving Scottsdale, Paradise Valley, and Phoenix, AZ.",
    action: { label: "View Service Areas", href: "/service-areas" },
  },
];

export default function ContactCards() {
  return (
    <section
      id="contact-channels"
      aria-labelledby="contact-channels-heading"
      className="wlr-bg-editorial-rules w-full bg-surface py-20 md:py-28"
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

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {cards.map((card) => (
            <div
              key={card.title}
              className="relative overflow-hidden rounded-xl border border-border bg-surface-alt p-6 md:p-8"
            >
              <Link
                href={card.action.href}
                className="after:absolute after:inset-0"
                aria-label={card.title}
              >
                <span className="sr-only">{card.action.label}</span>
              </Link>
              <card.icon
                className="h-6 w-6 text-amber-400"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <h3 className="mt-4 line-clamp-2 text-balance font-display text-lg text-white">
                {card.title}
              </h3>
              <p className="mt-3 min-w-0 text-sm leading-relaxed text-white/70">
                {card.body}
              </p>
              <div className="relative z-10 mt-6 flex flex-wrap gap-2">
                <Link
                  href={card.action.href}
                  className="inline-flex min-w-[110px] flex-1 items-center justify-center whitespace-nowrap rounded-md border border-primary px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-[#14161a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                >
                  {card.action.label}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
