import { PageView } from "@/components/pages/page-view";
import { getStaticPage } from "@/content/registry";
import { buildMetadata } from "@/lib/seo/metadata";

const page = getStaticPage("/resources/checklists/");

export const metadata = buildMetadata(page);

export default function ChecklistsPage() {
  return <PageView page={page} />;
}
