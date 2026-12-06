import Link from "next/link";
import { ChevronDown } from "lucide-react";

const serviceAreas = [
  { label: "Scottsdale, AZ", href: "/service-areas/scottsdale-az" },
  { label: "Paradise Valley, AZ", href: "/service-areas/paradise-valley-az" },
  { label: "Phoenix, AZ", href: "/service-areas/phoenix-az" },
];

const faqs = [
  {
    q: "Which areas does Apex Finish Studio serve?",
    a: "We serve Scottsdale, Paradise Valley, and Phoenix, AZ. Our studio is located at 7420 E Camelback Rd, Suite 110, Scottsdale, AZ 85251, and we welcome drivers from across the Valley.",
  },
  {
    q: "Do you work on luxury and exotic vehicles?",
    a: "Yes. Our team details daily drivers, luxury vehicles, and exotics with the same multi-stage process, from interior detail to paint correction and ceramic coating.",
  },
  {
    q: "How long does a full detail take?",
    a: "Most interior or exterior details are completed in a single day. Full car detailing, paint correction, and PPF clear bra installations are quoted individually after a walkthrough of the vehicle.",
  },
  {
    q: "How do I get an estimate?",
    a: "Use the contact form or call (480) 555-0182. We will review your vehicle, recommend the right service, and provide a clear estimate before any work begins.",
  },
];

export default function WlrTemplatesServiceAreasFaqAccordion() {
  return (
    <section
      id="local-faq"
      aria-labelledby="local-faq-heading"
      className="wlr-bg-editorial-rules bg-[#f5f0e6] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Left: heading + verified service-area list */}
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-amber-600">
              Service Areas &amp; Common Questions
            </p>
            <h2
              id="local-faq-heading"
              className="mt-3 font-display text-3xl tracking-tight text-[#14161a] md:text-4xl"
            >
              Local Coverage &amp; FAQ
            </h2>
            <p className="mt-4 max-w-md text-sm text-[#4a4f5a]">
              Verified service area coverage and answers for Arizona drivers.
            </p>

            <ul className="mt-8 border-t border-black/10">
              {serviceAreas.map((area) => (
                <li key={area.href} className="border-b border-black/10">
                  <Link
                    href={area.href}
                    className="flex items-center justify-between py-4 text-sm font-medium text-[#14161a] transition-colors hover:text-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
                  >
                    <span>{area.label}</span>
                    <span aria-hidden="true" className="text-amber-600">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <Link
              href="/faq"
              className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-[#14161a] underline-offset-4 transition-colors hover:text-amber-600 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
            >
              View all FAQs →
            </Link>
          </div>

          {/* Right: accordion */}
          <div className="border-t border-black/10">
            {faqs.map((faq, i) => (
              <details
                key={faq.q}
                className="group border-b border-black/10"
                open={i === 0}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left font-display text-base font-medium text-[#14161a] transition-colors hover:text-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600">
                  <span>{faq.q}</span>
                  <ChevronDown
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-amber-600 transition-transform duration-200 group-open:rotate-180"
                  />
                </summary>
                <div
                  aria-live="polite"
                  className="pb-5 pr-8 text-sm leading-relaxed text-[#4a4f5a]"
                >
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
