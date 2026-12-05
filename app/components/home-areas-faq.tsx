import Link from "next/link";
import { MapPin, ChevronDown } from "lucide-react";

const serviceAreas = [
  { name: "Scottsdale, AZ", note: "Home studio at 7420 E Camelback Rd, Suite 110" },
  { name: "Paradise Valley, AZ", note: "Concierge detailing for luxury homes and estates" },
  { name: "Phoenix, AZ", note: "Scheduled drop-off and pickup across central Phoenix" },
];

const faqs = [
  {
    q: "What detailing services does Apex Finish Studio offer?",
    a: "We provide interior detail, exterior detail, full car detailing, PPF clear bra installation, multi-stage paint correction, and ceramic coating for daily drivers, luxury vehicles, and exotics.",
  },
  {
    q: "Which areas do you serve?",
    a: "Our studio serves Scottsdale, Paradise Valley, and Phoenix. Every service area page lists coverage details so you can confirm your location before booking.",
  },
  {
    q: "How do I get a quote for my vehicle?",
    a: "Use the Get Quote button anywhere on the site to open a short request form, or send a full inquiry through our contact page. We respond with a tailored estimate for your vehicle and chosen service.",
  },
  {
    q: "Do you work on exotic and luxury vehicles?",
    a: "Yes. Precision paint correction, ceramic coating, and PPF installation are core specialties, with processes calibrated for exotic paint systems and delicate finishes.",
  },
];

export default function HomeAreasFaq() {
  return (
    <section
      id="areas-faq"
      aria-labelledby="areas-faq-heading"
      className="wlr-bg-studio-glow w-full bg-[#f2efe9] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Left: verified service areas */}
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">
              Service Areas &amp; Common Questions
            </p>
            <h2
              id="areas-faq-heading"
              className="mt-3 font-display text-3xl tracking-tight text-neutral-950 md:text-5xl"
            >
              Answers &amp; Local Coverage
            </h2>
            <p className="mt-4 max-w-md text-base text-neutral-700">
              Verified service areas coverage across the Valley, with straight answers to the questions clients ask most.
            </p>

            <ul className="mt-8 divide-y divide-neutral-300/70 border-y border-neutral-300/70">
              {serviceAreas.map((area) => (
                <li key={area.name}>
                  <Link
                    href="/service-areas"
                    className="group flex items-start gap-4 py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f2efe9]"
                  >
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-neutral-300 bg-white/60 text-neutral-700">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-display text-lg text-neutral-950 underline-offset-4 group-hover:underline">
                        {area.name}
                      </span>
                      <span className="mt-1 block text-sm text-neutral-600">{area.note}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <Link
              href="/service-areas"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-neutral-900 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f2efe9]"
            >
              Explore all service areas
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          {/* Right: FAQ accordion */}
          <div aria-live="polite">
            <div className="rounded-xl border border-neutral-300/70 bg-white/60">
              {faqs.map((faq, i) => (
                <details
                  key={faq.q}
                  open={i === 0}
                  className="group border-b border-neutral-300/70 last:border-b-0"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-left font-display text-base text-neutral-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-neutral-900 [&::-webkit-details-marker]:hidden">
                    <span className="line-clamp-2 text-balance">{faq.q}</span>
                    <ChevronDown
                      className="h-4 w-4 shrink-0 text-neutral-500 transition-transform duration-200 group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="min-h-0 px-6 pb-5 text-sm leading-relaxed text-neutral-700">
                    {faq.a}
                  </div>
                </details>
              ))}
            </div>

            <Link
              href="/faq"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f2efe9]"
            >
              View All FAQs
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
