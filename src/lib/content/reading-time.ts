import type { PageRecord } from "@/types/content";

/** Counted from the words actually on the page, at 200 words a minute. */
export function readingMinutes(page: PageRecord) {
  const text = [
    page.intro,
    ...page.sections.flatMap((s) => [s.heading, ...s.paragraphs, ...(s.bullets ?? [])]),
    ...page.faqs.flatMap((f) => [f.question, f.answer]),
  ].join(" ");
  return Math.max(1, Math.ceil(text.split(/\s+/).length / 200));
}
