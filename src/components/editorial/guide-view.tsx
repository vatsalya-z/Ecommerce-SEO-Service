import { Download } from "lucide-react";

import { CtaBand } from "@/components/content/cta-band";
import { ContentSections } from "@/components/content/content-sections";
import { LinkGrid } from "@/components/content/link-grid";
import { Media } from "@/components/content/media";
import { ShareLinks } from "@/components/editorial/share-links";
import { TableOfContents } from "@/components/editorial/table-of-contents";
import { JsonLd } from "@/components/schema/json-ld";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { blogArticles } from "@/content/blogs";
import { resourceLinks, serviceLinks } from "@/content/registry";
import { listArticles } from "@/lib/content/blog";
import { readingMinutes } from "@/lib/content/reading-time";
import { pageSchemas } from "@/lib/schema";
import { getBreadcrumbs } from "@/lib/seo/breadcrumbs";
import { absoluteUrl } from "@/lib/seo/url";
import type { Guide } from "@/types/content";

export function GuideView({ guide }: { guide: Guide }) {
  const breadcrumbs = getBreadcrumbs(guide);
  const articles = listArticles(blogArticles)
    .filter((article) => article.relatedServices.some((slug) => guide.relatedServices.includes(slug)))
    .slice(0, 3);
  const related = [...articles, ...resourceLinks(guide.relatedResources)];
  const toc = [
    ...guide.sections.map((section) => ({ id: section.id, label: section.heading })),
    ...(guide.checklist ? [{ id: "checklist", label: "Checklist" }] : []),
  ];

  return (
    <>
      {pageSchemas(guide, breadcrumbs).map((schema, i) => <JsonLd key={i} data={schema} />)}
      <header className="border-b border-border bg-linear-to-b from-accent-subtle to-background py-10 sm:py-14">
        <Container className="space-y-5">
          <Breadcrumbs items={breadcrumbs} />
          <p className="text-sm font-semibold text-primary">{guide.category} {guide.checklist ? "checklist" : "guide"}</p>
          <h1 className="max-w-3xl text-h1 text-balance">{guide.h1}</h1>
          <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">{guide.intro}</p>
          {!guide.checklist && <p className="text-sm text-muted-foreground">{readingMinutes(guide)} min read</p>}
        </Container>
      </header>

      <Container className="grid grid-cols-1 gap-10 py-12 lg:grid-cols-[17rem_minmax(0,1fr)]">
        <aside><TableOfContents items={toc} /></aside>
        <div className="min-w-0 space-y-12">
          <Media id={`guide-${guide.slug}`} optional priority sizes="(min-width: 1024px) 60vw, 100vw" className="max-w-3xl rounded-lg" />
          <ContentSections sections={guide.sections} />
          {guide.checklist && (
            <section id="checklist" className="max-w-3xl space-y-4">
              <h2 className="text-h2">The checklist</h2>
              <ul className="divide-y divide-border rounded-lg border border-border">
                {guide.checklist.map((item) => (
                  <li key={item}>
                    <label className="flex min-h-12 items-start gap-3 p-4">
                      <input type="checkbox" className="mt-1 size-4 shrink-0 accent-primary" />
                      <span>{item}</span>
                    </label>
                  </li>
                ))}
              </ul>
              <p className="text-sm text-muted-foreground">Ticks are not saved. Download the list to keep a record.</p>
              <a href={`${guide.path}checklist.txt`} download={`${guide.slug}.txt`} className={buttonVariants({ variant: "outline" })}>
                <Download aria-hidden className="size-4" /> Download checklist (.txt)
              </a>
            </section>
          )}
          {guide.references && (
            <section className="max-w-3xl space-y-3">
              <h2 className="text-h3">References</h2>
              <ul className="list-disc space-y-1 pl-5 text-sm">
                {guide.references.map((item) => (
                  <li key={item.url}><a href={item.url} rel="noopener" target="_blank" className="break-words underline">{item.title}</a></li>
                ))}
              </ul>
            </section>
          )}
          <ShareLinks url={absoluteUrl(guide.path)} title={guide.title} />
        </div>
      </Container>

      <Container className="space-y-10 pb-6">
        <section className="space-y-5">
          <h2 className="text-h2">Related services</h2>
          <LinkGrid pages={serviceLinks(guide.relatedServices)} />
        </section>
        {related.length > 0 && (
          <section className="space-y-5">
            <h2 className="text-h2">Related reading</h2>
            <LinkGrid pages={related} />
          </section>
        )}
      </Container>
      <CtaBand title="Need help working through this?" text="Request a free audit and we will look at your store." />
    </>
  );
}
