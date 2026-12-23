import Link from "next/link";

import { LinkGrid } from "@/components/content/link-grid";
import { ArticleSearch } from "@/components/editorial/article-search";
import { NewsletterForm } from "@/components/editorial/newsletter-form";
import { PageView } from "@/components/pages/page-view";
import { blogArticles } from "@/content/blogs";
import { getStaticPage, resourceLinks } from "@/content/registry";
import { categorySlug, listArticles, paginate } from "@/lib/content/blog";

export function BlogIndex({ number }: { number: number }) {
  const all = listArticles(blogArticles);
  const [featured, ...latest] = all;
  const { items, pages } = paginate(latest, number);
  // Signups need somewhere to be stored.
  const newsletter = Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
  const pageHref = (n: number) => (n === 1 ? "/blog/" : `/blog/page/${n}/`);

  return (
    <PageView page={getStaticPage("/blog/")}>
      {featured ? (
        <>
          <nav aria-label="Categories" className="flex flex-wrap gap-2">
            {[...new Set(all.map((a) => a.category))].map((name) => (
              <Link key={name} href={`/blog/category/${categorySlug(name)}/`} className="rounded-md border border-border px-3 py-2 text-sm hover:border-primary">{name}</Link>
            ))}
          </nav>
          <ArticleSearch items={all.map(({ path, title, intro, category }) => ({ path, title, intro, category }))} />
          {number === 1 && (
            <section className="space-y-3 rounded-lg border border-border bg-accent-subtle p-8">
              <p className="text-sm font-semibold text-primary">Featured · {featured.category}</p>
              <h2 className="text-h2"><Link href={featured.path} className="hover:text-primary">{featured.title}</Link></h2>
              <p className="max-w-2xl leading-relaxed">{featured.intro}</p>
            </section>
          )}
          {items.length > 0 && (
            <section className="space-y-5">
              <h2 className="text-h2">Latest articles</h2>
              <LinkGrid pages={items} />
            </section>
          )}
          {pages > 1 && (
            <nav aria-label="Pagination" className="flex flex-wrap gap-2">
              {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                <Link key={n} href={pageHref(n)} aria-current={n === number ? "page" : undefined} className="flex size-11 items-center justify-center rounded-md border border-border aria-[current]:border-primary aria-[current]:font-bold">{n}</Link>
              ))}
            </nav>
          )}
        </>
      ) : (
        <section className="space-y-5">
          <h2 className="text-h2">Articles are being reviewed</h2>
          <p className="max-w-2xl">No articles have been published yet. Our guides are a good place to start.</p>
          <LinkGrid pages={resourceLinks(["/guides/", "/glossary/", "/faqs/"])} />
        </section>
      )}
      {newsletter && <NewsletterForm />}
    </PageView>
  );
}
