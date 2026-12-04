import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";
import type { Metadata } from "next";
import ServiceAreasCtaBand from "../components/service-areas-cta-band";
import ServiceAreasHero from "../components/service-areas-hero";
import ServiceAreasServiceAreaGrid from "../components/service-areas-service-area-grid";
import ServiceAreasSplitEditorial from "../components/service-areas-split-editorial";

export const metadata: Metadata = {
  title: "Apex | Service Areas Apex Finish Studio (Overview)",
  description:
    "Discover service areas apex finish studio with Apex Finish Studio. Featuring verified standards and dedicated client care in Scottsdale. Call us now.",
};

export default function ServiceAreasPage() {
  return (
    <>
      <ServiceAreasHero />
      <ServiceAreasServiceAreaGrid />
      <ServiceAreasSplitEditorial />
      <ServiceAreasCtaBand />
    
      <section data-wlr-cpt-hub-feed="service-areas" className="mx-auto max-w-6xl px-6 py-12">
        <DynamicPostFeed postTypeSlug="service-areas" limit={24} />
      </section>
</>
  );
}
