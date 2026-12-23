import { notFound } from "next/navigation";

import { ArticleView } from "@/components/editorial/article-view";
import { createDetailRoute } from "@/components/pages/detail-route";
import { blogArticles } from "@/content/blogs";
import { isRoutable } from "@/content/registry";

const route = createDetailRoute(blogArticles);

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = blogArticles.find((item) => item.slug === slug && isRoutable(item)) ?? notFound();
  return <ArticleView article={page} />;
}
