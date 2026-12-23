import type { PageRecord } from "@/types/content";

type Defaulted =
  | "path"
  | "h1"
  | "secondaryKeywords"
  | "searchIntent"
  | "sections"
  | "faqs"
  | "relatedServices"
  | "relatedResources"
  | "indexable"
  | "status"
  | "lastReviewed";

export type PageInput<T extends PageRecord> = Omit<T, Defaulted | "kind"> &
  Partial<Pick<T, Defaulted>>;

const basePath: Record<PageRecord["kind"], string> = {
  page: "",
  service: "/services",
  platform: "/platforms",
  industry: "/industries",
  location: "/locations",
  blog: "/blog",
  guide: "/guides",
  "case-study": "/case-studies",
};

/** Fills the shared defaults. New records are drafts until someone publishes them. */
export function definePage<T extends PageRecord>(kind: T["kind"], input: PageInput<T>): T {
  return {
    kind,
    path: input.slug ? `${basePath[kind]}/${input.slug}/` : "/",
    h1: input.title,
    secondaryKeywords: [],
    searchIntent: "commercial",
    sections: [],
    faqs: [],
    relatedServices: [],
    relatedResources: [],
    indexable: true,
    status: "draft",
    lastReviewed: null,
    ...input,
  } as unknown as T;
}
