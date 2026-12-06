import type { Metadata } from "next";
import ServicesHero from "../components/services-hero";
import ServicesCatalog from "../components/services-catalog";
import ServicesEditorial from "../components/services-editorial";
import SharedAreasFaq from "../components/shared-areas-faq";
import ServicesCta from "../components/services-cta";

export const metadata: Metadata = {
  title: "Luxury Car Detailing Services | Apex Finish Studio",
  description:
    "Discover luxury car detailing services with Apex Finish Studio. Featuring verified standards and dedicated client care in Scottsdale. Call us now.",
};

export default function ServicesPage() {
  return (
    <div className="bg-[#0b0c0e] text-[#f2efe9]">
      <ServicesHero />
      <ServicesCatalog />
      <ServicesEditorial />
      <SharedAreasFaq />
      <ServicesCta />
    </div>
  );
}
