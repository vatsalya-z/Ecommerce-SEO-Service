import { PageView } from "@/components/pages/page-view";
import { getStaticPage } from "@/content/registry";
import { buildMetadata } from "@/lib/seo/metadata";

const page = getStaticPage("/resources/tools/");

export const metadata = buildMetadata(page);

export default function ToolsPage() {
  return <PageView page={page} />;
}
