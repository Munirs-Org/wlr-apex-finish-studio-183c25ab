import type { Metadata } from "next";
import SpringCeramicOfferHero from "../components/spring-ceramic-offer-hero";
import SpringCeramicOfferFeatured from "../components/spring-ceramic-offer-featured";
import SpringCeramicOfferEntries from "../components/spring-ceramic-offer-entries";
import SpringCeramicOfferEditorial from "../components/spring-ceramic-offer-editorial";
import SpringCeramicOfferCta from "../components/spring-ceramic-offer-cta";

export const metadata: Metadata = {
  title: "Spring Ceramic Coating Offer Scottsdale | Apex Finish Studio",
  description:
    "Limited-time spring ceramic coating package at Apex Finish Studio: multi-stage paint correction plus a 5-year ceramic coating. Reserve your bay in Scottsdale, AZ.",
};

export default function SpringCeramicOfferPage() {
  return (
    <>
      <main>
        <SpringCeramicOfferHero />
        <SpringCeramicOfferFeatured />
        <SpringCeramicOfferEntries />
        <SpringCeramicOfferEditorial />
        <SpringCeramicOfferCta />
      </main>
      </>
  );
}
