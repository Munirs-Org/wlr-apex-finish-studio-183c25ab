import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";
import type { Metadata } from "next";
import ServicesCta from "../components/services-cta";
import ServicesFeaturedProtection from "../components/services-featured-protection";
import ServicesHero from "../components/services-hero";
import ServicesServiceAreas from "../components/services-service-areas";
import ServicesServiceIndexList from "../components/services-service-index-list";

export const metadata: Metadata = {
  title: "Luxury Car Detailing & Paint Protection Services — HQ",
  description:
    "Discover luxury car detailing & paint protection services with Apex Finish Studio. Offering verified quality and support in Scottsdale. Call us now.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServicesServiceIndexList />
      <ServicesFeaturedProtection />
      <ServicesCta />
      <ServicesServiceAreas />
    
      <section data-wlr-cpt-hub-feed="services" className="mx-auto max-w-6xl px-6 py-12">
        <DynamicPostFeed postTypeSlug="services" limit={24} />
      </section>
</>
  );
}
