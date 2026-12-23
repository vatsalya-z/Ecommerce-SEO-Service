import { LinkGrid } from "@/components/content/link-grid";
import { PageView } from "@/components/pages/page-view";
import { industries } from "@/content/industries";
import { getStaticPage, isRoutable } from "@/content/registry";
import { buildMetadata } from "@/lib/seo/metadata";

const page = getStaticPage("/industries/");

export const metadata = buildMetadata(page);

export default function IndustriesPage() {
  return (
    <PageView page={page}>
      <LinkGrid pages={industries.filter(isRoutable)} />
    </PageView>
  );
}
