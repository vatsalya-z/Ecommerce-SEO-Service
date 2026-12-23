import { notFound } from "next/navigation";

import { BlogIndex } from "@/components/editorial/blog-index";
import { blogArticles } from "@/content/blogs";
import { getStaticPage } from "@/content/registry";
import { listArticles, paginate } from "@/lib/content/blog";
import { buildMetadata } from "@/lib/seo/metadata";

export const dynamicParams = false;

// The newest article is featured, so the pages divide the rest.
const total = () => paginate(listArticles(blogArticles).slice(1), 1).pages;

export function generateStaticParams() {
  return Array.from({ length: total() - 1 }, (_, i) => ({ number: String(i + 2) }));
}

type Props = { params: Promise<{ number: string }> };

export async function generateMetadata({ params }: Props) {
  const { number } = await params;
  const base = getStaticPage("/blog/");
  return buildMetadata({
    ...base,
    path: `/blog/page/${number}/`,
    seoTitle: `${base.seoTitle} (page ${number})`,
    metaDescription: `Page ${number}. ${base.metaDescription}`.slice(0, 160),
  });
}

export default async function Page({ params }: Props) {
  const number = Number((await params).number);
  if (!Number.isInteger(number) || number < 2 || number > total()) notFound();
  return <BlogIndex number={number} />;
}
