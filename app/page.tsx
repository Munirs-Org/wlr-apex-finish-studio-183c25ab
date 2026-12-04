import HomeCtaBand from "./components/home-cta-band";
import HomeEditorialSplit from "./components/home-editorial-split";
import HomeHero from "./components/home-hero";
import HomeProcessSteps from "./components/home-process-steps";
import HomeServiceAreas from "./components/home-service-areas";
import HomeServiceCatalog from "./components/home-service-catalog";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeServiceCatalog />
      <HomeProcessSteps />
      <HomeEditorialSplit />
      <HomeServiceAreas />
      <HomeCtaBand />
    </>
  );
}
