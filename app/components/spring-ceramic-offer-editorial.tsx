import Link from "next/link";

const faqs = [
  {
    q: "How long does the full package take?",
    a: "Most vehicles need two to three days in the bay: correction on day one and two, coating application and cure to follow. We confirm your exact schedule at booking.",
  },
  {
    q: "Is the 5-year warranty real paperwork?",
    a: "Yes. Your coating is registered with a written 5-year performance warranty tied to your vehicle's VIN, with annual inspection checkpoints.",
  },
  {
    q: "Do you need my car for the whole duration?",
    a: "The car stays with us through cure so the coating hardens undisturbed. We can arrange a loaner conversation at your reservation call.",
  },
  {
    q: "What if my paint is heavily swirled?",
    a: "That's exactly what the three-stage correction exists for. The pre-coat inspection tells us how much clearcoat is available and how far we can safely go.",
  },
  {
    q: "How do I wash the car afterward?",
    a: "pH-neutral soap, two buckets, and a microfiber dry. You leave with a care kit and a printed schedule, and the coating makes each wash faster.",
  },
  {
    q: "Why is this a limited spring offer?",
    a: "Cure conditions in spring are ideal and bay time is finite. We cap the number of packages each season so quality never gets rushed.",
  },
];

export default function SpringCeramicOfferEditorial() {
  return (
    <section id="faq" className="bg-[var(--background)]">
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-28">
        <p className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--primary)]">
          // Straight Answers
        </p>
        <h2 className="mt-4 max-w-[18ch] font-display text-3xl font-semibold leading-[1.1] tracking-[-0.02em] text-[var(--foreground)] sm:text-4xl">
          Questions, Answered
        </h2>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {faqs.map((faq) => (
            <article
              key={faq.q}
              className="overflow-hidden rounded-[14px] border border-[var(--border)] bg-[var(--surface-alt)] p-6"
            >
              <h3 className="font-display text-base font-semibold leading-snug text-[var(--foreground)]">
                {faq.q}
              </h3>
              <p className="mt-3 text-sm leading-[1.55] text-[var(--muted-foreground)]">
                {faq.a}
              </p>
            </article>
          ))}
        </div>
        <p className="mt-8 text-sm text-[var(--muted-foreground)]">
          Still deciding?{" "}
          <Link
            href="/contact"
            className="text-[var(--primary)] underline-offset-4 hover:underline"
          >
            Send us your questions
          </Link>{" "}
          or browse all{" "}
          <Link
            href="/services"
            className="text-[var(--primary)] underline-offset-4 hover:underline"
          >
            detailing services
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
