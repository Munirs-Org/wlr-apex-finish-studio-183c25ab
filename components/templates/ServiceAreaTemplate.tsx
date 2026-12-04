// components/templates/ServiceAreaTemplate.tsx
// Canonical shared layout component for Service Area post type.
import React from "react";
import Link from "next/link";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";

export interface ServiceAreaData {
  id?: string;
  title: string;
  slug: string;
  category?: string | null;
  tags?: string[];
  featuredImageUrl?: string | null;
  hero?: {
    headline: string;
    subheadline?: string;
    ctaText?: string;
    ctaLink?: string;
  };
  features?: Array<{ title: string; description: string; icon?: string }>;
  process?: {
    headline?: string;
    steps: Array<{ stepNumber: number; title: string; description: string }>;
  };
  faqs?: Array<{ question: string; answer: string }>;
  cta?: {
    headline: string;
    description?: string;
    buttonText: string;
    buttonLink: string;
  };
  [key: string]: unknown;
}



export function ServiceAreaTemplate({ data }: { data: ServiceAreaData }) {
  const hero = data.hero ?? {
    headline: data.title,
    subheadline: "",
    ctaText: "Learn More",
    ctaLink: "/contact",
  };

  return (
    <div className="flex-1 min-h-screen bg-background text-foreground flex flex-col">


      {/* Hero Section */}
      <section className="relative py-20 px-6 sm:px-12 bg-muted/30 border-b border-border">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-6">
            {data.category && (
              <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-primary/10 text-primary">
                {data.category}
              </span>
            )}
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-balance">
              {hero.headline}
            </h1>
            {hero.subheadline && (
              <p className="text-lg text-muted-foreground leading-relaxed">
                {hero.subheadline}
              </p>
            )}
            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                href={hero.ctaLink || "#contact"}
                className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-8"
              >
                {hero.ctaText || "Get Started"}
              </Link>
            </div>
          </div>
          {data.featuredImageUrl && (
            <div className="flex-1 w-full max-w-md aspect-video sm:aspect-square relative rounded-xl overflow-hidden shadow-xl border border-border">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={data.featuredImageUrl}
                alt={data.title}
                className="w-full h-full object-cover"
                loading="eager"
              />
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      {data.features && data.features.length > 0 && (
        <section className="py-20 px-6 sm:px-12">
          <div className="max-w-5xl mx-auto space-y-12">
            <div className="text-center space-y-4">
              <h2 className="text-3xl font-bold tracking-tight">Key Features & Offerings</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Discover what sets our {data.title.toLowerCase()} service apart.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {data.features.map((feat, idx) => (
                <div key={idx} className="p-6 rounded-lg border border-border bg-card space-y-3">
                  <h3 className="text-xl font-semibold">{feat.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feat.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Dynamic Process Steps (if present) */}
      {data.process && data.process.steps && data.process.steps.length > 0 && (
        <section className="py-20 px-6 sm:px-12 bg-muted/20 border-y border-border">
          <div className="max-w-5xl mx-auto space-y-12">
            <h2 className="text-3xl font-bold text-center tracking-tight">
              {data.process.headline || "Our Step-by-Step Process"}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              {data.process.steps.map((st, idx) => (
                <div key={idx} className="relative p-6 rounded-xl border border-border bg-card space-y-3">
                  <span className="w-8 h-8 rounded-full bg-primary/10 text-primary font-bold text-sm flex items-center justify-center">
                    {st.stepNumber || idx + 1}
                  </span>
                  <h3 className="font-semibold text-lg">{st.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{st.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}



      {/* FAQs Section */}
      {data.faqs && data.faqs.length > 0 && (
        <section className="py-20 px-6 sm:px-12">
          <div className="max-w-4xl mx-auto space-y-10">
            <div className="text-center space-y-3">
              <h2 className="text-3xl font-bold tracking-tight">Frequently Asked Questions</h2>
              <p className="text-muted-foreground">Answers to common inquiries regarding our {data.title.toLowerCase()}.</p>
            </div>
            <div className="divide-y divide-border border-y border-border">
              {data.faqs.map((faq, idx) => (
                <div key={idx} className="py-6 space-y-2">
                  <h3 className="text-lg font-semibold text-balance">{faq.question}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Sibling Feed (Mode B Contextual Auto-Match) */}
      <section className="py-20 px-6 sm:px-12 bg-muted/30 border-t border-border">
        <div className="max-w-5xl mx-auto space-y-10">
          <h2 className="text-2xl font-bold tracking-tight">Related Service Areas</h2>
          <DynamicPostFeed
            postTypeSlug="service-areas"
            contextual={{
              category: data.category ?? undefined,
              tags: data.tags ?? [],
              currentSlug: data.slug,
            }}
            limit={3}
          />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 sm:px-12 bg-primary text-primary-foreground text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            {data.cta?.headline || "Learn more about " + data.title}
          </h2>
          {data.cta?.description ? (
            <p className="text-primary-foreground/80 max-w-xl mx-auto text-base">
              {data.cta.description}
            </p>
          ) : null}
          <div className="pt-4">
            <Link
              href={data.cta?.buttonLink || "/contact"}
              className="inline-flex items-center justify-center rounded-md text-sm font-semibold transition-colors bg-background text-foreground hover:bg-background/90 h-12 px-8 shadow-lg"
            >
              {data.cta?.buttonText || "Contact Us"}
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
