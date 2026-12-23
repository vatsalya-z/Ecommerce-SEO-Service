import { notFound } from "next/navigation";

import { LinkGrid } from "@/components/content/link-grid";
import { PageView } from "@/components/pages/page-view";
import { blogArticles } from "@/content/blogs";
import { blogCategories } from "@/content/blogs/categories";
import { getStaticPage } from "@/content/registry";
import { categorySlug, listArticles } from "@/lib/content/blog";
import { buildMetadata } from "@/lib/seo/metadata";

export const dynamicParams = false;

// A category gets a page only once it has a published article.
const live = () => blogCategories.filter((name) => listArticles(blogArticles).some((a) => a.category === name));

export function generateStaticParams() {
  return live().map((name) => ({ category: categorySlug(name) }));
}

type Props = { params: Promise<{ category: string }> };

async function resolve({ params }: Props) {
  const { category } = await params;
  const name = live().find((item) => categorySlug(item) === category) ?? notFound();
  const base = getStaticPage("/blog/");
  return {
    name,
    page: {
      ...base,
      path: `/blog/category/${category}/`,
      title: name,
      h1: `${name} articles`,
      intro: `Our articles about ${name}.`,
      seoTitle: `${name} Articles`,
      metaDescription: `Articles about ${name} for online stores, from Ecommerce SEO Service.`,
      sections: [],
    },
  };
}

export async function generateMetadata(props: Props) {
  return buildMetadata((await resolve(props)).page);
}

export default async function Page(props: Props) {
  const { name, page } = await resolve(props);
  return (
    <PageView page={page}>
      <LinkGrid pages={listArticles(blogArticles).filter((a) => a.category === name)} />
    </PageView>
  );
}
