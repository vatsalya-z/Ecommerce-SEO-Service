import { LinkGrid } from "@/components/content/link-grid";
import { PageView } from "@/components/pages/page-view";
import { getStaticPage, resourceLinks } from "@/content/registry";
import { buildMetadata } from "@/lib/seo/metadata";

const page = getStaticPage("/resources/");
const sections = ["/blog/", "/guides/", "/resources/checklists/", "/glossary/", "/case-studies/", "/faqs/", "/resources/tools/"];

export const metadata = buildMetadata(page);

export default function ResourcesPage() {
  return (
    <PageView page={page}>
      <LinkGrid pages={resourceLinks(sections)} />
    </PageView>
  );
}
