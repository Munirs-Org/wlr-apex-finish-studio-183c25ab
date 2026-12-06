import type { Metadata } from "next";
import WlrTemplatesLocalServicesEditorialProcess from "../../components/wlr-templates-local-services-editorial-process";
import WlrTemplatesLocalServicesFaq from "../../components/wlr-templates-local-services-faq";
import WlrTemplatesLocalServicesHero from "../../components/wlr-templates-local-services-hero";
import WlrTemplatesLocalServicesServiceCards from "../../components/wlr-templates-local-services-service-cards";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Wlr Templates/Local Services by Apex Finish Studio",
  description:
    "Discover wlr templates/local services with Apex Finish Studio. Featuring verified standards and dedicated client care in Scottsdale. Call us now.",
};

export default function WlrTemplatesLocalServicesPage() {
  return (
    <div className="bg-[#0b0c0e] text-[#f2efe9]">
      <WlrTemplatesLocalServicesHero />
      <WlrTemplatesLocalServicesServiceCards />
      <WlrTemplatesLocalServicesEditorialProcess />
      <WlrTemplatesLocalServicesFaq />
    </div>
  );
}