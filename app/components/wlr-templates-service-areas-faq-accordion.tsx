import Link from "next/link";
import { ChevronDown } from "lucide-react";

const serviceAreas = [
  { name: "Scottsdale, AZ", href: "/service-areas/scottsdale-az" },
  { name: "Paradise Valley, AZ", href: "/service-areas/paradise-valley-az" },
  { name: "Phoenix, AZ", href: "/service-areas/phoenix-az" },
];

const faqs = [
  {
    q: "Which areas do you serve?",
    a: "Apex Finish Studio serves Scottsdale, Paradise Valley, and Phoenix, AZ. Our studio is located at 7420 E Camelback Rd, Suite 110, Scottsdale, AZ 85251.",
  },
  {
    q: "Do you work on luxury and exotic vehicles?",
    a: "Yes. We detail daily drivers, luxury vehicles, and exotics with the same multi-stage process, from interior detail through paint correction and ceramic coating.",
  },
  {
    q: "What is included in a full car detailing service?",
    a: "Full car detailing combines a complete interior detail with a full exterior detail, covering cabin deep cleaning, paint decontamination, and finishing protection.",
  },
  {
    q: "How long does paint correction take?",
    a: "Multi-stage paint correction depends on paint condition. We inspect the finish first and give you a clear scope and timeline before any work begins.",
  },
  {
    q: "How do I book an appointment?",
    a: "Use the contact form or request a quote through the site. We will confirm your vehicle, service, and preferred schedule.",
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

            <ul className="mt-10">
              {serviceAreas.map((area) => (
                <li
                  key={area.name}
                  className="border-b border-black/10 last:border-b-0"
                >
                  <Link
                    href={area.href}
                    className="group flex items-center justify-between py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
                  >
                    <span className="font-display text-lg text-[#14161a]">
                      {area.name}
                    </span>
                    <span className="text-sm text-amber-700 transition-transform group-hover:translate-x-1">
                      &rarr;
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <Link
              href="/faq"
              className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-[#14161a] underline decoration-amber-600 decoration-2 underline-offset-4 hover:text-amber-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
            >
              View all FAQs &rarr;
            </Link>
          </div>

          {/* Right: accordion */}
          <div>
            <div className="divide-y divide-black/10 border-y border-black/10">
              {faqs.map((faq, i) => (
                <details key={faq.q} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left font-display text-base text-[#14161a] transition-colors hover:text-amber-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600">
                    <span>{faq.q}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-amber-700 transition-transform duration-200 group-open:rotate-180"
                    />
                  </summary>
                  <div
                    aria-live="polite"
                    className="pb-5 pr-8 text-sm leading-relaxed text-[#4a4f5a]"
                  >
                    {faq.a}
                  </div>
                  <span className="sr-only">{`FAQ item ${i + 1}`}</span>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
