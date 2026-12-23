import type { MetadataRoute } from "next";

import { isIndexable } from "@/lib/seo/indexability";
import { absoluteUrl } from "@/lib/seo/url";
import type { PageRecord } from "@/types/content";

export function sitemapEntries(pages: PageRecord[]): MetadataRoute.Sitemap {
  return pages
    .filter((page) => isIndexable(page) && (page.canonicalPath ?? page.path) === page.path)
    .map((page) => ({
      url: absoluteUrl(page.path),
      lastModified: page.lastReviewed ?? undefined,
    }));
}
