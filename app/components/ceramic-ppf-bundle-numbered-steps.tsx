const steps = [
  {
    n: "01",
    title: "Decontamination",
    desc: "Full wash, iron removal, and clay treatment strip every bonded contaminant.",
    img: "/assets/images/novel-ceramic-ppf-bundle__step-decontamination.webp",
    alt: "Technician performing paint decontamination on a dark vehicle",
  },
  {
    n: "02",
    title: "Paint Correction",
    desc: "Multi-stage machine polishing removes swirls and locks in a mirror base.",
    img: "/assets/images/novel-ceramic-ppf-bundle__step-paint-correction.webp",
    alt: "Machine polishing during paint correction under studio lighting",
  },
  {
    n: "03",
    title: "PPF Pre-Cut Fit",
    desc: "Plotter-cut film is positioned panel by panel for edge-wrapped coverage.",
    img: "/assets/images/novel-ceramic-ppf-bundle__step-ppf-precut.webp",
    alt: "Pre-cut PPF template being installed on a front clip",
  },
  {
    n: "04",
    title: "Ceramic Application",
    desc: "Leveling applicator blocks lay down the 5-year ceramic in controlled passes.",
    img: "/assets/images/novel-ceramic-ppf-bundle__ceramic-applicator-macro.webp",
    alt: "Gloved hand applying ceramic coating with an applicator block",
  },
  {
    n: "05",
    title: "Cure & Inspection",
    desc: "Infrared cure cycles and a panel-by-panel light inspection finish the job.",
    img: "/assets/images/novel-ceramic-ppf-bundle__ceramic-coating-car.webp",
    alt: "Finished dark coupe with deep ceramic gloss under studio lighting",
  },
];

export default function CeramicPpfBundleNumberedSteps() {
  return (
    <section
      id="ceramic-ppf-bundle-numbered-steps"
      aria-label="The installation craft walkthrough"
      className="wlr-bg-editorial-rules bg-[#f2efe9]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12 py-20 md:py-28">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#14161a]/60">
          Precision Process
        </p>
        <h2 className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-[#14161a]">
          The Installation Craft Walkthrough
        </h2>
        <p className="mt-4 max-w-[65ch] text-sm md:text-base text-[#4a4f5a]">
          Five controlled stages stand behind every bundle we install. No
          shortcuts, no rushed cure times.
        </p>

        <ol className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step) => (
            <li key={step.n} className="min-w-0">
              <div className="overflow-hidden rounded-[10px] border border-black/10">
                <img
                  src={step.img}
                  alt={step.alt}
                  loading="eager"
                  decoding="sync"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="mt-4 flex items-center gap-3">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#e0a32e] text-sm font-semibold tabular-nums text-[#14161a]">
                  {step.n}
                </span>
                <h3 className="text-base font-semibold text-[#14161a]">
                  {step.title}
                </h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#4a4f5a]">
                {step.desc}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-12">
          <button
            type="button"
            data-open-quote="Ceramic & PPF Protection Bundle"
            data-quote-mode="book"
            className="inline-flex items-center justify-center rounded-[10px] bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-transform hover:scale-[1.02] motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f2efe9]"
          >
            Book a Detail
          </button>
        </div>
      </div>
    </section>
  );
}
