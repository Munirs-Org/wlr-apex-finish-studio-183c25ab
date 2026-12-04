import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const steps = [
  {
    num: "1",
    title: "Inspect",
    desc: "Paint-light walkover maps every flaw.",
    img: "/assets/images/home__features__card-image.webp",
    alt: "Inspection light revealing paint flaws",
  },
  {
    num: "2",
    title: "Correct",
    desc: "Multi-stage machine polish restores clarity.",
    img: "/assets/images/home__features__card-image-2.webp",
    alt: "Machine polisher correcting paint",
  },
  {
    num: "3",
    title: "Protect",
    desc: "Ceramic or PPF locks the finish in.",
    img: "/assets/images/home__features__card-image-3.webp",
    alt: "Ceramic coating being applied",
  },
  {
    num: "4",
    title: "Maintain",
    desc: "Wash protocol preserves the gloss.",
    img: "/assets/images/home__features__card-image-4.webp",
    alt: "Microfiber towel maintenance detail",
  },
];

export default function HomeProcessSteps() {
  return (
    <section
      id="method-steps"
      aria-labelledby="method-steps-heading"
      className="wlr-bg-diagonal w-full bg-[var(--color-surface-alt)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
          The Method
        </p>
        <h2
          id="method-steps-heading"
          className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-foreground"
        >
          Inspect. Correct. Protect. Maintain.
        </h2>
        <p className="mt-4 max-w-xl text-sm text-muted-foreground">
          Every vehicle moves through the same four-stage discipline before it
          leaves the studio.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-4 md:mt-16 md:grid-cols-4 md:gap-6">
          {steps.map((step) => (
            <Card
              key={step.num}
              className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]"
            >
              <CardContent className="p-0">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={step.img}
                    alt={step.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <div
                    aria-hidden="true"
                    className="font-mono text-4xl font-semibold tabular-nums text-primary md:text-5xl"
                  >
                    {step.num}
                  </div>
                  <h3 className="mt-3 text-lg font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {step.desc}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Button
            type="button"
            data-open-quote="Apex Finish Studio Inspection"
            data-quote-mode="book"
            className="whitespace-nowrap shrink-0 bg-primary text-primary-foreground hover:bg-primary/90"
          >
            Start With an Inspection
          </Button>
          <Button
            asChild
            variant="outline"
            className="whitespace-nowrap shrink-0 border border-[var(--color-border)] bg-background text-foreground"
          >
            <Link href="/services">Explore Services</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
