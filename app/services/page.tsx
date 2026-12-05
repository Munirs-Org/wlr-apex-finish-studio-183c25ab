import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";
import type { Metadata } from "next";
import ServicesCatalog from "../components/services-catalog";
import ServicesCta from "../components/services-cta";
import ServicesEditorial from "../components/services-editorial";
import ServicesHero from "../components/services-hero";
import ServicesSplit from "../components/services-split";

export const metadata: Metadata = {
  title: "Luxury Car Detailing Services | Apex Finish Studio",
  description:
    "Discover luxury car detailing services with Apex Finish Studio. Featuring verified standards and dedicated client care in Scottsdale. Call us now.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServicesCatalog />
      <ServicesEditorial />
      <ServicesSplit />
      <ServicesCta />
    
      <section data-wlr-cpt-hub-feed="services" className="mx-auto max-w-6xl px-6 py-12">
        <DynamicPostFeed postTypeSlug="services" limit={24} />
      </section>
</>
  );
}
