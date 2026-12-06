import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "What services does Apex Finish Studio offer in Scottsdale?",
    a: "We provide interior detail, exterior detail, and full car detailing, plus PPF clear bra installation, multi-stage paint correction, and ceramic coating for daily drivers, luxury vehicles, and exotics.",
  },
  {
    q: "What is paint correction, and when is it needed?",
    a: "Paint correction is a multi-stage machine polishing process that removes swirl marks, light scratches, and oxidation from your clear coat. It is typically needed before ceramic coating or PPF so the finish underneath is flawless.",
  },
  {
    q: "How long do ceramic coatings last?",
    a: "A professionally applied ceramic coating forms a durable, hydrophobic layer that protects your paint for years with proper maintenance. We walk every client through care steps at pickup so the coating performs as intended.",
  },
  {
    q: "Is paint protection film (PPF) necessary for exotic cars?",
    a: "For exotics and high-end daily drivers, PPF is one of the best defenses against rock chips, road debris, and Arizona sun exposure. It preserves the factory finish and resale value, especially on high-impact panels.",
  },
  {
    q: "Do you provide on-site detailing or require drop-off?",
    a: "We operate from our studio at 7420 E Camelback Rd, Suite 110, Scottsdale, AZ 85251. Drop-off is the standard flow so your vehicle receives the full studio process. Contact us to coordinate scheduling.",
  },
];

export default function FaqAccordion() {
  return (
    <section
      id="faq-accordion"
      aria-labelledby="faq-accordion-heading"
      className="wlr-bg-studio-glow bg-[var(--background)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Common Questions
          </p>
          <h2
            id="faq-accordion-heading"
            className="mt-3 font-display text-3xl md:text-4xl tracking-tight text-white"
          >
            Explore Luxury Car Detailing Faq
          </h2>
          <p className="mt-4 max-w-2xl text-base text-muted-foreground">
            Straight answers on our services, process, scheduling, and coverage
            across Scottsdale and the Greater Phoenix Valley.
          </p>

          <div className="mt-10 border-t border-border">
            {faqs.map((faq, i) => (
              <details
                key={faq.q}
                className="group border-b border-border"
                open={i === 0}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left font-display text-base md:text-lg text-foreground transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] [&::-webkit-details-marker]:hidden">
                  <span className="text-balance">{faq.q}</span>
                  <ChevronDown
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180"
                  />
                </summary>
                <p className="pb-6 pr-8 text-base leading-relaxed text-muted-foreground">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
