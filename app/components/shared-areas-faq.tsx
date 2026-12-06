import Link from "next/link";
import { ChevronDown, MapPin } from "lucide-react";

const serviceAreas = [
  { name: "Scottsdale, AZ", href: "/service-areas/scottsdale-az" },
  { name: "Paradise Valley, AZ", href: "/service-areas/paradise-valley-az" },
  { name: "Phoenix, AZ", href: "/service-areas/phoenix-az" },
];

const faqs = [
  {
    q: "Which areas does Apex Finish Studio serve?",
    a: "We serve Scottsdale, Paradise Valley, and Phoenix, AZ from our studio at 7420 E Camelback Rd, Suite 110 in Scottsdale.",
  },
  {
    q: "What services do you offer?",
    a: "Interior detail, exterior detail, full car detailing, PPF clear bra installation, multi-stage paint correction, and ceramic coating for daily drivers, luxury vehicles, and exotics.",
  },
  {
    q: "How do I get a quote?",
    a: "Use the Request Quote button on any service, or send us a message through the contact page. We confirm scope and scheduling before any work begins.",
  },
  {
    q: "Do you work on exotic and luxury vehicles?",
    a: "Yes. Our process is built for daily drivers, luxury vehicles, and exotics, with paint-safe methods and clear scope before work starts.",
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
            <p className="mt-4 max-w-md text-base text-muted-foreground">
              Verified service areas coverage from our Scottsdale studio.
            </p>

            <ul className="mt-8 divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {serviceAreas.map((area) => (
                <li key={area.name}>
                  <Link
                    href={area.href}
                    className="group flex items-center justify-between gap-4 py-4 text-foreground transition-colors hover:text-[var(--primary)]"
                  >
                    <span className="flex items-center gap-3">
                      <MapPin
                        className="h-4 w-4 shrink-0 text-[var(--primary)]"
                        aria-hidden="true"
                      />
                      <span className="line-clamp-2 text-balance text-base font-medium">
                        {area.name}
                      </span>
                    </span>
                    <span className="shrink-0 whitespace-nowrap text-sm text-muted-foreground transition-colors group-hover:text-[var(--primary)]">
                      View area →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <Link
              href="/service-areas"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[var(--primary)] hover:underline"
            >
              Explore all service areas →
            </Link>
          </div>

          {/* Right: FAQ accordion */}
          <div>
            <div className="rounded-xl border border-[var(--border)] bg-card">
              {faqs.map((item, i) => (
                <details
                  key={item.q}
                  open={i === 0}
                  className="group border-b border-[var(--border)] last:border-b-0"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-foreground transition-colors hover:text-[var(--primary)]">
                    <span className="line-clamp-2 text-balance text-base font-medium">
                      {item.q}
                    </span>
                    <ChevronDown
                      className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>

            <Link
              href="/faq"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[var(--primary)] hover:underline"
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
