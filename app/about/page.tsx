import type { Metadata } from "next";
import AboutAreasList from "../components/about-areas-list";
import AboutBentoPillars from "../components/about-bento-pillars";
import AboutCtaBand from "../components/about-cta-band";
import AboutHero from "../components/about-hero";
import AboutSplitStory from "../components/about-split-story";

export const metadata: Metadata = {
  title: "Apex Finish Studio | About Apex Finish Studio (HQ)",
  description:
    "Discover about apex finish studio with Apex Finish Studio. Featuring verified standards and dedicated client care in Scottsdale. Call us now.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutSplitStory />
      <AboutBentoPillars />
      <AboutCtaBand />
      <AboutAreasList />
    </>
  );
}
