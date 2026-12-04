import type { Metadata } from "next";
import ContactAreaIndex from "../components/contact-area-index";
import ContactCta from "../components/contact-cta";
import ContactHero from "../components/contact-hero";
import ContactSplit from "../components/contact-split";

export const metadata: Metadata = {
  title: "Contact Apex Finish Studio | Apex Finish Studio HQ",
  description:
    "Discover contact apex finish studio with Apex Finish Studio. Featuring verified standards and dedicated client care in Scottsdale. Call us now.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactSplit />
      <ContactAreaIndex />
      <ContactCta />
    </>
  );
}
