import Link from "next/link";

import { PageView } from "@/components/pages/page-view";
import { glossaryTerms } from "@/content/glossary";
import { getPage, getStaticPage } from "@/content/registry";
import { buildMetadata } from "@/lib/seo/metadata";

const page = getStaticPage("/glossary/");

export const metadata = buildMetadata(page);

const terms = [...glossaryTerms].sort((a, b) => a.term.localeCompare(b.term));
const name = new Map(terms.map((item) => [item.slug, item.term]));

export default function GlossaryPage() {
  return (
    <PageView page={page}>
      <nav aria-label="Terms" className="flex flex-wrap gap-2">
        {terms.map((item) => (
          <a key={item.slug} href={`#${item.slug}`} className="rounded-md border border-border px-3 py-2 text-sm hover:border-primary">{item.term}</a>
        ))}
      </nav>
      <dl className="grid gap-5 md:grid-cols-2">
        {terms.map((item) => (
          <div key={item.slug} id={item.slug} className="space-y-3 rounded-lg border border-border p-6">
            <dt className="font-heading text-h3 font-bold">{item.term}</dt>
            <dd className="leading-relaxed">{item.definition}</dd>
            <dd className="text-sm text-muted-foreground"><span className="font-semibold">Example: </span>{item.example}</dd>
            <dd className="text-sm">
              <span className="font-semibold">Related: </span>
              {item.related.map((slug, i) => (
                <span key={slug}>{i > 0 && ", "}<a href={`#${slug}`} className="text-primary underline">{name.get(slug)}</a></span>
              ))}
            </dd>
            <dd className="text-sm">
              <Link href={item.resource} className="font-semibold text-primary underline">
                {getPage(item.resource)?.title}
              </Link>
            </dd>
          </div>
        ))}
      </dl>
    </PageView>
  );
}
