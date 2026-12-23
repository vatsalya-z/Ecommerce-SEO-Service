import type { PageRecord } from "@/types/content";

/**
 * A page is eligible for search engines only when it is published, reviewed and has
 * body content. This keeps thin or templated pages (notably city pages) out of the index.
 */
export function isIndexable(page: PageRecord) {
  return (
    page.indexable &&
    page.status === "published" &&
    page.lastReviewed !== null &&
    page.sections.length > 0
  );
}
