import { LinkGrid } from "@/components/content/link-grid";
import { PageView } from "@/components/pages/page-view";
import { guides } from "@/content/guides";
import { getStaticPage, isRoutable } from "@/content/registry";
import { buildMetadata } from "@/lib/seo/metadata";

const page = getStaticPage("/guides/");

export const metadata = buildMetadata(page);

export default function GuidesPage() {
  return (
    <PageView page={page}>
      <LinkGrid pages={guides.filter(isRoutable)} />
    </PageView>
  );
}
