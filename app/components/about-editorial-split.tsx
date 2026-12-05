import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AboutEditorialSplit() {
  return (
    <section
      id="studio-story"
      aria-labelledby="studio-story-heading"
      className="bg-background py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
          {/* Left portrait image */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-xl border border-border bg-surface">
              <img
                src="/assets/images/about__features__card-image.webp"
                alt="Apex Finish Studio detailer polishing a car panel by hand"
                loading="eager"
                decoding="sync"
                className="aspect-[4/5] w-full object-cover"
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
              className="mt-3 font-display text-3xl md:text-4xl tracking-tight text-primary-foreground"
            >
              About Apex Finish Studio Story
            </h2>

            <div className="mt-8 columns-1 gap-10 md:columns-2 md:[column-rule:1px_solid_var(--color-border)]">
              <p className="mb-6 break-inside-avoid text-sm md:text-base text-neutral-300 leading-relaxed">
                Apex Finish Studio is a precision automotive detailing studio
                based in Scottsdale, AZ. We focus on interior detail, exterior
                detail, and full car detailing for daily drivers, luxury
                vehicles, and exotics.
              </p>
              <p className="mb-6 break-inside-avoid text-sm md:text-base text-neutral-300 leading-relaxed">
                Beyond the wash bay, our craft extends to PPF clear bra
                installation, multi-stage paint correction, and ceramic coating.
                Every panel is inspected under controlled light before it
                leaves the studio.
              </p>
              <p className="break-inside-avoid text-sm md:text-base text-neutral-300 leading-relaxed">
                We serve Scottsdale, AZ, Paradise Valley, AZ, and Phoenix, AZ
                with dedicated client care, honest timelines, and a finish
                standard we would demand on our own cars.
              </p>
            </div>

            <div className="mt-10">
              <Button asChild>
                <Link
                  href="/contact"
                  className="focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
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
