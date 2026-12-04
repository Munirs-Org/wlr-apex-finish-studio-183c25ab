const checks = [
  {
    label: "Paint Thickness Mapping",
    detail: "Ultrasonic gauge readings across every panel confirm clearcoat depth is safe for correction.",
  },
  {
    label: "Swirl & Defect Census",
    detail: "Defects are logged panel by panel under high-CRI inspection light so results are measurable, not guessed.",
  },
  {
    label: "Previous Coating / Sealant Scan",
    detail: "We detect and strip any prior wax, sealant, or ceramic residue that would block a fresh bond.",
  },
  {
    label: "Trim & Rubber Condition Check",
    detail: "Porous trim and door rubbers are inspected and masked so coating never lands where it shouldn't.",
  },
  {
    label: "Water Quality & Cure Environment",
    detail: "Bay humidity, temperature, and filtered water supply are verified before a single drop of coating is opened.",
  },
];

export default function SpringCeramicOfferEntries() {
  return (
    <section id="inspection" className="bg-[var(--surface-alt)]">
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--primary)]">
              // Qualification Process
            </p>
            <h2 className="mt-4 max-w-[20ch] font-display text-3xl font-semibold leading-[1.1] tracking-[-0.02em] text-[var(--foreground)] sm:text-4xl">
              Pre-Coat Inspection Checklist
            </h2>
            <p className="mt-4 max-w-[65ch] text-base leading-[1.55] text-[var(--muted-foreground)]">
              Every vehicle is qualified before it qualifies for coating. If a
              panel can&apos;t hold a 5-year bond honestly, we tell you before
          the work starts, not after.
            </p>
            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
              // 5-point gate · documented in your vehicle file
            </p>
          </div>
          <ol className="space-y-4">
            {checks.map((check, i) => (
              <li
                key={check.label}
                className="flex gap-4 rounded-[10px] border border-[var(--border)] bg-[var(--background)] p-5"
              >
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] border border-[var(--primary)]/40 font-mono text-xs font-semibold tabular-nums text-[var(--primary)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-base font-semibold text-[var(--foreground)]">
                    {check.label}
                  </h3>
                  <p className="mt-1.5 text-sm leading-[1.55] text-[var(--muted-foreground)]">
                    {check.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
