import type { Metadata } from "next";
import ContactCards from "../components/contact-cards";
import ContactCtaBand from "../components/contact-cta-band";
import ContactForm from "../components/contact-form";
import ContactHero from "../components/contact-hero";

export const metadata: Metadata = {
  title: "Contact Apex Finish Studio | Apex Finish Studio HQ",
  description:
    "Discover contact apex finish studio with Apex Finish Studio. Featuring verified standards and dedicated client care in Scottsdale. Call us now.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactCards />
      <ContactForm />
      <ContactCtaBand />
    </>
  );
}
