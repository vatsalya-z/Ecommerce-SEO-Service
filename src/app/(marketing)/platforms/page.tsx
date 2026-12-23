import { LinkGrid } from "@/components/content/link-grid";
import { PageView } from "@/components/pages/page-view";
import { platforms } from "@/content/platforms";
import { getStaticPage, isRoutable } from "@/content/registry";
import { buildMetadata } from "@/lib/seo/metadata";

const page = getStaticPage("/platforms/");

export const metadata = buildMetadata(page);

export default function PlatformsPage() {
  return (
    <PageView page={page}>
      <LinkGrid pages={platforms.filter(isRoutable)} />
    </PageView>
  );
}
