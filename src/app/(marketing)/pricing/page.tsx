import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { pricingPlans } from "@/content/pricing";
import { PageView } from "@/components/pages/page-view";
import { getStaticPage } from "@/content/registry";
import { buildMetadata } from "@/lib/seo/metadata";

const page = getStaticPage("/pricing/");

export const metadata = buildMetadata(page);

export default function PricingPage() {
  return (
    <PageView page={page}>
      <ul className="grid gap-4 md:grid-cols-3">
        {pricingPlans
          .filter((plan) => plan.status === "published")
          .map((plan) => (
            <li key={plan.id} className="rounded-lg border border-border p-6 shadow-card">
              <h2 className="text-h3">{plan.name}</h2>
              <p className="mt-2 text-muted-foreground">{plan.summary}</p>
              <p className="mt-4 font-semibold">
                {plan.priceInr === null ? "Custom quote" : `₹${plan.priceInr.toLocaleString("en-IN")} per month`}
              </p>
              <ul className="mt-4 list-disc space-y-1 pl-5 text-sm">
                {plan.features.map((feature) => <li key={feature}>{feature}</li>)}
              </ul>
            </li>
          ))}
      </ul>
      <Link href="/contact/" className={buttonVariants()}>Request a quote</Link>
    </PageView>
  );
}
