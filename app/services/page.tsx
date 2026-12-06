import type { Metadata } from "next";
import ServicesCatalog from "../components/services-catalog";
import ServicesCta from "../components/services-cta";
import ServicesEditorial from "../components/services-editorial";
import ServicesHero from "../components/services-hero";
import SharedAreasFaq from "../components/shared-areas-faq";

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
      <SharedAreasFaq />
      <ServicesCta />
    </>
  );
}
