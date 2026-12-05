import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";
import type { Metadata } from "next";
import ServiceAreasHero from "../components/service-areas-hero";
import ServiceAreasAreaCards from "../components/service-areas-area-cards";
import ServiceAreasServicesBand from "../components/service-areas-services-band";
import ServiceAreasCta from "../components/service-areas-cta";

export const metadata: Metadata = {
  title: "Luxury Car Detailing Service Areas by Apex - Guide",
  description:
    "Discover luxury car detailing service areas with Apex Finish Studio. Featuring verified standards and dedicated client care in Scottsdale. Call today.",
};

export default function ServiceAreasPage() {
  return (
    <>
      <ServiceAreasHero />
      <ServiceAreasAreaCards />
      <ServiceAreasServicesBand />
      <ServiceAreasCta />
    
      <section data-wlr-cpt-hub-feed="service-areas" className="mx-auto max-w-6xl px-6 py-12">
        <DynamicPostFeed postTypeSlug="service-areas" limit={24} />
      </section>
</>
  );
}
