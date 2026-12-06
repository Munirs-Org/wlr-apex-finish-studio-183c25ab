import type { Metadata } from "next";
import WlrTemplatesServiceAreasCtaBand from "../../components/wlr-templates-service-areas-cta-band";
import WlrTemplatesServiceAreasFaqAccordion from "../../components/wlr-templates-service-areas-faq-accordion";
import WlrTemplatesServiceAreasHero from "../../components/wlr-templates-service-areas-hero";
import WlrTemplatesServiceAreasServiceCards from "../../components/wlr-templates-service-areas-service-cards";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Wlr Templates/Service Areas: Apex Finish Studio HQ",
  description:
    "Discover wlr templates/service areas with Apex Finish Studio. Featuring verified standards and dedicated client care in Scottsdale. Call us now.",
};

export default function WlrTemplatesServiceAreasPage() {
  return (
    <div className="bg-[#0b0c0e] text-[#f2efe9]">
      <WlrTemplatesServiceAreasHero />
      <WlrTemplatesServiceAreasServiceCards />
      <WlrTemplatesServiceAreasFaqAccordion />
      <WlrTemplatesServiceAreasCtaBand />
    </div>
  );
}