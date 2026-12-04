import type { Metadata } from "next";
import WlrTemplatesServicesCtaBand from "../../components/wlr-templates-services-cta-band";
import WlrTemplatesServicesFeatureGrid from "../../components/wlr-templates-services-feature-grid";
import WlrTemplatesServicesHero from "../../components/wlr-templates-services-hero";
import WlrTemplatesServicesProcessSteps from "../../components/wlr-templates-services-process-steps";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Wlr Templates/Services by Apex Finish Studio - Hub",
  description:
    "Discover wlr templates/services by Apex. Serving clients with reliable apex finish solutions and verified quality standards in Scottsdale. Call today.",
};

export default function WlrTemplatesServicesPage() {
  return (
    <>
      <WlrTemplatesServicesHero />
      <WlrTemplatesServicesFeatureGrid />
      <WlrTemplatesServicesProcessSteps />
      <WlrTemplatesServicesCtaBand />
    </>
  );
}