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
    a: "We serve Scottsdale, Paradise Valley, and Phoenix, AZ. Our studio is located at 7420 E Camelback Rd, Suite 110, Scottsdale, AZ 85251.",
  },
  {
    q: "Do you detail luxury and exotic vehicles?",
    a: "Yes. We work on daily drivers, luxury vehicles, and exotics with the same multi-stage process covering interior detail, exterior detail, paint correction, PPF, and ceramic coating.",
  },
  {
    q: "How long does a full car detailing service take?",
    a: "Most full detailing appointments take several hours depending on vehicle size and condition. We confirm timing when you book so you can plan your day.",
  },
  {
    q: "What is the difference between paint correction and ceramic coating?",
    a: "Paint correction removes swirl marks and light defects from the clear coat. Ceramic coating adds a protective hydrophobic layer that locks in the corrected finish.",
  },
  {
    q: "How do I schedule an appointment?",
    a: "Use the contact form on our contact page or call (480) 555-0182 and we will confirm a time that works for you.",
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

            <ul className="mt-10">
              {serviceAreas.map((area) => (
                <li
                  key={area.label}
                  className="border-b border-black/10 py-4"
                >
                  <Link
                    href={area.href}
                    className="flex items-center justify-between text-sm font-medium text-[#14161a] transition-colors hover:text-amber-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
                  >
                    <span>{area.label}</span>
                    <span aria-hidden="true" className="text-amber-600">
                      &rarr;
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <Link
              href="/faq"
              className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-[#14161a] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
            >
              View all FAQs <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          <div>
            <div className="divide-y divide-black/10 border-y border-black/10">
              {faqs.map((faq) => (
                <details key={faq.q} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left text-sm font-medium text-[#14161a] transition-colors hover:text-amber-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600">
                    <span>{faq.q}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-amber-600 transition-transform duration-200 group-open:rotate-180"
                    />
                  </summary>
                  <div aria-live="polite" className="pb-5">
                    <p className="text-sm leading-relaxed text-neutral-600">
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
