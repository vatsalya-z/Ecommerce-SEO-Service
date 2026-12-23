import { PageView } from "@/components/pages/page-view";
import { getStaticPage } from "@/content/registry";
import { buildMetadata } from "@/lib/seo/metadata";

const page = getStaticPage("/terms-and-conditions/");

export const metadata = buildMetadata(page);

export default function TermsPage() {
  return <PageView page={page} />;
}
