import { Check, Monitor, Shirt } from "lucide-react";
import Link from "next/link";

import { CtaBand } from "@/components/content/cta-band";
import { FaqList } from "@/components/content/faq-list";
import { LinkGrid } from "@/components/content/link-grid";
import { Media } from "@/components/content/media";
import { TitledGrid } from "@/components/content/titled-grid";
import { LeadForm } from "@/components/forms/lead-form";
import { JsonLd } from "@/components/schema/json-ld";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { resourceLinks, serviceLinks } from "@/content/registry";
import { pageSchemas } from "@/lib/schema";
import { getBreadcrumbs } from "@/lib/seo/breadcrumbs";
import type { IndustryPage, PlatformPage } from "@/types/content";

function CheckList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-lg border border-border bg-background p-6">
      <h2 className="text-h3">{title}</h2>
      <ul className="mt-4 space-y-2.5 text-sm leading-relaxed">
        {items.map((item) => (
          <li key={item} className="flex gap-2"><Check aria-hidden className="mt-1 size-4 shrink-0 text-success" />{item}</li>
        ))}
      </ul>
    </div>
  );
}

/** Platform and industry landing pages. Headings are built from each page's own name. */
export function TopicView({ page }: { page: PlatformPage | IndustryPage }) {
  const { detail, title } = page;
  const isPlatform = page.kind === "platform";
  const subject = title.replace(/ SEO$/, "");
  const breadcrumbs = getBreadcrumbs(page);
  const imageId = isPlatform ? `platform-${page.slug}` : `industry-${page.slug.replace(/-ecommerce-seo$/, "")}`;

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
            <Media id={imageId} icon={isPlatform ? Monitor : Shirt} priority sizes="(min-width: 1024px) 40vw, 100vw" className="rounded-lg border border-border shadow-card" />
          </div>
        </Container>
      </header>

      <Section title={isPlatform ? `How SEO works on ${subject}` : `How people search in ${subject.toLowerCase()}`}>
        <div className="max-w-3xl space-y-4 leading-relaxed">
          {detail.overview.map((text) => <p key={text}>{text}</p>)}
        </div>
        {detail.keywords && (
          <div className="space-y-3">
            <h3 className="text-base">Example searches</h3>
            <ul className="flex flex-wrap gap-2">
              {detail.keywords.map((keyword) => <li key={keyword} className="rounded-md border border-border bg-surface px-3 py-2 text-sm">{keyword}</li>)}
            </ul>
            <p className="text-sm text-muted-foreground">Examples of search types, not measured volumes.</p>
          </div>
        )}
      </Section>

      <Section tone="surface" title={`${subject} SEO challenges`}><TitledGrid items={detail.challenges} /></Section>

      <Section title={isPlatform ? `What our ${subject} SEO work covers` : `Our strategy for ${subject.toLowerCase()} stores`}>
        <TitledGrid items={detail.coverage} />
      </Section>

      <CtaBand title={`Is your ${isPlatform ? subject.replace(" Ecommerce", "") : subject.toLowerCase().replace(" ecommerce", "")} store being found?`} text="Send us the address and we will tell you what we would look at first." />

      <Section tone="surface">
        <div className="grid gap-6 lg:grid-cols-2">
          <CheckList title="Technical requirements" items={detail.technical} />
          <CheckList title="Content opportunities" items={detail.content} />
        </div>
      </Section>

      <Section title={`${title} questions`}>
        <div className="max-w-3xl"><FaqList faqs={page.faqs} /></div>
      </Section>

      <Section tone="surface">
        <div className="space-y-5">
          <h2 className="text-h2">Related services</h2>
          <LinkGrid pages={serviceLinks(page.relatedServices)} />
        </div>
        <div className="space-y-5">
          <h2 className="text-h2">Related guides</h2>
          <LinkGrid pages={resourceLinks(page.relatedResources)} />
        </div>
      </Section>

      <Section id="enquiry" title="Request an audit" intro={`Tell us about your store and we will discuss ${title}.`}>
        <div className="rounded-lg border border-border bg-background p-6 sm:p-8">
          <LeadForm variant="audit" defaultMessage={`I would like to discuss ${title}.`} />
        </div>
      </Section>
    </>
  );
}
