export type PublicationStatus =
  /** Reserved URL. Not generated; returns 404. */
  | "planned"
  /** Generated for review, always noindex and left out of the sitemap. */
  | "draft"
  /** Live. Indexable once it also has sections and a review date. */
  | "published";

export type SearchIntent = "informational" | "commercial" | "transactional" | "navigational";

export type PageKind =
  | "page"
  | "service"
  | "platform"
  | "industry"
  | "location"
  | "blog"
  | "guide"
  | "case-study";

export interface Faq {
  question: string;
  answer: string;
}

export interface ContentSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface Breadcrumb {
  name: string;
  path: string;
}

export interface PageRecord {
  kind: PageKind;
  slug: string;
  /** Root-relative URL with leading and trailing slash. */
  path: string;
  /** Short name used in navigation, cards and breadcrumbs. */
  title: string;
  h1: string;
  seoTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  searchIntent: SearchIntent;
  intro: string;
  sections: ContentSection[];
  faqs: Faq[];
  /** Service slugs. */
  relatedServices: string[];
  /** Paths of other pages. */
  relatedResources: string[];
  /** Overrides the breadcrumbs derived from `path`. */
  breadcrumbs?: Breadcrumb[];
  /** Overrides the self-referencing canonical. */
  canonicalPath?: string;
  indexable: boolean;
  status: PublicationStatus;
  /** ISO date (YYYY-MM-DD). */
  lastReviewed: string | null;
  ogImage?: string;
}

export interface ServicePage extends PageRecord {
  kind: "service";
}
export interface PlatformPage extends PageRecord {
  kind: "platform";
}
export interface IndustryPage extends PageRecord {
  kind: "industry";
}

export interface LocationPage extends PageRecord {
  kind: "location";
  locationType: "state" | "union-territory" | "city";
  /** Set for cities. */
  stateSlug?: string;
}

export interface BlogArticle extends PageRecord {
  kind: "blog";
  author: string;
  publishedAt: string;
  updatedAt?: string;
}

export interface Guide extends PageRecord {
  kind: "guide";
  publishedAt: string;
  updatedAt?: string;
}

export interface CaseStudy extends PageRecord {
  kind: "case-study";
  clientName: string;
  /** The client has approved publishing this. */
  consentConfirmed: true;
  results: { label: string; value: string; period: string }[];
}

export interface Testimonial {
  id: string;
  quote: string;
  personName: string;
  role: string;
  company: string;
  /** The person has approved publishing this. */
  consentConfirmed: true;
}

export interface PricingPlan {
  id: string;
  name: string;
  summary: string;
  /** Monthly price in INR, or null for a custom quote. */
  priceInr: number | null;
  features: string[];
  status: PublicationStatus;
}

export interface GlossaryTerm {
  slug: string;
  term: string;
  definition: string;
}
