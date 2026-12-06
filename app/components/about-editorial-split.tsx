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
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left portrait image */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-xl border border-border bg-card">
              <div className="aspect-[4/5] w-full">
                <img
                  src="/assets/images/about__features__card-image.webp"
                  alt="Apex Finish Studio detailer polishing a car panel by hand"
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right two-column story copy with hairline column rule */}
          <div className="min-w-0 lg:col-span-7">
            <p className="text-xs uppercase tracking-[0.2em] text-amber-400">
              Our Story
            </p>
            <h2
              id="studio-story-heading"
              className="mt-3 font-display text-3xl tracking-tight text-white md:text-4xl"
            >
              About Apex Finish Studio Story
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-10">
              <div className="min-w-0 sm:border-r sm:border-border sm:pr-10">
                <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
                  Apex Finish Studio is a precision automotive detailing studio
                  based in Scottsdale, AZ. We focus on interior detail, exterior
                  detail, full car detailing, PPF clear bra installation,
                  multi-stage paint correction, and ceramic coating.
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
                  Every vehicle receives the same measured process, whether it
                  is a daily driver, a luxury vehicle, or an exotic. We work
                  methodically, inspect each panel under proper lighting, and
                  verify the finish before the keys come back.
                </p>
              </div>
              <div className="min-w-0">
                <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
                  Our clients come to us for standards, not shortcuts. Paint is
                  corrected in controlled stages, coatings are applied in a
                  clean environment, and interiors are restored panel by panel.
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
                  We serve Scottsdale, Paradise Valley, and Phoenix from our
                  studio at 7420 E Camelback Rd, Suite 110, Scottsdale, AZ
                  85251.
                </p>
                <div className="mt-8">
                  <Button asChild variant="default" size="default">
                    <Link
                      href="/contact"
                      className="focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      Meet the Team
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
