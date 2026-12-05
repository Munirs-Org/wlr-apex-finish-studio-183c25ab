import Link from "next/link";
import { ChevronDown, MapPin } from "lucide-react";

const serviceAreas = ["Scottsdale, AZ", "Paradise Valley, AZ", "Phoenix, AZ"];

const faqs = [
  {
    q: "Which areas does Apex Finish Studio serve?",
    a: "We serve Scottsdale, Paradise Valley, and Phoenix, AZ. Our studio is located at 7420 E Camelback Rd, Suite 110, Scottsdale, AZ 85251, and we welcome drivers from across the metro area.",
  },
  {
    q: "Do you work on luxury vehicles and exotics?",
    a: "Yes. Our team details daily drivers, luxury vehicles, and exotics with the same multi-stage process, from interior detail to ceramic coating and PPF clear bra installation.",
  },
  {
    q: "How long does a full car detailing appointment take?",
    a: "Most full car detailing appointments take a full day. Paint correction and ceramic coating packages may require additional time, which we confirm before any work begins.",
  },
  {
    q: "How do I schedule a detail?",
    a: "Use the quote request form or visit our contact page to request an appointment. We will confirm availability and the right package for your vehicle.",
  },
];

export default function WlrTemplatesServiceAreasFaqAccordion() {
  return (
    <section
      id="local-faq"
      aria-labelledby="local-faq-heading"
      className="wlr-bg-editorial-rules bg-[#f2efe9] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-12">
          {/* Left: heading + verified service-area list */}
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-amber-600">
              Service Areas &amp; Common Questions
            </p>
            <h2
              id="local-faq-heading"
              className="mt-3 font-display text-3xl md:text-4xl tracking-tight text-neutral-900"
            >
              Local Coverage &amp; FAQ
            </h2>
            <p className="mt-4 max-w-md text-sm text-neutral-600">
              Verified service area coverage and answers for Arizona drivers.
            </p>

            <ul className="mt-10 border-t border-neutral-900/10">
              {serviceAreas.map((area) => (
                <li key={area} className="border-b border-neutral-900/10">
                  <Link
                    href="/service-areas"
                    className="flex items-center gap-3 py-4 text-sm font-medium text-neutral-900 transition-colors hover:text-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
                  >
                    <MapPin className="h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
                    {area}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: accordion */}
          <div className="border-t border-neutral-900/10">
            {faqs.map((faq, i) => (
              <details key={faq.q} className="group border-b border-neutral-900/10">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left font-display text-base text-neutral-900 transition-colors hover:text-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600">
                  <span>{faq.q}</span>
                  <ChevronDown
                    className="h-4 w-4 shrink-0 text-neutral-500 transition-transform duration-200 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <div aria-live="polite">
                  <p className="pb-5 pr-8 text-sm leading-relaxed text-neutral-600">{faq.a}</p>
                </div>
              </details>
            ))}

            <div className="pt-6">
              <Link
                href="/faq"
                className="inline-flex items-center gap-2 text-sm font-medium text-amber-600 transition-colors hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
              >
                View all FAQs →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
