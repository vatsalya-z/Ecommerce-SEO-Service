import { describe, expect, it } from "vitest";

import { articleBriefs } from "@/content/blogs/backlog";
import { blogCategories } from "@/content/blogs/categories";
import { clusters } from "@/content/clusters";
import { faqCategories, generalFaqs } from "@/content/faqs";
import { glossaryTerms } from "@/content/glossary";
import { guides } from "@/content/guides";
import { allPages, getPage, isRoutable } from "@/content/registry";
import { listArticles, paginate, relatedArticles } from "@/lib/content/blog";
import { keywordMap } from "@/lib/seo/keywords";
import type { BlogArticle } from "@/types/content";

const unique = (values: string[]) => new Set(values).size === values.length;
const resolves = (path: string) => {
  const page = getPage(path.split("#")[0]!);
  return Boolean(page && isRoutable(page));
};

describe("backlog", () => {
  it("holds 30 distinct briefs", () => {
    expect(articleBriefs).toHaveLength(30);
    for (const key of ["slug", "title", "primaryKeyword", "metaDescription"] as const) {
      expect(unique(articleBriefs.map((brief) => brief[key])), key).toBe(true);
    }
  });

  it("does not compete with an existing page for a keyword", () => {
    // An article written from a brief is that brief's own page, not a competitor.
    const rows = keywordMap(allPages);
    const clashes = articleBriefs.filter((brief) =>
      rows.some((row) => row.keyword === brief.primaryKeyword && row.targetUrl !== `/blog/${brief.slug}/`),
    );
    expect(clashes.map((b) => b.primaryKeyword)).toEqual([]);
  });

  it("is complete and points at real services", () => {
    for (const brief of articleBriefs) {
      expect(blogCategories).toContain(brief.category);
      expect(resolves(`/services/${brief.service}/`), brief.slug).toBe(true);
      expect(brief.metaDescription.length, brief.slug).toBeGreaterThanOrEqual(70);
      expect(brief.metaDescription.length, brief.slug).toBeLessThanOrEqual(165);
      expect(brief.references.length, brief.slug).toBeGreaterThan(0);
    }
  });
});

describe("resource content", () => {
  it("links glossary terms to real terms and pages", () => {
    const slugs = new Set(glossaryTerms.map((t) => t.slug));
    expect(glossaryTerms).toHaveLength(21);
    for (const term of glossaryTerms) {
      expect(term.related.filter((slug) => !slugs.has(slug)), term.slug).toEqual([]);
      expect(resolves(term.resource), `${term.slug} -> ${term.resource}`).toBe(true);
    }
  });

  it("answers each FAQ once, with a working link", () => {
    expect(faqCategories).toHaveLength(6);
    expect(unique(generalFaqs.map((f) => f.question))).toBe(true);
    for (const faq of generalFaqs) expect(resolves(faq.learnMore!), faq.question).toBe(true);
  });

  it("has real cluster links", () => {
    for (const cluster of clusters) {
      for (const item of [cluster.pillar, ...cluster.supporting]) {
        if (item.path) expect(resolves(item.path), item.path).toBe(true);
        if (item.briefSlug) expect(articleBriefs.some((b) => b.slug === item.briefSlug), item.briefSlug).toBe(true);
      }
    }
  });

  it("offers the requested checklist guides", () => {
    expect(guides.filter((g) => g.checklist)).toHaveLength(6);
    for (const guide of guides) expect(guide.references?.length, guide.slug).toBeGreaterThan(0);
  });
});

describe("blog listing", () => {
  const article = (slug: string, publishedAt: string, category = "Product SEO") =>
    ({ slug, publishedAt, category, status: "published", relatedServices: [] }) as unknown as BlogArticle;
  const all = [article("a", "2026-01-01"), article("b", "2026-03-01"), article("c", "2026-02-01", "Technical SEO")];

  it("orders newest first, paginates and relates by category", () => {
    expect(listArticles(all).map((a) => a.slug)).toEqual(["b", "c", "a"]);
    expect(paginate([1, 2, 3], 2, 2)).toEqual({ items: [3], page: 2, pages: 2 });
    expect(relatedArticles(all[0]!, all).map((a) => a.slug)).toEqual(["b"]);
  });

  it("hides drafts", () => {
    expect(listArticles([{ ...all[0]!, status: "draft" }])).toEqual([]);
  });
});
