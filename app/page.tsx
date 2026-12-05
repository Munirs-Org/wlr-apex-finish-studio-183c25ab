import type { Metadata } from "next";
import HomeAreasFaq from "./components/home-areas-faq";
import HomeCtaBand from "./components/home-cta-band";
import HomeEditorialSplit from "./components/home-editorial-split";
import HomeHero from "./components/home-hero";
import HomeServicesCatalog from "./components/home-services-catalog";

export const metadata: Metadata = {
  title: "Luxury Car Detailing In Scottsdale by Apex - Guide",
  description:
    "Discover luxury car detailing in scottsdale with Apex Finish Studio. Featuring verified standards and dedicated client care in Scottsdale. Call today.",
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeServicesCatalog />
      <HomeEditorialSplit />
      <HomeAreasFaq />
      <HomeCtaBand />
    </>
  );
}
