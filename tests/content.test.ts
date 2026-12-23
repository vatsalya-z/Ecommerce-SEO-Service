import { guides } from "@/content/guides";
import { industries } from "@/content/industries";
import { platforms } from "@/content/platforms";
import { describe, expect, it } from "vitest";

import { imageAssets } from "@/content/images";
import { allPages, getPage } from "@/content/registry";
import { services } from "@/content/services";
import { footerColumns, legalLinks } from "@/components/layout/site-footer";
import { menus } from "@/components/layout/menus";
import { topLinks } from "@/data/navigation";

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
      ...topLinks.map((item) => item.path),
      ...menus.flatMap((menu) => [menu.path, ...menu.groups.flatMap((g) => g.links.map((l) => l.path))]),
      ...[...footerColumns.flatMap((column) => column.links), ...legalLinks].map((link) => link.path),
    ];
    const broken = targets.filter((path) => (getPage(path)?.status ?? "planned") === "planned");
    expect([...new Set(broken)]).toEqual([]);
  });

  it("requires review and unique body copy before a page is published", () => {
    const published = allPages.filter((page) => page.status === "published" && page.kind !== "location");
    for (const page of published) {
      expect(page.lastReviewed, page.path).not.toBeNull();
      const words = JSON.stringify([page.sections, "detail" in page ? page.detail : null]);
      expect(words.split(/\s+/).length, page.path).toBeGreaterThan(250);
    }
    const bodies = published.map((page) => JSON.stringify([page.sections, "detail" in page ? page.detail : null]));
    expect(duplicates(bodies)).toEqual([]);
  });

  it("gives every service complete, distinct content", () => {
    for (const { slug, detail, faqs, sections, relatedResources } of services) {
      expect(detail.deliverables.length, slug).toBeGreaterThanOrEqual(5);
      expect(detail.problems.length, slug).toBeGreaterThanOrEqual(3);
      expect(faqs.length, slug).toBeGreaterThanOrEqual(3);
      expect(relatedResources.length, slug).toBeGreaterThanOrEqual(1);
      expect(JSON.stringify([detail, faqs, sections]).split(/\s+/).length, slug).toBeGreaterThan(300);
    }
    const copy = services.flatMap(({ detail, faqs }) => [
      ...detail.what, ...detail.problems, detail.audience, detail.platforms, detail.example.text,
      ...[...detail.benefits, ...detail.deliverables, ...detail.process].map((item) => item.text),
      ...faqs.map((faq) => faq.answer),
    ]);
    expect(duplicates(copy)).toEqual([]);
  });

  it("describes every planned image", () => {
    expect(duplicates(imageAssets.map((image) => image.file))).toEqual([]);
    expect(imageAssets.every((image) => image.alt.length > 10)).toBe(true);
  });

  it("has a slot for every page that shows a picture", () => {
    const ids = new Set(imageAssets.map((image) => image.id));
    const wanted = [
      ...services.map((p) => `service-${p.slug}`),
      ...platforms.map((p) => `platform-${p.slug}`),
      ...industries.map((p) => `industry-${p.slug.replace(/-ecommerce-seo$/, "")}`),
      ...guides.map((p) => `guide-${p.slug}`),
      "home-hero", "about", "process", "audit", "contact",
    ];
    expect(wanted.filter((id) => !ids.has(id))).toEqual([]);
  });
});
