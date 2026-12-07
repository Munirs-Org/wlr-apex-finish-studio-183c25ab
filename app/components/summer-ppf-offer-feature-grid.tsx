import Link from "next/link";
import { ShieldCheck, Droplets, CalendarCheck, Sparkles } from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Front-Clip PPF",
    body: "Bumper, hood, fenders, and mirror caps shielded against rock chips, road debris, and desert gravel.",
  },
  {
    icon: Droplets,
    title: "5-Year Ceramic Coating",
    body: "Coating over all painted surfaces for deep gloss, hydrophobic water behavior, and far easier washes.",
  },
  {
    icon: CalendarCheck,
    title: "Single-Book Install",
    body: "Film first, coating applied after full cure, one pickup date. No repeat trips across town.",
  },
  {
    icon: Sparkles,
    title: "Paint Prep Included",
    body: "Every bundle starts with a decontamination wash and light polish so film and coating bond to clean paint.",
  },
];

export default function SummerPpfOfferFeatureGrid() {
  return (
    <section
      id="summer-ppf-offer-bundle"
      aria-label="What the Bundle Includes"
      className="w-full border-t border-[var(--border)] bg-[var(--background)] wlr-bg-studio-glow py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#e0a32e]">
            The Bundle
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-4xl">
            What the Bundle Includes
          </h2>
          <p className="mt-4 max-w-[65ch] text-sm leading-relaxed text-[var(--muted-foreground)] md:text-base">
            Two layers of protection, installed together in a single booking.
          </p>
        </div>
        <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="overflow-hidden rounded-[14px] border border-[var(--border)] bg-[var(--card)] p-7"
            >
              <feature.icon
                aria-hidden="true"
                className="h-7 w-7 text-[#e0a32e]"
                strokeWidth={1.5}
              />
              <h3 className="mt-4 text-lg font-semibold tracking-tight text-white">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted-foreground)]">
                {feature.body}
              </p>
            </article>
          ))}
        </div>
        <div className="mx-auto mt-10 flex max-w-4xl flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            data-open-quote="Summer PPF + Ceramic Bundle"
            data-quote-mode="quote"
            className="inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-[10px] bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e0a32e] focus-visible:ring-offset-2 focus-visible:ring-offset-black motion-reduce:transition-none"
          >
            Get a Bundle Quote
          </button>
          <Link
            href="/services/ppf-clear-bra"
            className="inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-[10px] border border-[var(--border)] bg-[var(--background)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] transition-colors hover:border-[#e0a32e] hover:text-[#e0a32e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e0a32e]"
          >
            Explore PPF Clear Bra
          </Link>
        </div>
      </div>
    </section>
  );
}
