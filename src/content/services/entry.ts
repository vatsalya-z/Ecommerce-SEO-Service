import type { ContentSection, ServiceDetail, TitledText } from "@/types/content";

/** Authoring shape: "Title: text" strings and [question, answer] pairs. */
export interface ServiceEntry
  extends Omit<ServiceDetail, "benefits" | "deliverables" | "process" | "example"> {
  benefits: string[];
  deliverables: string[];
  process: string[];
  example: string;
  faqs: [string, string][];
  guides: string[];
  /** Page-specific sections beyond the shared layout. */
  sections?: ContentSection[];
}

export function titled(value: string): TitledText {
  const at = value.indexOf(": ");
  return { title: value.slice(0, at), text: value.slice(at + 2) };
}
