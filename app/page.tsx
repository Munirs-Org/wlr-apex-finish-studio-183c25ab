import HomeCtaBand from "./components/home-cta-band";
import HomeEditorialSplit from "./components/home-editorial-split";
import HomeHero from "./components/home-hero";
import HomeServicesCatalog from "./components/home-services-catalog";
import SharedAreasFaq from "./components/shared-areas-faq";

export const metadata = {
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
      <SharedAreasFaq />
      <HomeCtaBand />
    </>
  );
}
