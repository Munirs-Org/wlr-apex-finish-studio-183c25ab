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

            <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-0">
              <div className="min-w-0 sm:pr-8">
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  Apex Finish Studio is a precision automotive detailing studio
                  based in Scottsdale, AZ. We focus on interior detail, exterior
                  detail, full car detailing, PPF clear bra installation,
                  multi-stage paint correction, and ceramic coating.
                </p>
                <p className="mt-4 text-sm md:text-base text-muted-foreground leading-relaxed">
                  Every vehicle receives the same measured process, whether it
                  is a daily driver, a luxury vehicle, or an exotic.
                </p>
              </div>
              <div className="min-w-0 border-t border-border pt-8 sm:border-l sm:border-t-0 sm:pl-8 sm:pt-0">
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  Our work is grounded in preparation, patience, and
                  verification. Panels are inspected under proper lighting at
                  every stage so the finish we hand back is one we would accept
                  on our own cars.
                </p>
                <p className="mt-4 text-sm md:text-base text-muted-foreground leading-relaxed">
                  We serve Scottsdale, AZ, Paradise Valley, AZ, and Phoenix, AZ
                  from our studio at 7420 E Camelback Rd, Suite 110.
                </p>
              </div>
            </div>

            <div className="mt-10">
              <Button asChild>
                <Link
                  href="/contact"
                  className="focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
                >
                  Meet the Team
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
