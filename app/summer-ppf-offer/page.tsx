import type { Metadata } from "next";
import SummerPpfOfferHero from "../components/summer-ppf-offer-hero";
import SummerPpfOfferFeatureGrid from "../components/summer-ppf-offer-feature-grid";
import SummerPpfOfferProcessSteps from "../components/summer-ppf-offer-process-steps";
import SummerPpfOfferComparisonSplit from "../components/summer-ppf-offer-comparison-split";
import FaqAccordion from "../components/faq-accordion";
import SummerPpfOfferCtaBand from "../components/summer-ppf-offer-cta-band";

export const metadata: Metadata = {
  title:
    "Summer PPF & Ceramic Protection Offer | Apex Finish Studio — Precision automotive detailing studio in Scottsdale, AZ specializing in interior detail, exterior detail, full car detailing, PPF clear bra installation, multi-stage paint correction, and ceramic coating for daily drivers, luxury vehicles, and exotics.",
  description:
    "Front-clip PPF and 5-year ceramic coating, installed together in one booking at our Scottsdale studio bay. Request a summer quote for Scottsdale and Paradise Valley vehicles.",
};

export default function SummerPpfOfferPage() {
  return (
    <>
      <SummerPpfOfferHero />
      <SummerPpfOfferFeatureGrid />
      <SummerPpfOfferProcessSteps />
      <SummerPpfOfferComparisonSplit />
      <section
        id="summer-ppf-offer-faq"
        className="w-full bg-[#f2efe9] py-20 md:py-28"
      >
        <div className="mx-auto max-w-3xl px-6 md:px-12">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#8a6a1f]">
            Campaign FAQ
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#14161a] md:text-4xl">
            Questions Before You Book
          </h2>
          <p className="mt-4 max-w-[65ch] text-sm leading-relaxed text-[#4a4f5a] md:text-base">
            Straight answers on coverage, cure times, and what the summer bundle
            costs to maintain. Still unsure? Our team replies to every quote
            request within one business day.
          </p>
          <div className="mt-10">
            <FaqAccordion />
          </div>
        </div>
      </section>
      <SummerPpfOfferCtaBand />
    </>
  );
}
