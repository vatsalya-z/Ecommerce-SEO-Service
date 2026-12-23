import { isRoutable } from "@/content/registry";
import type { BlogArticle } from "@/types/content";

export const POSTS_PER_PAGE = 9;

export const categorySlug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export function listArticles(articles: BlogArticle[]) {
  return articles
    .filter((article) => isRoutable(article) && article.status === "published")
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function paginate<T>(items: T[], page: number, size = POSTS_PER_PAGE) {
  return { items: items.slice((page - 1) * size, page * size), page, pages: Math.max(1, Math.ceil(items.length / size)) };
}

/** Same category first, then shared services, newest first. */
export function relatedArticles(article: BlogArticle, all: BlogArticle[], limit = 3) {
  const score = (other: BlogArticle) =>
    (other.category === article.category ? 2 : 0) +
    other.relatedServices.filter((slug) => article.relatedServices.includes(slug)).length;
  return listArticles(all)
    .filter((other) => other.slug !== article.slug && score(other) > 0)
    .sort((a, b) => score(b) - score(a))
    .slice(0, limit);
}
