import Link from "next/link";

const lineItems = [
  {
    step: "01",
    title: "Full Decontamination & Hand Wash",
    body: "Foam pre-soak, iron remover, and tar dissolve so the correction stage works on paint, not bonded contamination.",
  },
  {
    step: "02",
    title: "Three-Stage Paint Correction",
    body: "Compound, polish, and jeweling passes remove swirls, oxidation, and wash marring under color-matched inspection lighting.",
  },
  {
    step: "03",
    title: "Panel Wipe & Surface Prep",
    body: "Every panel is stripped of polishing oils with a controlled wipe so the ceramic bonds directly to clearcoat.",
  },
  {
    step: "04",
    title: "5-Year Ceramic Coating Application",
    body: "Two coats applied panel by panel, leveled, and cured in the bay. Backed by a written 5-year performance warranty.",
  },
  {
    step: "05",
    title: "Wheels, Glass & Trim Sealed",
    body: "Wheel faces get a dedicated ceramic layer; glass and exterior trim are sealed for hydrophobic, easy-clean behavior.",
  },
  {
    step: "06",
    title: "Post-Cure Inspection & Care Kit",
    body: "A final light-panel inspection, plus a pH-neutral wash kit and care schedule so the coating performs for years.",
  },
];

export default function SpringCeramicOfferFeatured() {
  return (
    <section id="included" className="bg-[var(--background)]">
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-28">
        <p className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--primary)]">
          // Package Breakdown
        </p>
        <h2 className="mt-4 max-w-[22ch] font-display text-3xl font-semibold leading-[1.1] tracking-[-0.02em] text-[var(--foreground)] sm:text-4xl">
          What&apos;s Included, Line by Line
        </h2>
        <p className="mt-4 max-w-[65ch] text-base leading-[1.55] text-[var(--muted-foreground)]">
          No vague tiers, no upsell surprises. Every spring package follows the
          same six-step scope, documented in your vehicle file from wash to
          final cure.
        </p>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {lineItems.map((item) => (
            <article
              key={item.step}
              className="overflow-hidden rounded-[14px] border border-[var(--border)] bg-[var(--surface-alt)] p-6 transition-colors hover:border-[var(--primary)]/50"
            >
              <span className="mb-1.5 inline-flex max-w-full truncate rounded-[6px] border border-[var(--border)] px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--primary)]">
                Step {item.step}
              </span>
              <h3 className="font-display text-lg font-semibold leading-snug text-[var(--foreground)]">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-[1.55] text-[var(--muted-foreground)]">
                {item.body}
              </p>
            </article>
          ))}
        </div>
        <p className="mt-8 text-sm text-[var(--muted-foreground)]">
          Want the standalone version of this work? Review our{" "}
          <Link
            href="/services/ceramic-coating"
            className="text-[var(--primary)] underline-offset-4 hover:underline"
          >
            ceramic coating service
          </Link>{" "}
          or{" "}
          <Link
            href="/services/paint-correction"
            className="text-[var(--primary)] underline-offset-4 hover:underline"
          >
            paint correction service
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
