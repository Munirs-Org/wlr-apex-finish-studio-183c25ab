"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AboutEditorialSplit() {
  return (
    <section
      id="studio-story"
      aria-labelledby="studio-story-heading"
      className="bg-[var(--background)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
          {/* Left portrait image */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-border bg-card">
              <img
                src="/assets/images/about__features__card-image.webp"
                alt="Apex Finish Studio detailer polishing a car panel by hand"
                loading="eager"
                decoding="sync"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Right two-column story copy with hairline column rule */}
          <div className="min-w-0 lg:col-span-7">
            <p className="text-xs uppercase tracking-[0.2em] text-amber-400">
              Our Story
            </p>
            <h2
              id="studio-story-heading"
              className="mt-3 font-display text-3xl md:text-4xl tracking-tight text-white"
            >
              About Apex Finish Studio Story
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8">
              <div className="min-w-0 sm:border-r sm:border-border sm:pr-8">
                <p className="text-sm md:text-base leading-relaxed text-muted-foreground">
                  Apex Finish Studio is a precision automotive detailing studio
                  in Scottsdale, AZ. We focus on interior detail, exterior
                  detail, full car detailing, PPF clear bra installation,
                  multi-stage paint correction, and ceramic coating for daily
                  drivers, luxury vehicles, and exotics.
                </p>
              </div>
              <div className="min-w-0">
                <p className="text-sm md:text-base leading-relaxed text-muted-foreground">
                  Every vehicle is treated with a measured, methodical process:
                  inspect, correct, protect, and verify. Serving Scottsdale,
                  Paradise Valley, and Phoenix, our team delivers dedicated
                  client care and standards we stand behind on every panel.
                </p>
              </div>
            </div>

            <div className="mt-8">
              <Button asChild>
                <Link href="/contact">Meet the Team</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
