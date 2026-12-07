import type { Metadata } from "next";
import FaqAccordion from "../components/faq-accordion";
import ScottsdalePpfSpecialHero from "../components/scottsdale-ppf-special-hero";
import ScottsdalePpfSpecialFeaturesList from "../components/scottsdale-ppf-special-features-list";
import ScottsdalePpfSpecialProcessSplit from "../components/scottsdale-ppf-special-process-split";
import ScottsdalePpfSpecialCtaBand from "../components/scottsdale-ppf-special-cta-band";

export const metadata: Metadata = {
  title: "Scottsdale Summer PPF & Ceramic Protection Offer | Apex Finish Studio",
  description:
    "Front-clip PPF clear bra, 5-year ceramic coating, and multi-stage paint correction bundled at one flat summer price for Scottsdale and Paradise Valley drivers.",
};

export default function ScottsdalePpfSpecialPage() {
  return (
    <>
      <ScottsdalePpfSpecialHero heading="Summer Protection, One Price" />
      <ScottsdalePpfSpecialFeaturesList heading="What's in the Bundle" />
      <ScottsdalePpfSpecialProcessSplit
        processHeading="How We Install It"
        hazardsHeading="Built for Arizona Heat"
      />
      <section
        id="scottsdale-ppf-special-faq"
        aria-labelledby="scottsdale-ppf-special-faq-heading"
        className="bg-[var(--background)]"
      >
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-28">
          <div className="mx-auto max-w-3xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--primary)]">
              Buyer Answers
            </p>
            <h2
              id="scottsdale-ppf-special-faq-heading"
              className="mt-4 font-display text-3xl font-semibold tracking-tight text-[#f5f1e8] md:text-4xl"
            >
              Questions Before You Book
            </h2>
            <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-[#c9c6bd]">
              Cure times, wash care, coverage limits, and scheduling, answered
              plainly before you commit.
            </p>
          </div>
          <div className="mx-auto mt-10 max-w-3xl">
            <FaqAccordion />
          </div>
        </div>
      </section>
      <ScottsdalePpfSpecialCtaBand heading="Lock In Your Summer Slot" />
    </>
  );
}
