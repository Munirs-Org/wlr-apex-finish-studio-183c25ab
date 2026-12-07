import type { Metadata } from "next";
import Link from "next/link";
import CeramicPpfBundleHero from "../components/ceramic-ppf-bundle-hero";
import CeramicPpfBundleBentoServices from "../components/ceramic-ppf-bundle-bento-services";
import CeramicPpfBundleNumberedSteps from "../components/ceramic-ppf-bundle-numbered-steps";
import CeramicPpfBundleComparisonTable from "../components/ceramic-ppf-bundle-comparison-table";
import CeramicPpfBundleCtaBand from "../components/ceramic-ppf-bundle-cta-band";
import FaqAccordion from "../components/faq-accordion"; // existing site component (default export)

export const metadata: Metadata = {
  title: "Ceramic & PPF Protection Bundle | Apex Finish Studio",
  description:
    "Bundle front-clip PPF with a 5-year ceramic coating at Apex Finish Studio in Scottsdale, AZ. Request your free bundle quote today.",
};

export default function CeramicPpfBundlePage() {
  return (
    <>
      <CeramicPpfBundleHero />
      <CeramicPpfBundleBentoServices />
      <CeramicPpfBundleNumberedSteps />
      <CeramicPpfBundleComparisonTable />

      {/* Bundle Questions, Answered */}
      <section
        id="ceramic-ppf-bundle-faq"
        aria-label="Bundle questions, answered"
        className="wlr-bg-editorial-rules border-t border-black/10 bg-[#f2efe9]"
      >
        <div className="mx-auto max-w-7xl px-6 md:px-12 py-20 md:py-28">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_2fr]">
            <div>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-[#14161a]">
                Bundle Questions, Answered
              </h2>
              <p className="mt-4 max-w-[65ch] text-sm md:text-base text-[#4a4f5a]">
                Straight answers on cost, longevity, vehicle eligibility, and
                sequencing before you commit.
              </p>
              <Link
                href="/faq"
                className="mt-6 inline-flex text-sm font-medium text-[#14161a] underline decoration-[#e0a32e] decoration-2 underline-offset-4 hover:text-[#e0a32e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] rounded-sm"
              >
                Read the Full FAQ
              </Link>
            </div>
            <div className="min-w-0">
              <FaqAccordion />
            </div>
          </div>
        </div>
      </section>

      <CeramicPpfBundleCtaBand />
    </>
  );
}
