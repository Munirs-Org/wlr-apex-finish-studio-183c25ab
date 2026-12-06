import AboutCtaBand from "../components/about-cta-band";
import AboutEditorialSplit from "../components/about-editorial-split";
import AboutHero from "../components/about-hero";
import AboutStandardsCatalog from "../components/about-standards-catalog";

export const metadata = {
  title: "Apex Finish Studio | About Apex Finish Studio (HQ)",
  description:
    "Discover about apex finish studio with Apex Finish Studio. Featuring verified standards and dedicated client care in Scottsdale. Call us now.",
};

export default function AboutPage() {
  return (
    <div className="bg-[#0b0c0e] text-[#f2efe9]">
      <AboutHero />
      <AboutEditorialSplit />
      <AboutStandardsCatalog />
      <AboutCtaBand />
    </div>
  );
}
