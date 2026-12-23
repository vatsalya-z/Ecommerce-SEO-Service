import { FaqList } from "@/components/content/faq-list";
import { PageView } from "@/components/pages/page-view";
import { ComparisonTable } from "@/components/pricing/comparison-table";
import { PlanButton } from "@/components/pricing/plan-button";
import { PricingCards } from "@/components/pricing/pricing-cards";
import { JsonLd } from "@/components/schema/json-ld";
import { pricingFaqs, pricingPlans, scopeLimits } from "@/content/pricing";
import { getStaticPage } from "@/content/registry";
import { faqSchema, pricingSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo/metadata";

const page = getStaticPage("/pricing/");

export const metadata = buildMetadata(page);

export default function PricingPage() {
  return (
    <PageView page={page}>
      <JsonLd data={pricingSchema(pricingPlans)} />
      <JsonLd data={faqSchema(pricingFaqs)} />
      <section className="space-y-6">
        <h2 className="text-h2">Monthly plans</h2>
        <PricingCards />
      </section>
      <section className="space-y-5">
        <h2 className="text-h2">Compare the plans</h2>
        <ComparisonTable />
      </section>
      <section className="flex flex-col items-start gap-5 rounded-lg border border-border bg-accent-subtle p-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-xl space-y-2">
          <h2 className="text-h3">Need a different scope?</h2>
          <p className="text-sm leading-relaxed">Very large catalogues, several stores or several countries are quoted individually.</p>
        </div>
        <PlanButton plan="Custom" label="Request a custom proposal" variant="primary" className="shrink-0" />
      </section>
      <section className="max-w-3xl space-y-4">
        <h2 className="text-h2">Scope and limitations</h2>
        <ul className="list-disc space-y-2 pl-5 leading-relaxed">
          {scopeLimits.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </section>
      <section className="max-w-3xl space-y-5">
        <h2 className="text-h2">Pricing questions</h2>
        <FaqList faqs={pricingFaqs} />
      </section>
    </PageView>
  );
}
