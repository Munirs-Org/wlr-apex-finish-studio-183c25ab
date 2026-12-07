const steps = [
  {
    num: "01",
    title: "Decontamination Wash",
    body: "Foam pre-soak and two-bucket hand wash lift traffic film before anything touches a panel.",
    img: "/assets/images/novel-summer-ppf-offer__process-hand-wash.webp",
    alt: "Technician hand-washing a dark hood in the studio bay",
  },
  {
    num: "02",
    title: "Clay & Panel Prep",
    body: "Clay bar and panel wipe remove bonded grit so film adhesive seats on bare, clean paint.",
    img: "/assets/images/novel-summer-ppf-offer__process-clay-bar.webp",
    alt: "Clay bar decontamination on a dark fender",
  },
  {
    num: "03",
    title: "Film Placement",
    body: "Plotter-cut front-clip patterns are wet-mounted and squeegeed for wrapped, lifted edges.",
    img: "/assets/images/novel-summer-ppf-offer__process-ppf-film.webp",
    alt: "PPF film being positioned on a front bumper",
  },
  {
    num: "04",
    title: "Coating & Cure",
    body: "After full film cure, ceramic coating is leveled panel by panel and infrared cured before pickup.",
    img: "/assets/images/novel-summer-ppf-offer__process-polisher.webp",
    alt: "Polisher refining a glossy dark panel",
  },
];

export default function SummerPpfOfferProcessSteps() {
  return (
    <section
      id="summer-ppf-offer-process"
      aria-label="How We Install It"
      className="w-full bg-[#f2efe9] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#8a6a1f]">
            The Craft
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#14161a] md:text-4xl">
            How We Install It
          </h2>
          <p className="mt-4 max-w-[65ch] text-sm leading-relaxed text-[#4a4f5a] md:text-base">
            Four controlled stages in our Scottsdale bay, each one finished and
            inspected before the next begins.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <article
              key={step.num}
              className="overflow-hidden rounded-[14px] border border-black/10 bg-white"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#e6e1d6]">
                <img
                  src={step.img}
                  alt={step.alt}
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-5">
                <p className="text-xs font-semibold tabular-nums tracking-[0.2em] text-[#8a6a1f]">
                  {step.num}
                </p>
                <h3 className="mt-2 line-clamp-2 text-balance text-base font-semibold tracking-tight text-[#14161a]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4a4f5a]">
                  {step.body}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
