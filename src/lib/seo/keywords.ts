import { isRoutable } from "@/content/registry";
import type { PageRecord, SearchIntent } from "@/types/content";

export interface KeywordEntry {
  keyword: string;
  role: "primary" | "secondary";
  intent: SearchIntent;
  targetUrl: string;
  related: string[];
  pageType: PageRecord["kind"];
  priority: 1 | 2 | 3;
  /** Themes only, until checked against a research tool or Search Console. */
  researchStatus: "unverified" | "verified";
  searchVolume: number | null;
  keywordDifficulty: number | null;
}

const priorityOne = [
  "/", "/services/ecommerce-seo/", "/services/ecommerce-seo-audit/", "/pricing/",
  "/platforms/shopify-seo/", "/platforms/woocommerce-seo/",
];

/** Derived from the page records, so the map cannot drift from the site. */
export function keywordMap(pages: PageRecord[]): KeywordEntry[] {
  return pages.filter(isRoutable).flatMap((page) => {
    const all = [page.primaryKeyword, ...page.secondaryKeywords];
    return all.map((keyword, i): KeywordEntry => ({
      keyword,
      role: i === 0 ? "primary" : "secondary",
      intent: page.searchIntent,
      targetUrl: page.path,
      related: all.filter((other) => other !== keyword),
      pageType: page.kind,
      priority: priorityOne.includes(page.path) ? 1 : ["service", "platform", "industry"].includes(page.kind) ? 2 : 3,
      researchStatus: "unverified",
      searchVolume: null,
      keywordDifficulty: null,
    }));
  });
}
