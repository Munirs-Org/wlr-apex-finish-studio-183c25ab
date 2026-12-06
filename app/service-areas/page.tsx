import type { Metadata } from "next";
import ServiceAreasAreaCards from "../components/service-areas-area-cards";
import ServiceAreasCta from "../components/service-areas-cta";
import ServiceAreasHero from "../components/service-areas-hero";
import ServiceAreasServicesBand from "../components/service-areas-services-band";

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
    </>
  );
}
