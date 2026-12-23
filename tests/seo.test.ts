import { describe, expect, it } from "vitest";

import { getStaticPage } from "@/content/registry";
import { getBreadcrumbs } from "@/lib/seo/breadcrumbs";
import { buildMetadata } from "@/lib/seo/metadata";
import { absoluteUrl } from "@/lib/seo/url";
import { sitemapEntries, sitemapSegments } from "@/lib/sitemap/entries";
import { indexXml, urlsetXml } from "@/lib/sitemap/xml";
import { llmsFullText } from "@/lib/seo/llms";
import type { PageRecord } from "@/types/content";

const base = getStaticPage("/about/");
const published: PageRecord = {
  ...base,
  status: "published",
  lastReviewed: "2026-12-23",
  sections: [{ id: "a", heading: "A", paragraphs: ["Text"] }],
};

describe("seo utilities", () => {
  it("normalises URLs", () => {
    expect(absoluteUrl("about")).toBe("https://ecommerceseoservice.in/about/");
    expect(absoluteUrl("/")).toBe("https://ecommerceseoservice.in/");
    expect(absoluteUrl("/og/default.png")).toBe("https://ecommerceseoservice.in/og/default.png");
  });

  it("sets canonical and social metadata, and noindex by default", () => {
    const metadata = buildMetadata(base);
    expect(metadata.alternates?.canonical).toBe("https://ecommerceseoservice.in/about/");
    expect(metadata.robots).toMatchObject({ index: false });
    expect(metadata.openGraph).toMatchObject({ title: base.seoTitle });
  });

  it("lists only published, reviewed pages with content in the sitemap", () => {
    expect(sitemapEntries([{ ...base, status: "draft" }])).toEqual([]);
    expect(sitemapEntries([{ ...published, sections: [] }])).toEqual([]);
    expect(sitemapEntries([published])).toEqual([
      { url: "https://ecommerceseoservice.in/about/", lastModified: "2026-12-23" },
    ]);
  });

  it("segments sitemaps and lists only non-empty files in the index", () => {
    const segments = sitemapSegments([published]);
    expect(Object.keys(segments)).toContain("locations-1");
    const index = indexXml(segments);
    expect(index).toContain("/sitemaps/static.xml</loc>");
    expect(index).not.toContain("services.xml");
    expect(urlsetXml(segments.static!)).toContain("<lastmod>2026-12-23</lastmod>");
  });

  it("keeps unreviewed copy out of llms-full.txt", () => {
    expect(llmsFullText([base])).toContain("No pages have completed editorial review");
    expect(llmsFullText([published])).toContain("URL: https://ecommerceseoservice.in/about/");
  });

  it("derives breadcrumbs from the path", () => {
    const names = getBreadcrumbs(getStaticPage("/resources/tools/")).map((item) => item.name);
    expect(names).toEqual(["Home", "Resources", "Tools and Calculators"]);
  });
});
