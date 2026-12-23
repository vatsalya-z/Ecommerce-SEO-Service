import { locationBlockers } from "@/lib/seo/location-gate";
import type { LocationPage, PageRecord } from "@/types/content";

/**
 * A page is eligible for search engines only when it is published, reviewed and has
 * body content. Location pages must also clear the quality gate.
 */
export function isIndexable(page: PageRecord) {
  if (!page.indexable || page.status !== "published" || page.lastReviewed === null) return false;
  if (page.kind === "location") return locationBlockers(page as LocationPage).length === 0;
  return page.sections.length > 0 || "detail" in page;
}
