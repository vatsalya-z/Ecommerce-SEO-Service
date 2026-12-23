import { LayoutGrid, Package, Settings2, Store } from "lucide-react";
import Link from "next/link";

import { CtaBand } from "@/components/content/cta-band";
import { FaqList } from "@/components/content/faq-list";
import { IconCard } from "@/components/content/icon-card";
import { LinkGrid } from "@/components/content/link-grid";
import { TitledGrid } from "@/components/content/titled-grid";
import { LeadForm } from "@/components/forms/lead-form";
import { CityLinks } from "@/components/locations/city-links";
import { JsonLd } from "@/components/schema/json-ld";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { pricingPlans } from "@/content/pricing";
import { citiesInState, relatedCities } from "@/content/locations/queries";
import { getPage, resourceLinks, serviceLinks } from "@/content/registry";
import { pageSchemas } from "@/lib/schema";
import { getBreadcrumbs } from "@/lib/seo/breadcrumbs";
import type { LocationPage } from "@/types/content";

export function LocationView({ page }: { page: LocationPage }) {
  const { research, title: name } = page;
  const isCity = page.locationType === "city";
  const state = page.stateSlug ? getPage(`/locations/${page.stateSlug}/`) : undefined;
  const nearby = relatedCities(page);
  const inState = isCity ? [] : citiesInState(page.slug);
  const industries = resourceLinks((research?.industries ?? []).map((slug) => `/industries/${slug}/`));
  const breadcrumbs = getBreadcrumbs(page);
  const startingPrice = pricingPlans[0]?.priceInr;

  return (
    <>
      {pageSchemas(page, breadcrumbs).map((schema, i) => <JsonLd key={i} data={schema} />)}

      <header className="border-b border-border bg-linear-to-b from-accent-subtle to-background py-10 sm:py-16">
        <Container className="space-y-5">
          <Breadcrumbs items={breadcrumbs} />
          <h1 className="max-w-3xl text-h1 text-balance text-deep">{page.h1}</h1>
          <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">{page.intro}</p>
          {state && <p className="text-sm">In <Link href={state.path} className="font-semibold text-primary underline">{state.title}</Link></p>}
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/free-ecommerce-seo-audit/" className={buttonVariants()}>Get Free SEO Audit</Link>
            <a href="#enquiry" className={buttonVariants({ variant: "outline" })}>Request a Consultation</a>
          </div>
        </Container>
      </header>

      <Section title={`Ecommerce SEO for ${name} businesses`}>
        <p className="max-w-3xl leading-relaxed">
          We work remotely with online stores, improving how their category and product pages are found. We do not
          claim a local office in {name}; the work runs on your platform, analytics and search data.
        </p>
      </Section>

      {research && (
        <Section tone="surface" title={`Selling online from ${name}`}>
          <div className="max-w-3xl space-y-4 leading-relaxed">
            {research.context.map((text) => <p key={text}>{text}</p>)}
          </div>
          <div className="space-y-4">
            <h3 className="text-h3">Search opportunities and challenges here</h3>
            <TitledGrid items={research.opportunities} />
          </div>
          <div className="max-w-3xl space-y-2">
            <h3 className="text-h3">Where to start</h3>
            <p className="leading-relaxed">{research.startingPoint}</p>
          </div>
          <div className="text-sm text-muted-foreground">
            <h3 className="font-sans text-sm font-semibold text-foreground">Sources</h3>
            <ul className="mt-2 space-y-1">
              {research.sources.map((item) => (
                <li key={item.url}>
                  <a href={item.url} rel="noopener" target="_blank" className="break-words underline hover:text-primary">{item.title}</a>, accessed {item.accessed}
                </li>
              ))}
            </ul>
          </div>
        </Section>
      )}

      <Section title={`What we optimise for ${name} stores`}>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <li><IconCard icon={Package} title="Product SEO" text="Titles, descriptions, images and product data." href="/services/ecommerce-product-seo/" /></li>
          <li><IconCard icon={LayoutGrid} title="Category SEO" text="Range pages matched to how buyers search." href="/services/ecommerce-category-seo/" /></li>
          <li><IconCard icon={Settings2} title="Technical SEO" text="Crawling, indexing and duplicate control." href="/services/ecommerce-technical-seo/" /></li>
          <li><IconCard icon={Store} title="Shopify and WooCommerce" text="Platform-specific fixes and structure." href="/platforms/shopify-seo/" /></li>
        </ul>
        <p className="text-sm">
          Using WordPress? See <Link href="/platforms/woocommerce-seo/" className="font-semibold text-primary underline">WooCommerce SEO</Link>.
        </p>
      </Section>

      {industries.length > 0 && (
        <Section tone="surface" title={`Relevant industries for ${name}`}><LinkGrid pages={industries} /></Section>
      )}

      <Section title="How an engagement runs">
        <ol className="grid gap-4 sm:grid-cols-4">
          {["Audit your store", "Map searches to pages", "Fix and optimise", "Report and improve"].map((step, i) => (
            <li key={step} className="border-t-2 border-primary pt-3 text-sm font-semibold">{i + 1}. {step}</li>
          ))}
        </ol>
        {startingPrice && (
          <p className="text-sm">
            Plans start at ₹{startingPrice.toLocaleString("en-IN")} per month, plus taxes.{" "}
            <Link href="/pricing/" className="font-semibold text-primary underline">See pricing</Link>
          </p>
        )}
      </Section>

      {page.faqs.length > 0 && (
        <Section tone="surface" title={`Questions from ${name} sellers`}>
          <div className="max-w-3xl"><FaqList faqs={page.faqs} /></div>
        </Section>
      )}

      <Section>
        <div className="space-y-5">
          <h2 className="text-h2">Related services</h2>
          <LinkGrid pages={serviceLinks(page.relatedServices)} />
        </div>
        {inState.length > 0 && (
          <div className="space-y-5">
            <h2 className="text-h2">Cities in {name}</h2>
            <CityLinks items={inState} />
          </div>
        )}
        {nearby.length > 0 && (
          <div className="space-y-5">
            <h2 className="text-h2">{isCity ? "Related cities" : `Other ${page.region} India cities`}</h2>
            <CityLinks items={nearby.filter((city) => city.stateSlug !== page.slug)} />
          </div>
        )}
      </Section>

      {page.geonameId && (
        <Container className="pb-8 text-sm text-muted-foreground">
          Place name data from{" "}
          <a href="https://www.geonames.org/" rel="noopener" target="_blank" className="underline">GeoNames</a>,{" "}
          <a href="https://creativecommons.org/licenses/by/4.0/" rel="noopener license" target="_blank" className="underline">CC BY 4.0</a>.
        </Container>
      )}

      <Section id="enquiry" tone="surface" title={`Request an audit for your ${name} store`}>
        <div className="rounded-lg border border-border bg-background p-6 sm:p-8"><LeadForm variant="audit" /></div>
      </Section>

      <CtaBand title="Start with your store's current position" text="A free first review of visibility and technical health." />
    </>
  );
}
