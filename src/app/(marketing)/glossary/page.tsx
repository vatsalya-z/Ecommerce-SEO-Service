import { glossaryTerms } from "@/content/glossary";
import { PageView } from "@/components/pages/page-view";
import { getStaticPage } from "@/content/registry";
import { buildMetadata } from "@/lib/seo/metadata";

const page = getStaticPage("/glossary/");

export const metadata = buildMetadata(page);

export default function GlossaryPage() {
  return (
    <PageView page={page}>
      {glossaryTerms.length === 0 ? (
        <p className="text-muted-foreground">Definitions are being prepared.</p>
      ) : (
        <dl className="max-w-3xl space-y-6">
          {glossaryTerms.map((item) => (
            <div key={item.slug} id={item.slug}>
              <dt className="font-semibold">{item.term}</dt>
              <dd className="mt-1 text-muted-foreground">{item.definition}</dd>
            </div>
          ))}
        </dl>
      )}
    </PageView>
  );
}
