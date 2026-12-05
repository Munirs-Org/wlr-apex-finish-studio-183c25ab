"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MapPin, Plus } from "lucide-react";

const serviceAreas = ["Scottsdale, AZ", "Paradise Valley, AZ", "Phoenix, AZ"];

const faqs = [
  {
    q: "How do I book a detail?",
    a: "Request an estimate through our contact form or call the studio. We confirm your vehicle, service level, and a drop-off window within one business day.",
  },
  {
    q: "How long does a full detail take?",
    a: "Most full car details are completed in one day. Paint correction and ceramic coating work can run two to three days depending on vehicle condition.",
  },
  {
    q: "Do you work on luxury vehicles and exotics?",
    a: "Yes. Our studio is equipped for daily drivers, luxury vehicles, and exotics, with paint-safe wash methods and dedicated interior care.",
  },
  {
    q: "What is the difference between PPF and ceramic coating?",
    a: "PPF is a physical film that absorbs rock chips and abrasion. Ceramic coating is a chemical layer that adds gloss and makes cleaning easier. Many clients combine both.",
  },
  {
    q: "Which areas do you serve?",
    a: "We serve Scottsdale, Paradise Valley, and Phoenix, operating from our studio on E Camelback Rd in Scottsdale.",
  },
];

export default function ServicesSplit() {
  return (
    <section className="bg-[#f2efe9] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-12">
          {/* Left column: service areas */}
          <div className="md:border-r md:border-neutral-900/10 md:pr-12">
            <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">
              Service Areas &amp; Common Questions
            </p>
            <h2 className="mt-3 font-display text-3xl tracking-tight text-neutral-900 md:text-4xl">
              Answers &amp; Local Coverage
            </h2>
            <p className="mt-4 max-w-md text-sm text-neutral-600">
              Verified coverage across the Valley, plus straight answers about
              booking, turnaround, and protection services.
            </p>

            <ul className="mt-8 space-y-3">
              {serviceAreas.map((area) => (
                <li key={area}>
                  <Link
                    href="/service-areas"
                    className="group flex items-center gap-3 rounded-lg border border-neutral-900/10 bg-white/60 px-4 py-3 text-sm font-medium text-neutral-900 transition-colors hover:border-neutral-900/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900"
                  >
                    <MapPin
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-[#e0a32e]"
                    />
                    <span>{area}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Right column: FAQ accordion */}
          <div>
            <div className="divide-y divide-neutral-900/10 border-y border-neutral-900/10">
              {faqs.map((item, i) => (
                <details key={item.q} className="group py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-sm font-semibold text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 [&::-webkit-details-marker]:hidden">
                    <span>{item.q}</span>
                    <Plus
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-neutral-500 transition-transform duration-200 group-open:rotate-45"
                    />
                  </summary>
                  <p className="mt-3 pr-8 text-sm leading-relaxed text-neutral-600">
                    {item.a}
                  </p>
                  <span className="sr-only">{`FAQ item ${i + 1}`}</span>
                </details>
              ))}
            </div>

            <div className="mt-8">
              <Button asChild variant="outline" className="border-neutral-900 text-neutral-900 hover:bg-neutral-900 hover:text-white">
                <Link href="/faq">View All FAQs</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
