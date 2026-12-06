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
            <div className="relative aspect-[4/5] min-h-[280px] overflow-hidden rounded-xl border border-border bg-card">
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
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--primary)]">
              Our Story
            </p>
            <h2
              id="studio-story-heading"
              className="mt-3 font-display text-3xl md:text-4xl tracking-tight text-white"
            >
              About Apex Finish Studio Story
            </h2>
            <div className="mt-6 columns-1 gap-8 text-sm md:text-base leading-relaxed text-muted-foreground md:columns-2 [column-rule:1px_solid_var(--border)]">
              <p className="mb-4 break-inside-avoid">
                Apex Finish Studio is a precision automotive detailing studio
                based in Scottsdale, AZ. We serve daily drivers, luxury
                vehicles, and exotics across Scottsdale, Paradise Valley, and
                Phoenix with a single standard: every panel inspected, every
                surface corrected, every finish verified.
              </p>
              <p className="mb-4 break-inside-avoid">
                Our work spans interior detail, exterior detail, full car
                detailing, PPF clear bra installation, multi-stage paint
                correction, and ceramic coating. Each service follows a
                documented process, from the first consultation to the final
                light-panel inspection.
              </p>
              <p className="break-inside-avoid">
                We keep our schedule deliberate and our client list small so
                every vehicle receives unhurried, hands-on attention. That is
                the Apex standard, and it is the only one we ship.
              </p>
            </div>
            <div className="mt-8">
              <Button asChild>
                <Link href="/contact" className="focus-visible:ring-2">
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
