import { isIndexable } from "@/lib/seo/indexability";
import { absoluteUrl } from "@/lib/seo/url";
import type { PageKind, PageRecord } from "@/types/content";

export interface SitemapEntry {
  url: string;
  /** The content review date, so it changes only when the content does. */
  lastModified: string | undefined;
}

export function sitemapEntries(pages: PageRecord[]): SitemapEntry[] {
  return pages
    .filter((page) => isIndexable(page) && (page.canonicalPath ?? page.path) === page.path)
    .map((page) => ({ url: absoluteUrl(page.path), lastModified: page.lastReviewed ?? undefined }));
}

/** Well under the protocol limit of 50,000 URLs per file. */
export const LOCATIONS_PER_FILE = 500;

const segmentKinds: [string, PageKind][] = [
  ["static", "page"], ["services", "service"], ["platforms", "platform"], ["industries", "industry"],
  ["locations", "location"], ["blogs", "blog"], ["guides", "guide"], ["case-studies", "case-study"],
];

export function sitemapSegments(pages: PageRecord[]): Record<string, SitemapEntry[]> {
  const segments: Record<string, SitemapEntry[]> = {};
  for (const [name, kind] of segmentKinds) {
    const entries = sitemapEntries(pages.filter((page) => page.kind === kind));
    if (name !== "locations") {
      segments[name] = entries;
      continue;
    }
    const files = Math.max(1, Math.ceil(entries.length / LOCATIONS_PER_FILE));
    for (let i = 0; i < files; i++) {
      segments[`locations-${i + 1}`] = entries.slice(i * LOCATIONS_PER_FILE, (i + 1) * LOCATIONS_PER_FILE);
    }
  }
  return segments;
}
