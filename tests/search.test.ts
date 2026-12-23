import { describe, expect, it } from "vitest";

import { locations } from "@/content/locations";
import { allPages } from "@/content/registry";
import { isIndexable } from "@/lib/seo/indexability";
import { keywordMap } from "@/lib/seo/keywords";
import { localWordCount, locationBlockers, MIN_LOCAL_WORDS } from "@/lib/seo/location-gate";
import type { LocationPage } from "@/types/content";

const themes = `ecommerce seo services|ecommerce seo agency|ecommerce seo company|ecommerce seo expert|ecommerce seo services india|ecommerce seo packages|ecommerce seo pricing|ecommerce seo audit|product page seo|product seo services|product description seo|product title optimization|product image seo|ecommerce product optimization|ecommerce category seo|category page optimization|collection page seo|ecommerce category page seo|ecommerce technical seo|ecommerce duplicate content|ecommerce canonical tags|ecommerce pagination seo|faceted navigation seo services|ecommerce website speed optimization|ecommerce schema markup|shopify seo services|shopify seo agency|woocommerce seo services|magento seo services|bigcommerce seo services|ecommerce aeo services|ecommerce geo services|ecommerce ai seo|ai search optimization for ecommerce|ecommerce chatgpt visibility`.split("|");

describe("keyword map", () => {
  const map = keywordMap(allPages);

  it("assigns every keyword to exactly one URL", () => {
    const seen = new Map<string, string>();
    const clashes = map.filter((r) => {
      const other = seen.get(r.keyword);
      seen.set(r.keyword, r.targetUrl);
      return other !== undefined;
    });
    expect(clashes.map((r) => `${r.keyword} -> ${r.targetUrl}`)).toEqual([]);
  });

  it("covers every requested theme and invents no metrics", () => {
    const words = new Set(map.map((r) => r.keyword));
    expect(themes.filter((t) => !words.has(t))).toEqual([]);
    expect(map.every((r) => r.searchVolume === null && r.keywordDifficulty === null)).toBe(true);
  });
});

describe("location quality gate", () => {
  const surat = locations.find((l) => l.slug === "surat")!;
  const ready: LocationPage = {
    ...surat,
    status: "published",
    reviewState: "published",
    lastReviewed: "2026-12-23",
    assessment: { searchDemand: true, distinctIntent: true, localRelevance: true, usefulInformation: true, complete: true, conversionValue: true },
  };

  it("has no duplicate slugs", () => {
    expect(new Set(locations.map((l) => l.slug)).size).toBe(locations.length);
  });

  it("holds 600+ city records covering imported places without giving them pages", () => {
    const cities = locations.filter((l) => l.locationType === "city");
    expect(cities.length).toBeGreaterThanOrEqual(600);
    expect(new Set(cities.map((l) => l.h1)).size).toBe(cities.length);
    const imported = cities.filter((l) => l.geonameId && !l.research && l.status !== "planned");
    expect(imported).toEqual([]);
  });

  it("publishes nothing without review", () => {
    expect(locations.filter(isIndexable)).toEqual([]);
  });

  it("gives every researched city sources and enough local content", () => {
    for (const page of locations.filter((l) => l.research)) {
      expect(page.research!.sources.length, page.slug).toBeGreaterThan(0);
      expect(localWordCount(page), page.slug).toBeGreaterThanOrEqual(MIN_LOCAL_WORDS);
      expect(page.reviewState, page.slug).toBe("review-required");
    }
  });

  it("indexes a page only when every condition holds", () => {
    expect(isIndexable(ready)).toBe(true);
    expect(isIndexable({ ...ready, research: undefined } as LocationPage)).toBe(false);
    expect(isIndexable({ ...ready, reviewState: "approved" } as LocationPage)).toBe(false);
    expect(locationBlockers({ ...ready, assessment: { ...ready.assessment, searchDemand: false } })).toContain("assessment incomplete");
  });
});
