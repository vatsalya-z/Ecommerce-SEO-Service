import { describe, expect, it } from "vitest";

import { imageAssets } from "@/content/images";
import { allPages, getPage } from "@/content/registry";
import { footerNav, primaryNav } from "@/data/navigation";

const duplicates = (values: string[]) => values.filter((v, i) => values.indexOf(v) !== i);

describe("content integrity", () => {
  it.each(["path", "h1", "seoTitle", "metaDescription", "primaryKeyword"] as const)(
    "has a unique %s on every page",
    (field) => expect(duplicates(allPages.map((page) => page[field]))).toEqual([]),
  );

  it("uses lowercase hyphenated paths with a trailing slash", () => {
    const bad = allPages.filter((page) => !/^\/(?:[a-z0-9]+(?:-[a-z0-9]+)*\/)*$/.test(page.path));
    expect(bad.map((page) => page.path)).toEqual([]);
  });

  it("keeps titles and descriptions within search snippet lengths", () => {
    const bad = allPages.filter(
      (page) =>
        page.seoTitle.length < 20 || page.seoTitle.length > 65 ||
        page.metaDescription.length < 70 || page.metaDescription.length > 165,
    );
    expect(bad.map((p) => [p.path, p.seoTitle.length, p.metaDescription.length])).toEqual([]);
  });

  it("only links to pages that exist and are generated", () => {
    const targets = [
      ...allPages.flatMap((page) => [
        ...page.relatedServices.map((slug) => `/services/${slug}/`),
        ...page.relatedResources,
      ]),
      ...primaryNav.map((item) => item.path),
      ...footerNav.flatMap((group) => [...group.paths]),
    ];
    const broken = targets.filter((path) => (getPage(path)?.status ?? "planned") === "planned");
    expect([...new Set(broken)]).toEqual([]);
  });

  it("requires review and unique body copy before a page is published", () => {
    const published = allPages.filter((page) => page.status === "published");
    for (const page of published) {
      expect(page.lastReviewed, page.path).not.toBeNull();
      const words = page.sections.flatMap((s) => [...s.paragraphs, ...(s.bullets ?? [])]).join(" ");
      expect(words.split(/\s+/).length, page.path).toBeGreaterThan(250);
    }
    const bodies = published.map((page) => JSON.stringify(page.sections));
    expect(duplicates(bodies)).toEqual([]);
  });

  it("describes every planned image", () => {
    expect(duplicates(imageAssets.map((image) => image.src))).toEqual([]);
    expect(imageAssets.every((image) => image.alt.length > 10)).toBe(true);
  });
});
