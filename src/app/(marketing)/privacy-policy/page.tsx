import { PageView } from "@/components/pages/page-view";
import { getStaticPage } from "@/content/registry";
import { buildMetadata } from "@/lib/seo/metadata";

const page = getStaticPage("/privacy-policy/");

export const metadata = buildMetadata(page);

export default function PrivacyPolicyPage() {
  return <PageView page={page} />;
}
