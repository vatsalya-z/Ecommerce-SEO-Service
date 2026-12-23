import { LinkGrid } from "@/components/content/link-grid";
import { PageView } from "@/components/pages/page-view";
import { guides } from "@/content/guides";
import { getStaticPage, isRoutable } from "@/content/registry";
import { buildMetadata } from "@/lib/seo/metadata";

const page = getStaticPage("/resources/checklists/");

export const metadata = buildMetadata(page);

export default function ChecklistsPage() {
  return (
    <PageView page={page}>
      <section className="space-y-5">
        <h2 className="text-h2">Downloadable checklists</h2>
        <LinkGrid pages={guides.filter((guide) => guide.checklist && isRoutable(guide))} />
      </section>
    </PageView>
  );
}
