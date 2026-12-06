import Link from "next/link";
import { ChevronDown, MapPin } from "lucide-react";

const serviceAreas = [
  { label: "Scottsdale, AZ", href: "/service-areas/scottsdale-az" },
  { label: "Paradise Valley, AZ", href: "/service-areas/paradise-valley-az" },
  { label: "Phoenix, AZ", href: "/service-areas/phoenix-az" },
];

const faqs = [
  {
    q: "Which areas does Apex Finish Studio serve?",
    a: "We serve Scottsdale, Paradise Valley, and Phoenix, AZ. Our studio is located at 7420 E Camelback Rd, Suite 110, Scottsdale, AZ 85251.",
  },
  {
    q: "Do you work on luxury vehicles and exotics?",
    a: "Yes. Our team details daily drivers, luxury vehicles, and exotics with the same multi-stage process, from interior detail through ceramic coating.",
  },
  {
    q: "What is included in a full car detailing service?",
    a: "Full car detailing combines a complete interior detail with exterior decontamination, machine polishing, and protective finishing tailored to your vehicle's condition.",
  },
  {
    q: "How long does paint correction take?",
    a: "Multi-stage paint correction depends on paint condition and vehicle size. We inspect the finish first and give you a clear timeline before any work begins.",
  },
  {
    q: "How do I schedule an appointment?",
    a: "Use the contact form or call (480) 555-0182. We will confirm availability and recommend the right service for your vehicle.",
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
              className="mt-3 font-display text-3xl tracking-tight text-neutral-900 md:text-4xl"
            >
              Local Coverage &amp; FAQ
            </h2>
            <p className="mt-4 max-w-md text-sm text-neutral-600">
              Verified service area coverage and answers for Arizona drivers.
            </p>

            <ul className="mt-8 divide-y divide-black/10 border-y border-black/10">
              {serviceAreas.map((area) => (
                <li key={area.href}>
                  <Link
                    href={area.href}
                    className="group flex items-center justify-between py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
                  >
                    <span className="flex items-center gap-3 text-sm font-medium text-[#14161a]">
                      <MapPin
                        aria-hidden="true"
                        className="h-4 w-4 text-amber-600"
                      />
                      {area.label}
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-sm text-neutral-500 transition-transform group-hover:translate-x-1"
                    >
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
                <details key={faq.q} className="group" open={i === 0}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left font-display text-base font-medium text-[#14161a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 [&::-webkit-details-marker]:hidden">
                    {faq.q}
                    <ChevronDown
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-amber-600 transition-transform duration-200 group-open:rotate-180"
                    />
                  </summary>
                  <div aria-live="polite">
                    <p className="pb-5 text-sm leading-relaxed text-neutral-600">
                      {faq.a}
                    </p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
