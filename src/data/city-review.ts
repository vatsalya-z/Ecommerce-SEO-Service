import type { CityAssessment, ReviewState } from "@/types/content";

export const noAssessment: CityAssessment = {
  searchDemand: false,
  distinctIntent: false,
  localRelevance: false,
  usefulInformation: false,
  complete: false,
  conversionValue: false,
};

/**
 * Editorial decisions, by location slug. To publish: verify the sources, answer
 * every assessment question, then set state "published" with a review date.
 *
 *   surat: { state: "published", lastReviewed: "2027-01-10", assessment: { ... all true } },
 */
export const cityReview: Record<string, { state: ReviewState; lastReviewed?: string; assessment?: CityAssessment }> = {};
