import Link from "next/link";
import { ChevronDown, MapPin } from "lucide-react";

const serviceAreas = [
  { name: "Scottsdale, AZ", href: "/service-areas/scottsdale-az" },
  { name: "Paradise Valley, AZ", href: "/service-areas/paradise-valley-az" },
  { name: "Phoenix, AZ", href: "/service-areas/phoenix-az" },
];

const faqs = [
  {
    q: "What services does Apex Finish Studio offer?",
    a: "We provide interior detail, exterior detail, full car detailing, PPF clear bra installation, multi-stage paint correction, and ceramic coating for daily drivers, luxury vehicles, and exotics.",
  },
  {
    q: "Which areas do you serve?",
    a: "Our studio serves Scottsdale, Paradise Valley, and Phoenix, AZ. Every service area page lists coverage details and scheduling options for that city.",
  },
  {
    q: "How long does a full detail take?",
    a: "Most full car detailing appointments take a full day. Paint correction and ceramic coating projects can span multiple days depending on the condition of the paint and the package selected.",
  },
  {
    q: "How do I get a quote?",
    a: "Use the Request Quote button anywhere on the site or send us a note through the contact page. We confirm scope, timing, and pricing before any work begins.",
  },
];

export function SharedAreasFaq() {
  return (
    <section
      id="areas-faq"
      className="wlr-bg-studio-glow w-full bg-[var(--background)] py-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-6 md:px-8">
        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          {/* Left: verified service areas */}
          <div>
            <p className="text-sm font-medium uppercase tracking-widest text-[var(--primary)]">
              Service Areas &amp; Common Questions
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-white md:text-4xl">
              Answers &amp; Local Coverage
            </h2>
            <p className="mt-4 text-base text-muted-foreground">
              Verified service areas coverage for Apex Finish Studio.
            </p>
            <ul className="mt-8 space-y-4">
              {serviceAreas.map((area) => (
                <li key={area.name}>
                  <Link
                    href={area.href}
                    className="group flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3 transition-colors hover:border-[var(--primary)]/60"
                  >
                    <MapPin
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-[var(--primary)]"
                    />
                    <span className="text-base font-medium text-foreground">
                      {area.name}
                    </span>
                    <span className="ml-auto text-sm text-muted-foreground transition-colors group-hover:text-[var(--primary)]">
                      View area →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/service-areas"
              className="mt-6 inline-block text-sm font-medium text-[var(--primary)] underline-offset-4 hover:underline"
            >
              Explore all service areas →
            </Link>
          </div>

          {/* Right: FAQ accordion */}
          <div>
            <div className="divide-y divide-border rounded-xl border border-border bg-card">
              {faqs.map((faq) => (
                <details key={faq.q} className="group px-5 py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-foreground [&::-webkit-details-marker]:hidden">
                    <span className="text-balance">{faq.q}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
                    />
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
            <Link
              href="/faq"
              className="mt-6 inline-block text-sm font-medium text-[var(--primary)] underline-offset-4 hover:underline"
            >
              View All FAQs →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SharedAreasFaq;
