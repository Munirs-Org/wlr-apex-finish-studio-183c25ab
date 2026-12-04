import SpringCeramicV2Hero from "../components/spring-ceramic-v2-hero";
import SpringCeramicV2Featured from "../components/spring-ceramic-v2-featured";
import SpringCeramicV2Entries from "../components/spring-ceramic-v2-entries";
import SpringCeramicV2Editorial from "../components/spring-ceramic-v2-editorial";
import SpringCeramicV2Cta from "../components/spring-ceramic-v2-cta";
import SiteHeader from "../components/site-header";
import SiteFooter from "../components/site-footer";

export const metadata = {
  title:
    "Spring Ceramic Coating Offer V2 Scottsdale | Apex Finish Studio — Precision automotive detailing studio in Scottsdale, AZ specializing in interior detail, exterior detail, full car detailing, PPF clear bra installation, multi-stage paint correction, and ceramic coating for daily drivers, luxury vehicles, and exotics. (a real business; this design is exclusively for it)",
};

export default function SpringCeramicV2Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <SpringCeramicV2Hero />
        <SpringCeramicV2Featured />
        <SpringCeramicV2Entries />
        <SpringCeramicV2Editorial />
        <SpringCeramicV2Cta />
      </main>
      <SiteFooter />
    </>
  );
}
