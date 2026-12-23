import { LinkGrid } from "@/components/content/link-grid";
import { PageView } from "@/components/pages/page-view";
import { caseStudies } from "@/content/case-studies";
import { getStaticPage, isRoutable } from "@/content/registry";
import { buildMetadata } from "@/lib/seo/metadata";

const page = getStaticPage("/case-studies/");

export const metadata = buildMetadata(page);

export default function CaseStudiesPage() {
  return (
    <PageView page={page}>
      <LinkGrid pages={caseStudies.filter(isRoutable)} />
    </PageView>
  );
}
