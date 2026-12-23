import { LeadForm } from "@/components/forms/lead-form";
import { PageView } from "@/components/pages/page-view";
import { getStaticPage } from "@/content/registry";
import { buildMetadata } from "@/lib/seo/metadata";

const page = getStaticPage("/free-ecommerce-seo-audit/");

export const metadata = buildMetadata(page);

export default function FreeAuditPage() {
  return (
    <PageView page={page} image="audit">
      <LeadForm variant="audit" />
    </PageView>
  );
}
