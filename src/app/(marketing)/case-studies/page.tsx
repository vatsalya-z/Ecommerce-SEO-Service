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
      {caseStudies.some(isRoutable) ? (
        <LinkGrid pages={caseStudies.filter(isRoutable)} />
      ) : (
        <section className="max-w-3xl space-y-4">
          <h2 className="text-h2">No case studies are published yet</h2>
          <p className="leading-relaxed">We publish a case study only with the client&apos;s permission and evidence for every figure. Each one will set out:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>The business challenge and starting situation</li>
            <li>The strategy and the work performed</li>
            <li>The measurement period, results and supporting evidence</li>
            <li>Limitations and lessons learned</li>
          </ul>
        </section>
      )}
    </PageView>
  );
}
