import { AlertCircle, ArrowRight, Check, FileSearch, LineChart } from "lucide-react";
import Link from "next/link";

import { CtaBand } from "@/components/content/cta-band";
import { FaqList } from "@/components/content/faq-list";
import { LinkGrid } from "@/components/content/link-grid";
import { TitledGrid } from "@/components/content/titled-grid";
import { Media } from "@/components/content/media";
import { LeadForm } from "@/components/forms/lead-form";
import { CityLinks } from "@/components/locations/city-links";
import { ProductVisibility } from "@/components/home/sections";
import { JsonLd } from "@/components/schema/json-ld";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { ContentSections } from "@/components/content/content-sections";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { guides } from "@/content/guides";
import { pricingPlans } from "@/content/pricing";
import { getPage, resourceLinks, serviceLinks } from "@/content/registry";
import { featuredCities } from "@/data/locations-featured";
import { pageSchemas } from "@/lib/schema";
import { getBreadcrumbs } from "@/lib/seo/breadcrumbs";
import type { PageRecord, ServicePage } from "@/types/content";

export function ServiceView({ page }: { page: ServicePage }) {
  const { detail } = page;
  const breadcrumbs = getBreadcrumbs(page);
  const gold = pricingPlans.find((plan) => plan.recommended);
  // Named resources first, then any guide that lists this service.
  const guidePaths = [...new Set([
    ...page.relatedResources,
    ...guides.filter((guide) => guide.relatedServices.includes(page.slug)).map((guide) => guide.path),
  ])].slice(0, 6);
  const platforms = ["shopify", "woocommerce", "magento", "bigcommerce", "wix-ecommerce", "custom-ecommerce", "headless-commerce"]
    .flatMap((slug): PageRecord[] => {
      const found = getPage(`/platforms/${slug}-seo/`);
      return found ? [found] : [];
    });
  const isMain = page.slug === "ecommerce-seo";

  return (
    <>
      {pageSchemas(page, breadcrumbs).map((schema, i) => <JsonLd key={i} data={schema} />)}

      <header className="border-b border-border bg-linear-to-b from-accent-subtle to-background py-10 sm:py-16">
        <Container className="space-y-8">
          <Breadcrumbs items={breadcrumbs} />
          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="space-y-5">
              <h1 className="text-h1 text-balance text-deep">{page.h1}</h1>
              <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">{page.intro}</p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link href="/free-ecommerce-seo-audit/" className={buttonVariants()}>Get Free SEO Audit</Link>
                <a href="#enquiry" className={buttonVariants({ variant: "outline" })}>Request a Consultation</a>
              </div>
            </div>
            <Media id={`service-${page.slug}`} icon={FileSearch} priority sizes="(min-width: 1024px) 40vw, 100vw" className="rounded-lg border border-border shadow-card" />
          </div>
        </Container>
      </header>

      <Section title={`What is ${detail.topic}?`}>
        <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
          <div className="space-y-4 leading-relaxed">
            {detail.what.map((text) => <p key={text}>{text}</p>)}
          </div>
          <aside className="rounded-lg border border-border bg-surface p-6">
            <h3 className="text-base">Who needs it</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{detail.audience}</p>
          </aside>
        </div>
      </Section>

      <Section tone="surface" title={isMain ? "Ecommerce SEO challenges" : "Problems it solves"}>
        <ul className="grid gap-4 sm:grid-cols-2">
          {detail.problems.map((problem) => (
            <li key={problem} className="flex gap-3 rounded-lg border border-border bg-background p-5 text-sm leading-relaxed">
              <AlertCircle aria-hidden className="size-5 shrink-0 text-primary" strokeWidth={1.75} />
              {problem}
            </li>
          ))}
        </ul>
      </Section>

      {page.sections.length > 0 && (
        <Section><ContentSections sections={page.sections} /></Section>
      )}

      <Section title="What you gain"><TitledGrid items={detail.benefits} /></Section>

      <Section tone="surface" title="What is delivered" intro="The exact scope is agreed in your proposal, based on your store and platform.">
        <TitledGrid items={detail.deliverables} />
      </Section>

      {page.slug === "ecommerce-product-seo" && <ProductVisibility />}

      <CtaBand title={`Not sure where your ${detail.topic} stands?`} text="Share your store address and we will review it and tell you what to look at first." />

      <Section title={isMain ? "Our SEO process" : "How it works"}>
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {detail.process.map((step, i) => (
            <li key={step.title} className="border-t-2 border-primary pt-4">
              <p className="text-sm font-semibold text-primary">Step {i + 1}</p>
              <h3 className="mt-1 text-base">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="surface">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-lg border border-border bg-background p-6">
            <p className="w-fit rounded-sm bg-muted px-2.5 py-1 text-xs font-semibold">Hypothetical example</p>
            <h2 className="mt-4 text-h3">{detail.example.title}</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{detail.example.text}</p>
          </div>
          <div className="rounded-lg border border-border bg-background p-6">
            <h2 className="flex items-center gap-2 text-h3"><LineChart aria-hidden className="size-5 text-primary" />How performance is measured</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {detail.measures.map((item) => (
                <li key={item} className="flex gap-2"><Check aria-hidden className="mt-0.5 size-4 shrink-0 text-success" />{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section title="Platforms supported" intro={detail.platforms}>
        <ul className="flex flex-wrap gap-3">
          {platforms.map((platform) => (
            <li key={platform.path}>
              <Link href={platform.path} className="flex min-h-11 items-center rounded-md border border-border px-4 text-sm font-medium hover:border-primary hover:text-primary">
                {platform.title}
              </Link>
            </li>
          ))}
        </ul>
        {isMain && (
          <div className="space-y-4">
            <h2 className="text-h2">Industries we serve</h2>
            <p className="max-w-2xl text-muted-foreground">
              Search behaviour differs by category, so the plan does too. See our approach for{" "}
              <Link href="/industries/" className="font-semibold text-primary underline">each ecommerce industry</Link>.
            </p>
          </div>
        )}
      </Section>

      <Section tone="surface" title="Frequently asked questions">
        <div className="max-w-3xl rounded-lg bg-background"><FaqList faqs={page.faqs} /></div>
      </Section>

      <Section>
        <div className="space-y-5">
          <h2 className="text-h2">Related services</h2>
          <LinkGrid pages={serviceLinks(page.relatedServices)} />
        </div>
        <div className="space-y-5">
          <h2 className="text-h2">Related guides</h2>
          <LinkGrid pages={resourceLinks(guidePaths)} />
        </div>
        {gold && (
          <p className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-lg border border-border p-5 text-sm">
            <span>Plans start at ₹{pricingPlans[0]?.priceInr?.toLocaleString("en-IN")} per month, plus taxes.</span>
            <Link href="/pricing/" className="flex items-center gap-1 font-semibold text-primary">
              Compare pricing plans <ArrowRight aria-hidden className="size-4" />
            </Link>
          </p>
        )}
      </Section>

      <Section title="Where we work" intro="Delivered remotely to online stores across India and abroad.">
        <CityLinks items={featuredCities.slice(0, 6).flatMap((slug) => getPage(`/locations/${slug}/`) ?? [])} />
        <p><Link href="/locations/" className="text-sm font-semibold text-primary underline">All locations</Link></p>
      </Section>

      <Section id="enquiry" tone="surface" title="How to get started" intro={`Tell us about your store. We reply to discuss ${detail.topic}, what it would involve and whether it is the right place to begin.`}>
        <div className="rounded-lg border border-border bg-background p-6 sm:p-8">
          <LeadForm variant="contact" defaultMessage={`I would like to discuss ${page.title}.`} />
        </div>
      </Section>

      <CtaBand title="Start with a clear picture of your store" text="A free review of your visibility, technical health and best opportunities." />
    </>
  );
}
