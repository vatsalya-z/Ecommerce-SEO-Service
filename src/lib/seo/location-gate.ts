import type { LocationPage } from "@/types/content";

export const MIN_LOCAL_WORDS = 220;

export function localWordCount(page: LocationPage) {
  const research = page.research;
  if (!research) return 0;
  return [
    ...research.context,
    research.startingPoint,
    ...research.opportunities.flatMap((item) => [item.title, item.text]),
    ...research.faqs.flatMap((faq) => [faq.question, faq.answer]),
  ].join(" ").split(/\s+/).length;
}

/** Everything still standing between a location page and the search index. */
export function locationBlockers(page: LocationPage): string[] {
  const blockers: string[] = [];
  if (!page.research) blockers.push("no local research");
  else {
    if (page.research.sources.length === 0) blockers.push("no sources");
    if (localWordCount(page) < MIN_LOCAL_WORDS) blockers.push("too little local content");
  }
  if (Object.values(page.assessment).includes(false)) blockers.push("assessment incomplete");
  if (page.reviewState !== "published") blockers.push(`state is ${page.reviewState}`);
  if (!page.lastReviewed) blockers.push("not reviewed");
  return blockers;
}
