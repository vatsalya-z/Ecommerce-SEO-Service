import { LinkGrid } from "@/components/content/link-grid";
import { PageView } from "@/components/pages/page-view";
import { JsonLd } from "@/components/schema/json-ld";
import { getStaticPage, serviceLinks } from "@/content/registry";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo/metadata";

const page = getStaticPage("/");
const featured = [
  "ecommerce-seo", "ecommerce-seo-audit", "ecommerce-technical-seo",
  "ecommerce-category-seo", "ecommerce-product-seo", "ecommerce-geo",
];

export const metadata = buildMetadata(page);

export default function HomePage() {
  return (
    <PageView page={page}>
      <JsonLd data={organizationSchema()} />
      <JsonLd data={websiteSchema()} />
      <section className="space-y-5">
        <h2 className="text-h2">Core services</h2>
        <LinkGrid pages={serviceLinks(featured)} />
      </section>
    </PageView>
  );
}
