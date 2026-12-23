import { titled } from "@/content/services/entry";
import type { TopicDetail } from "@/types/content";

/** Authoring shape for platform and industry pages; "Title: text" strings. */
export interface TopicEntry {
  overview: string[];
  challenges: string[];
  coverage: string[];
  technical: string[];
  content: string[];
  keywords?: string[];
  faqs: [string, string][];
  guides: string[];
  services: string[];
}

export function toTopic({ faqs, guides, services, ...entry }: TopicEntry) {
  const detail: TopicDetail = {
    ...entry,
    challenges: entry.challenges.map(titled),
    coverage: entry.coverage.map(titled),
  };
  return {
    detail,
    faqs: faqs.map(([question, answer]) => ({ question, answer })),
    relatedServices: services,
    relatedResources: guides.map((guide) => `/guides/${guide}/`),
  };
}
