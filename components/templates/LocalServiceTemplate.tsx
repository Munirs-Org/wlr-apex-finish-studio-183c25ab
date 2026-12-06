// components/templates/LocalServiceTemplate.tsx
// Dedicated layout component for localized Service x Area pages (/local-services/<slug>).
import React from "react";
import Link from "next/link";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";

export interface LocalServiceData {
  id?: string;
  title: string;
  slug: string;
  category?: string | null;
  tags?: string[];
  featuredImageUrl?: string | null;
  content?: Record<string, unknown>;
  overview?: string[];
  features?: Array<{ title: string; description: string }>;
  process?: { headline?: string; steps: Array<{ stepNumber?: number; title: string; description: string }> };
  faqs?: Array<{ question: string; answer: string }>;
  phone?: string;
  parentService?: { title: string; href: string };
  parentArea?: { title: string; href: string };
  hero?: { headline?: string; subheadline?: string; ctaText?: string; ctaLink?: string };
  cta?: { headline?: string; description?: string; buttonText?: string; buttonLink?: string };
  seoMetadata?: { metaTitle?: string; metaDescription?: string; firstH2?: string };
  [key: string]: unknown;
}

export function LocalServiceTemplate({ data }: { data: LocalServiceData }) {
  const content = (data.content && typeof data.content === "object" ? data.content : {}) as Record<string, unknown>;
  const rawHero = (data.hero ?? content.hero ?? {}) as { headline?: string; subheadline?: string; ctaText?: string; ctaLink?: string };
  const hero = {
    headline: rawHero.headline || data.title,
    subheadline: rawHero.subheadline || (typeof content.excerpt === "string" ? content.excerpt : "") || data.seoMetadata?.metaDescription || "",
    ctaText: rawHero.ctaText || "Request a Quote",
    ctaLink: rawHero.ctaLink || "/contact",
  };
  const overview = (
    Array.isArray(data.overview) ? data.overview : Array.isArray(content.overview) ? content.overview : []
  ).filter((p): p is string => typeof p === "string" && p.trim().length > 0);
  const features = (
    Array.isArray(data.features) ? data.features : Array.isArray(content.features) ? content.features : []
  ) as Array<{ title: string; description: string }>;
  const rawProcess = (data.process ?? content.process) as
    | { headline?: string; steps?: Array<{ stepNumber?: number; title: string; description: string }> }
    | undefined;
  const processSteps = Array.isArray(rawProcess?.steps) ? rawProcess!.steps : [];
  const faqs = (
    Array.isArray(data.faqs) ? data.faqs : Array.isArray(content.faqs) ? content.faqs : []
  ) as Array<{ question: string; answer: string }>;
  const parentService = (data.parentService ?? content.parentService) as { title: string; href: string } | undefined;
  const parentArea = (data.parentArea ?? content.parentArea) as { title: string; href: string } | undefined;
  const cta = (data.cta ?? content.cta) as { headline?: string; description?: string; buttonText?: string; buttonLink?: string } | undefined;
  const phone =
    typeof data.phone === "string" && data.phone.trim()
      ? data.phone.trim()
      : typeof content.phone === "string" && content.phone.trim()
        ? content.phone.trim()
        : "";
  const safeImg =
    data.featuredImageUrl && !data.featuredImageUrl.startsWith("/api/sites/")
      ? data.featuredImageUrl
      : typeof content.featuredImageUrl === "string" && !content.featuredImageUrl.startsWith("/api/sites/")
        ? content.featuredImageUrl
        : null;
  const firstH2 = data.seoMetadata?.firstH2 || `About ${data.title}`;

  return (
    <div className="flex-1 min-h-screen bg-background text-foreground flex flex-col">
      {/* 1. Localized Hero with Parent Breadcrumbs */}
      <section className="relative py-16 sm:py-20 px-6 sm:px-12 bg-card/50 border-b border-border">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-10">
          <div className="flex-1 min-w-0 space-y-5">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-medium text-muted-foreground">
              <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
              <span>/</span>
              {parentService ? (
                <>
                  <Link href={parentService.href} className="hover:text-foreground transition-colors">{parentService.title}</Link>
                  <span>/</span>
                </>
              ) : null}
              {parentArea ? (
                <Link href={parentArea.href} className="text-primary font-semibold hover:underline">{parentArea.title}</Link>
              ) : (
                <span className="text-primary font-semibold">{data.category || "Local Coverage"}</span>
              )}
            </nav>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance leading-[1.12]">
              {hero.headline}
            </h1>
            {hero.subheadline ? (
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl">{hero.subheadline}</p>
            ) : null}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                data-open-quote={data.title}
                data-quote-mode="quote"
                className="inline-flex items-center justify-center rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 transition-opacity bg-primary text-primary-foreground hover:opacity-90 h-11 px-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                {hero.ctaText || "Request a Quote"}
              </button>
              {phone ? (
                <a
                  href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                  className="inline-flex items-center justify-center rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 transition-colors border border-border bg-background text-foreground hover:border-primary h-11 px-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  Call {phone}
                </a>
              ) : null}
            </div>
          </div>
          {safeImg ? (
            <div className="w-full max-w-md aspect-[4/3] rounded-2xl overflow-hidden border border-border shadow-xl bg-muted">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={safeImg} alt={data.title} loading="eager" decoding="sync" className="w-full h-full object-cover" />
            </div>
          ) : null}
        </div>
      </section>

      {/* 2. Split Overview + Included Scope */}
      {overview.length > 0 || features.length > 0 ? (
        <section className="py-16 px-6 sm:px-12 border-b border-border/60">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-balance">{firstH2}</h2>
              <div className="space-y-4 text-base text-muted-foreground leading-relaxed">
                {overview.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>
            {features.length > 0 ? (
              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {features.map((feat, idx) => (
                  <div key={idx} className="rounded-xl border border-border bg-card p-5 space-y-2">
                    <span className="text-xs font-mono uppercase tracking-wider text-primary">0{idx + 1}</span>
                    <h3 className="text-base font-semibold text-foreground">{feat.title}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">{feat.description}</p>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      {/* 3. Process Steps */}
      {processSteps.length > 0 ? (
        <section className="py-16 px-6 sm:px-12 bg-card/30 border-b border-border/60">
          <div className="max-w-6xl mx-auto space-y-8">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-balance">
              {rawProcess?.headline || "How Our Studio Delivers"}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {processSteps.map((st, idx) => (
                <div key={idx} className="rounded-xl border border-border bg-card p-6 space-y-2.5">
                  <span className="w-8 h-8 rounded-full bg-primary/15 text-primary font-bold text-sm flex items-center justify-center tabular-nums">
                    {st.stepNumber || idx + 1}
                  </span>
                  <h3 className="text-lg font-semibold text-foreground">{st.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{st.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* 4. Parent Service & Service Area Hub Cards + FAQs */}
      {parentService || parentArea ? (
        <section className="py-12 px-6 sm:px-12 border-b border-border/60">
          <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4">
            {parentService ? (
              <Link href={parentService.href} className="rounded-xl border border-border bg-card p-5 flex items-center justify-between gap-4 hover:border-primary transition-colors">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">Full Service Guide</span>
                  <p className="text-base font-semibold text-foreground mt-1">{parentService.title}</p>
                </div>
                <span className="text-sm font-semibold text-primary shrink-0">View →</span>
              </Link>
            ) : null}
            {parentArea ? (
              <Link href={parentArea.href} className="rounded-xl border border-border bg-card p-5 flex items-center justify-between gap-4 hover:border-primary transition-colors">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">All Local Offerings</span>
                  <p className="text-base font-semibold text-foreground mt-1">All Services in {parentArea.title}</p>
                </div>
                <span className="text-sm font-semibold text-primary shrink-0">View →</span>
              </Link>
            ) : null}
          </div>
        </section>
      ) : null}

      {faqs.length > 0 ? (
        <section className="py-16 px-6 sm:px-12 border-b border-border/60">
          <div className="max-w-4xl mx-auto space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-balance">Common Local Questions</h2>
            <div className="divide-y divide-border border-y border-border">
              {faqs.map((faq, idx) => (
                <details key={idx} className="group py-5" open={idx === 0}>
                  <summary className="cursor-pointer list-none flex items-center justify-between gap-4 text-base font-semibold text-foreground text-balance">
                    <span>{faq.question}</span>
                    <span className="text-primary text-lg leading-none shrink-0">+</span>
                  </summary>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* 5. Related Local Services */}
      <section className="py-16 px-6 sm:px-12 bg-card/30">
        <div className="max-w-6xl mx-auto space-y-8">
          <h2 className="text-2xl font-bold tracking-tight">More Local Services</h2>
          <DynamicPostFeed postTypeSlug="local-services" contextual={{ currentSlug: data.slug, tags: data.tags ?? [] }} limit={3} />
        </div>
      </section>

      {/* 6. High-Contrast Closing CTA */}
      <section className="py-16 sm:py-20 px-6 sm:px-12 bg-primary text-primary-foreground text-center">
        <div className="max-w-3xl mx-auto space-y-5">
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-balance">
            {cta?.headline || `Schedule ${data.title}`}
          </h2>
          {cta?.description ? <p className="opacity-85 max-w-xl mx-auto text-base">{cta.description}</p> : null}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              data-open-quote={data.title}
              data-quote-mode="quote"
              className="inline-flex items-center justify-center rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 transition-opacity bg-background text-foreground hover:opacity-90 h-11 px-7 shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background"
            >
              {cta?.buttonText || "Request a Quote"}
            </button>
            <Link
              href={cta?.buttonLink || "/contact"}
              className="inline-flex items-center justify-center rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 transition-colors border border-current/40 hover:bg-black/10 h-11 px-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background"
            >
              Contact Our Team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
