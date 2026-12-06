import HomeCtaBand from "./components/home-cta-band";
import HomeEditorialSplit from "./components/home-editorial-split";
import HomeHero from "./components/home-hero";
import HomeServicesCatalog from "./components/home-services-catalog";
import SharedAreasFaq from "./components/shared-areas-faq";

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
