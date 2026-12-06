import type { Metadata } from "next";
import WlrTemplatesServicesCtaBand from "../../components/wlr-templates-services-cta-band";
import WlrTemplatesServicesFaqAccordion from "../../components/wlr-templates-services-faq-accordion";
import WlrTemplatesServicesFeatureGrid from "../../components/wlr-templates-services-feature-grid";
import WlrTemplatesServicesHero from "../../components/wlr-templates-services-hero";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Wlr Templates/Services by Apex Finish Studio - Hub",
  description:
    "Discover wlr templates/services by Apex. Serving clients with reliable apex finish solutions and verified quality standards in Scottsdale. Call today.",
};

export default function WlrTemplatesServicesPage() {
  return (
    <div className="bg-[#0b0c0e] text-[#f2efe9]">
      <WlrTemplatesServicesHero />
      <WlrTemplatesServicesFeatureGrid />
      <WlrTemplatesServicesFaqAccordion />
      <WlrTemplatesServicesCtaBand />
    </div>
  );
}