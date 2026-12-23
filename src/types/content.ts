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
  /** Path of the page that covers the subject in depth. */
  learnMore?: string;
}

export interface ContentSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: { head: string[]; rows: string[][] };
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

export interface TitledText {
  title: string;
  text: string;
}

export interface ServiceDetail {
  /** How the service reads mid-sentence, e.g. "product page SEO". */
  topic: string;
  /** Art direction and alt text for the page photograph. */
  photo: { alt: string; prompt: string };
  /** Direct explanation of the service. */
  what: string[];
  audience: string;
  problems: string[];
  benefits: TitledText[];
  deliverables: TitledText[];
  process: TitledText[];
  /** Always presented as hypothetical. */
  example: TitledText;
  platforms: string;
  measures: string[];
}

export interface ServicePage extends PageRecord {
  kind: "service";
  detail: ServiceDetail;
}
export interface TopicDetail {
  overview: string[];
  challenges: TitledText[];
  coverage: TitledText[];
  technical: string[];
  content: string[];
  keywords?: string[];
}

export interface PlatformPage extends PageRecord {
  kind: "platform";
  detail: TopicDetail;
}
export interface IndustryPage extends PageRecord {
  kind: "industry";
  detail: TopicDetail;
}

export type ReviewState = "draft" | "review-required" | "approved" | "published" | "noindex";

export type Region = "North" | "South" | "East" | "West" | "Central" | "Northeast";

export interface Source {
  title: string;
  url: string;
  accessed: string;
}

/** The six questions a reviewer answers before a location page may be indexed. */
export interface CityAssessment {
  searchDemand: boolean;
  distinctIntent: boolean;
  localRelevance: boolean;
  usefulInformation: boolean;
  complete: boolean;
  conversionValue: boolean;
}

export interface CityResearch {
  /** Short description of the local product economy, used in the hero and metadata. */
  focus: string;
  /** Facts about the place. Every claim must be supported by `sources`. */
  context: string[];
  /** Suggested first steps. Advice, not a claim about the place. */
  startingPoint: string;
  /** What that means for an online store's search work. */
  opportunities: TitledText[];
  /** Industry page slugs. */
  industries: string[];
  faqs: Faq[];
  sources: Source[];
}

export interface LocationPage extends PageRecord {
  research?: CityResearch;
  reviewState: ReviewState;
  assessment: CityAssessment;
  region: Region;
  /** Overlapping urban area, so near-duplicate markets are visible. */
  metroArea?: string;
  kind: "location";
  locationType: "state" | "union-territory" | "city";
  /** Set for cities. */
  stateSlug?: string;
  /** Set for records imported from GeoNames, which must be credited where shown. */
  geonameId?: number;
}

export interface BlogArticle extends PageRecord {
  kind: "blog";
  category: string;
  /** Answers the article's main question in two or three sentences. */
  directAnswer: string;
  references: { title: string; url: string }[];
  /** Slug in content/authors. Omitted until a real author is verified. */
  authorSlug?: string;
  publishedAt: string;
  updatedAt?: string;
}

export interface Guide extends PageRecord {
  kind: "guide";
  category: string;
  references?: { title: string; url: string }[];
  /** Offered as tickable items and as a text download. */
  checklist?: string[];
  /** Set when the guide is actually published. */
  publishedAt?: string;
  updatedAt?: string;
}

export interface CaseStudy extends PageRecord {
  kind: "case-study";
  /** Name and website appear only when the client has authorised them. */
  clientName?: string;
  clientWebsite?: string;
  industry: string;
  challenge: string;
  startingPoint: string;
  strategy: string[];
  workPerformed: string[];
  measurementPeriod: string;
  results: { label: string; value: string; evidence: string }[];
  limitations: string[];
  lessons: string[];
  /** The client has approved publishing this. */
  consentConfirmed: true;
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
  recommended?: boolean;
  /** Lead-in such as "Everything in Silver, plus:". */
  includes?: string;
  status: PublicationStatus;
}

export interface GlossaryTerm {
  slug: string;
  term: string;
  definition: string;
  example: string;
  /** Slugs of other terms. */
  related: string[];
  /** A page that covers it in depth. */
  resource: string;
}
