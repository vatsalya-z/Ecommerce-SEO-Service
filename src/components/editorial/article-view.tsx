import { CtaBand } from "@/components/content/cta-band";
import { ContentSections } from "@/components/content/content-sections";
import { FaqList } from "@/components/content/faq-list";
import { LinkGrid } from "@/components/content/link-grid";
import { Media } from "@/components/content/media";
import { ReadingProgress } from "@/components/editorial/reading-progress";
import { ShareLinks } from "@/components/editorial/share-links";
import { TableOfContents } from "@/components/editorial/table-of-contents";
import { JsonLd } from "@/components/schema/json-ld";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { Container } from "@/components/ui/container";
import { authors } from "@/content/authors";
import { blogArticles } from "@/content/blogs";
import { resourceLinks, serviceLinks } from "@/content/registry";
import { relatedArticles } from "@/lib/content/blog";
import { readingMinutes } from "@/lib/content/reading-time";
import { pageSchemas } from "@/lib/schema";
import { getBreadcrumbs } from "@/lib/seo/breadcrumbs";
import { absoluteUrl } from "@/lib/seo/url";
import type { BlogArticle } from "@/types/content";

const date = (value: string) =>
  new Date(value).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export function ArticleView({ article }: { article: BlogArticle }) {
  const breadcrumbs = getBreadcrumbs(article);
  const author = authors.find((item) => item.slug === article.authorSlug);
  const related = relatedArticles(article, blogArticles);
  const resources = resourceLinks(article.relatedResources);
  const toc = [
    ...article.sections.map((section) => ({ id: section.id, label: section.heading })),
    ...(article.faqs.length ? [{ id: "faqs", label: "Questions" }] : []),
  ];

  return (
    <>
      <ReadingProgress />
      {pageSchemas(article, breadcrumbs).map((schema, i) => <JsonLd key={i} data={schema} />)}
      <header className="page-hero border-b border-border py-10 sm:py-14">
        <Container className="space-y-5">
          <Breadcrumbs items={breadcrumbs} />
          <p className="text-sm font-semibold text-primary">{article.category}</p>
          <h1 className="max-w-3xl text-h1 text-balance">{article.h1}</h1>
          <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">{article.intro}</p>
          <p className="text-sm text-muted-foreground">
            {author && <>By {author.name} · </>}
            {article.status === "published" ? (
              <>Published <time dateTime={article.publishedAt}>{date(article.publishedAt)}</time></>
            ) : (
              "Draft awaiting review"
            )}
            {article.lastReviewed && <> · Last reviewed <time dateTime={article.lastReviewed}>{date(article.lastReviewed)}</time></>}
            {" · "}{readingMinutes(article)} min read
          </p>
        </Container>
      </header>

      <Container className="grid grid-cols-1 gap-10 py-12 lg:grid-cols-[minmax(0,1fr)_17rem]">
        <aside className="lg:order-2"><TableOfContents items={toc} /></aside>
        <article className="min-w-0 space-y-12">
          <Media id={`blog-${article.slug}`} optional priority sizes="(min-width: 1024px) 60vw, 100vw" className="max-w-3xl rounded-lg" />
          <div className="max-w-3xl rounded-lg border border-border bg-accent-subtle p-6">
            <p className="text-sm font-semibold">Short answer</p>
            <p className="mt-2 leading-relaxed">{article.directAnswer}</p>
          </div>
          <ContentSections sections={article.sections} />
          {article.faqs.length > 0 && (
            <section id="faqs" className="max-w-3xl space-y-5">
              <h2 className="text-h2">Frequently asked questions</h2>
              <FaqList faqs={article.faqs} />
            </section>
          )}
          {article.references.length > 0 && (
            <section className="max-w-3xl space-y-3">
              <h2 className="text-h3">References</h2>
              <ul className="list-disc space-y-1 pl-5 text-sm">
                {article.references.map((item) => (
                  <li key={item.url}><a href={item.url} rel="noopener" target="_blank" className="break-words underline">{item.title}</a></li>
                ))}
              </ul>
            </section>
          )}
          {author && (
            <section className="max-w-3xl rounded-lg border border-border p-6">
              <h2 className="text-h3">About {author.name}</h2>
              <p className="mt-2 text-sm leading-relaxed">{author.biography}</p>
            </section>
          )}
          <ShareLinks url={absoluteUrl(article.path)} title={article.title} />
        </article>
      </Container>

      <Container className="space-y-10 pb-6">
        {serviceLinks(article.relatedServices).length > 0 && (
          <section className="space-y-5">
            <h2 className="text-h2">Related services</h2>
            <LinkGrid pages={serviceLinks(article.relatedServices)} />
          </section>
        )}
        {resources.length + related.length > 0 && (
          <section className="space-y-5">
            <h2 className="text-h2">Keep reading</h2>
            <LinkGrid pages={[...related, ...resources]} />
          </section>
        )}
      </Container>
      <CtaBand title="Want this checked on your store?" text="Request a free audit and tell us what you are trying to improve." />
    </>
  );
}
