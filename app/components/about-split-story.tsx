import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const specRows = [
  {
    label: "// SERVICES",
    value:
      "Interior Detail, Exterior Detail, Full Car Detailing, PPF, Paint Correction, Ceramic Coating",
  },
  {
    label: "// GEOGRAPHY",
    value: "Scottsdale, Paradise Valley, Phoenix",
  },
  {
    label: "// VEHICLES",
    value: "Daily Drivers, Luxury Vehicles, Exotic Cars",
  },
];

export default function AboutSplitStory() {
  return (
    <section
      id="studio-story"
      className="bg-[#0b0c0e] py-20 md:py-28"
      aria-labelledby="studio-story-heading"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: 5-col studio photograph */}
          <div className="relative min-w-0 lg:col-span-5">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-[#2a2d33]">
              <img
                src="/assets/images/about__features__card-image.webp"
                alt="Detailer inspecting gloss paint on a dark car under studio lighting"
                loading="eager"
                decoding="sync"
                className="absolute inset-0 h-full w-full object-cover"
              />
              {/* Edge melt into the ground color */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to right, rgba(11,12,14,0.55) 0%, rgba(11,12,14,0) 30%), linear-gradient(to top, rgba(11,12,14,0.7) 0%, rgba(11,12,14,0) 35%)",
                }}
              />
            </div>
          </div>

          {/* Right: 7-col story copy with mono spec card */}
          <div className="min-w-0 lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-amber-500">
              // OUR STORY
            </p>
            <h2
              id="studio-story-heading"
              className="mt-4 text-balance text-3xl font-semibold tracking-tight text-neutral-50 md:text-4xl"
            >
              About Apex Finish Studio Story
            </h2>
            <p className="mt-4 max-w-[65ch] text-base text-neutral-400 md:text-lg">
              Apex Finish Studio was founded in Scottsdale with one standard:
              every panel that leaves the bay is inspected under light before
              it leaves the shop.
            </p>

            <Card className="mt-8 rounded-xl border border-[#2a2d33] bg-[#14161a]">
              <CardContent className="flex flex-col gap-5 p-6">
                {specRows.map((row) => (
                  <div key={row.label} className="min-w-0">
                    <p className="font-mono text-xs uppercase tracking-[0.25em] text-amber-500 tabular-nums">
                      {row.label}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-neutral-300 tabular-nums">
                      {row.value}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>

            <div className="mt-8">
              <Button
                asChild
                className="rounded-md bg-[#e0a32e] font-semibold text-[var(--primary-foreground)] hover:bg-[#eab54a]"
              >
                <Link href="/services">See Our Services</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
