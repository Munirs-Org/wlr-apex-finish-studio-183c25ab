import Link from "next/link";
import { ChevronDown, MapPin, ArrowRight } from "lucide-react";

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
    a: "We serve Scottsdale, Paradise Valley, and Phoenix, AZ. Our studio is located at 7420 E Camelback Rd, Suite 110, Scottsdale, AZ 85251.",
  },
  {
    q: "How do I get a quote for my vehicle?",
    a: "Use the Request Quote button anywhere on this page or reach out through our contact form. We confirm scope, timing, and pricing before any work begins.",
  },
  {
    q: "How long does a full detail take?",
    a: "Timing depends on the vehicle and the selected service. We give you a clear schedule up front and follow through with a final quality check before handoff.",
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
            <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
              Service Areas &amp; Common Questions
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-white md:text-4xl">
              Answers &amp; Local Coverage
            </h2>
            <p className="mt-4 text-muted-foreground">
              Verified service areas coverage
            </p>
            <ul className="mt-6 space-y-3">
              {serviceAreas.map((area) => (
                <li key={area.name}>
                  <Link
                    href={area.href}
                    className="group flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3 text-foreground transition-colors hover:border-primary/60"
                  >
                    <MapPin
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-primary"
                    />
                    <span className="font-medium">{area.name}</span>
                    <span className="ml-auto inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors group-hover:text-primary">
                      /service-areas
                      <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/service-areas"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
            >
              Explore all service areas
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>

          {/* Right: FAQ accordion */}
          <div>
            <div className="divide-y divide-border rounded-xl border border-border bg-card">
              {faqs.map((faq) => (
                <details key={faq.q} className="group px-5 py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-[family-name:var(--font-display)] text-base font-semibold text-foreground [&::-webkit-details-marker]:hidden">
                    <span className="line-clamp-2 text-balance">{faq.q}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180"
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
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
            >
              View All FAQs
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SharedAreasFaq;
