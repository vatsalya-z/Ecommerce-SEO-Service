import { LeadForm } from "@/components/forms/lead-form";
import { PageView } from "@/components/pages/page-view";
import { getStaticPage } from "@/content/registry";
import { buildMetadata } from "@/lib/seo/metadata";

const page = getStaticPage("/contact/");

export const metadata = buildMetadata(page);

export default function ContactPage() {
  return (
    <PageView page={page}>
      <LeadForm variant="contact" />
    </PageView>
  );
}
