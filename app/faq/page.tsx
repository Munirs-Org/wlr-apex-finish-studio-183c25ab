import FaqAccordion from "../components/faq-accordion";
import FaqCta from "../components/faq-cta";
import FaqHero from "../components/faq-hero";
import FaqProofCards from "../components/faq-proof-cards";

export const metadata = {
  title: "Apex Finish Studio | Luxury Car Detailing Faq (HQ)",
  description:
    "Discover luxury car detailing faq with Apex Finish Studio. Featuring verified standards and dedicated client care in Scottsdale. Call us now.",
};

export default function FaqPage() {
  return (
    <div className="bg-[#0b0c0e] text-[#f2efe9]">
      <FaqHero />
      <FaqAccordion />
      <FaqProofCards />
      <FaqCta />
    </div>
  );
}
