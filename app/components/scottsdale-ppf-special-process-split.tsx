import Link from "next/link";
import { ShieldCheck, Sun, Zap } from "lucide-react";

const steps = [
  {
    title: "Multi-stage paint correction",
    detail:
      "We machine-polish the paint in stages to remove swirls and defects, locking in a flawless base before any film or coating touches the panels.",
    image:
      "/assets/images/novel-scottsdale-ppf-special__process-paint-correction.webp",
    alt: "Technician performing multi-stage paint correction on a hood",
  },
  {
    title: "Computer-cut PPF patterns",
    detail:
      "Every kit is plotter-cut from a vehicle-specific digital pattern, so no blades touch your paint and coverage follows every edge precisely.",
    image:
      "/assets/images/novel-scottsdale-ppf-special__process-ppf-plotter.webp",
    alt: "Plotter cutting a computer-designed PPF pattern",
  },
  {
    title: "Wrapped film application",
    detail:
      "Certified installers lay the clear bra in a controlled bay, squeegeeing out every bubble and tucking each edge for an invisible finish.",
    image:
      "/assets/images/novel-scottsdale-ppf-special__process-ppf-application.webp",
    alt: "Specialist applying clear bra film to a front bumper",
  },
  {
    title: "Ceramic coating over the top",
    detail:
      "A 5-year ceramic coating is leveled panel by panel over the film and paint, sealing in gloss and shedding water, dust, and desert grime.",
    image:
      "/assets/images/novel-scottsdale-ppf-special__process-ceramic-coating.webp",
    alt: "Ceramic coating being leveled onto a painted panel",
  },
];

const hazards = [
  {
    icon: Sun,
    hazard: " relentless Arizona sun fades and oxidizes clear coat season after season",
    defense: "Ceramic coating blocks UV fade and adds a sacrificial gloss layer",
  },
  {
    icon: Zap,
    hazard: " Freeway rock chips on the 101 and SR-51 pit hoods and bumpers weekly",
    defense: "Front-clip PPF absorbs chips and stone impacts before they reach paint",
  },
  {
    icon: ShieldCheck,
    hazard: " 110°F+ heat bakes contaminants into unprotected surfaces",
    defense: "Hydrophobic ceramic keeps dust and grime from bonding in peak heat",
  },
];

export default function ScottsdalePpfSpecialProcessSplit({
  processHeading,
  hazardsHeading,
}: {
  processHeading: string;
  hazardsHeading: string;
}) {
  return (
    <section
      id="scottsdale-ppf-special-process"
      aria-labelledby="scottsdale-ppf-special-process-heading"
      className="bg-[#f2efe9]"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Process steps */}
          <div className="lg:col-span-7">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#8a6a1c]">
              Installation Craft
            </p>
            <h2
              id="scottsdale-ppf-special-process-heading"
              className="mt-4 font-display text-3xl font-semibold tracking-tight text-[#14161a] md:text-4xl"
            >
              {processHeading}
            </h2>
            <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-[#4a4f5a]">
              Four dedicated stages, one obsessive standard, performed entirely
              inside our Scottsdale bay.
            </p>
            <ol className="mt-10 space-y-10">
              {steps.map((step, i) => (
                <li
                  key={step.title}
                  className={`grid grid-cols-1 items-center gap-6 sm:grid-cols-2 ${
                    i % 2 === 1 ? "sm:[&>div:first-child]:order-2" : ""
                  }`}
                >
                  <div className="overflow-hidden rounded-[14px] border border-black/10 bg-white">
                    <img
                      src={step.image}
                      alt={step.alt}
                      loading="eager"
                      decoding="sync"
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <span className="inline-flex items-center rounded-full border border-[#8a6a1c]/30 px-3 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-[#8a6a1c]">
                      Step {i + 1}
                    </span>
                    <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-[#14161a]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4a4f5a]">
                      {step.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <Link
              href="/services"
              className="mt-10 inline-flex items-center justify-center whitespace-nowrap rounded-[10px] bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6a1c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f2efe9] motion-reduce:transition-none"
            >
              See All Services
            </Link>
          </div>

          {/* Arizona hazards comparison card */}
          <div className="lg:col-span-5">
            <div className="sticky top-28 overflow-hidden rounded-[14px] border border-[#26282d] bg-[#0b0c0e] p-8">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--primary)]">
                Why It Matters Here
              </p>
              <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-[#f5f1e8] md:text-3xl">
                {hazardsHeading}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#c9c6bd]">
                Scottsdale driving punishes paint. Here is what each layer of
                this bundle defends against.
              </p>
              <ul className="mt-7 space-y-6">
                {hazards.map(({ icon: Icon, hazard, defense }) => (
                  <li key={defense} className="min-w-0">
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#262a33]">
                        <Icon className="h-3.5 w-3.5 text-[var(--primary)]" />
                      </span>
                      <p className="text-sm leading-relaxed text-[#c9c6bd]">
                        {hazard}
                      </p>
                    </div>
                    <p className="mt-2 border-l-2 border-[var(--primary)] pl-4 text-sm font-medium leading-relaxed text-[#f2efe9]">
                      {defense}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
