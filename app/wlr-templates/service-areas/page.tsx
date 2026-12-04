import type { Metadata } from "next";
import WlrTemplatesServiceAreasFaq from "../../components/wlr-templates-service-areas-faq";
import WlrTemplatesServiceAreasFeatures from "../../components/wlr-templates-service-areas-features";
import WlrTemplatesServiceAreasHero from "../../components/wlr-templates-service-areas-hero";
import WlrTemplatesServiceAreasProof from "../../components/wlr-templates-service-areas-proof";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Wlr Templates/Service Areas: Apex Finish Studio HQ",
  description:
    "Discover wlr templates/service areas with Apex Finish Studio. Featuring verified standards and dedicated client care in Scottsdale. Call us now.",
};

export default function WlrTemplatesServiceAreasPage() {
  return (
    <>
      <WlrTemplatesServiceAreasHero />
      <WlrTemplatesServiceAreasFeatures />
      <WlrTemplatesServiceAreasProof />
      <WlrTemplatesServiceAreasFaq />
    </>
  );
}