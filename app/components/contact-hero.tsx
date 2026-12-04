"use client";

import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const keyPoints = [
  "// Scottsdale studio at 7420 E Camelback Rd",
  "// Response within one business day",
  "// Serving Scottsdale, Paradise Valley, Phoenix",
];

export default function ContactHero() {
  return (
    <section
      id="contact-hero"
      className="wlr-bg-studio-glow relative w-full overflow-hidden bg-background"
    >
      {/* Background imagery: dark showroom vehicle under inspection light */}
      <div className="absolute inset-0" aria-hidden="true">
        <img
          src="/assets/images/contact__hero__background.webp"
          alt=""
          loading="eager"
          decoding="sync"
          className="h-full w-full object-cover object-right opacity-60"
        />
        {/* Directional edge gradient: solid on the left (text side), fading out partway across */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, #0b0c0e 0%, #0b0c0e 42%, rgba(11,12,14,0.72) 62%, rgba(11,12,14,0.15) 100%)",
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-40"
          style={{
            background:
              "linear-gradient(180deg, rgba(11,12,14,0) 0%, #0b0c0e 100%)",
          }}
        />
      </div>

      <div className="relative mx-auto flex min-h-[85svh] max-w-7xl flex-col justify-center px-6 py-20 md:px-12 md:py-28">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              {"// Contact Apex Finish Studio"}
            </p>
            <h1 className="mt-4 max-w-2xl text-5xl font-semibold tracking-tight text-foreground md:text-7xl">
              Start with a conversation
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              Connect with our paint correction and protection specialists in
              Scottsdale to schedule your vehicle&apos;s transformation.
            </p>

            <div className="mt-8">
              <Button
                type="button"
                size="lg"
                data-open-quote="Book a Detail"
                data-quote-mode="book"
                className="bg-primary text-primary-foreground focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Book a Detail
              </Button>
            </div>

            <ul className="mt-10 space-y-3">
              {keyPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-3 font-mono text-sm text-muted-foreground"
                >
                  <Check
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-accent"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right column held as open negative space under the inspection light */}
          <div className="hidden lg:col-span-5 lg:block" aria-hidden="true" />
        </div>

        {/* Gold hairline rule anchoring the fold */}
        <div
          aria-hidden="true"
          className="mt-16 h-px w-full"
          style={{
            background:
              "linear-gradient(90deg, #e0a32e 0%, rgba(224,163,46,0.35) 55%, rgba(224,163,46,0) 100%)",
          }}
        />
      </div>
    </section>
  );
}
