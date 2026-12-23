import { definePage } from "@/content/define";
import { citiesByState } from "@/data/cities";
import importedCities from "@/data/cities-geonames.json";
import { cityResearch } from "@/data/city-research";
import { cityReview, noAssessment } from "@/data/city-review";
import { featuredCities } from "@/data/locations-featured";
import { metroAreas, regionOf } from "@/data/regions";
import { states } from "@/data/states";
import type { LocationPage, PublicationStatus } from "@/types/content";

export function slugify(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function location(
  slug: string,
  name: string,
  locationType: LocationPage["locationType"],
  stateSlug: string,
  geonameId?: number,
): LocationPage {
  const research = cityResearch[slug];
  const review = cityReview[slug];
  // A city gets a URL once there is something to show; otherwise the slug is only reserved.
  const routable = locationType !== "city" || Boolean(research) || Boolean(review) || featuredCities.includes(slug);
  const status: PublicationStatus = review?.state === "published" ? "published" : routable ? "draft" : "planned";
  const heading = `Ecommerce SEO Services in ${name}`;
  const description = research
    ? `Ecommerce SEO for online stores in ${name}, with attention to ${research.focus}: product, category and technical SEO.`
    : `Ecommerce SEO services for online stores in ${name}: technical SEO, category and product page optimisation and organic growth support.`;
  const lower = name.toLowerCase();

  return definePage<LocationPage>("location", {
    slug,
    title: name,
    h1: heading,
    // Long place names need shorter snippets.
    seoTitle: heading.length > 65 ? `Ecommerce SEO in ${name}` : heading,
    primaryKeyword: `ecommerce seo services in ${lower}`,
    secondaryKeywords: [
      `ecommerce seo agency in ${lower}`, `ecommerce seo company in ${lower}`, `shopify seo services in ${lower}`,
      `product seo services in ${lower}`, `ecommerce website seo in ${lower}`,
    ],
    intro: research
      ? `Search visibility for online stores in ${name}, including businesses selling ${research.focus}.`
      : `Ecommerce SEO for online stores based in or selling to ${name}.`,
    metaDescription:
      description.length > 165 ? `Ecommerce SEO for online stores in ${name}: technical, category and product page optimisation.` : description,
    faqs: research?.faqs ?? [],
    relatedServices: ["ecommerce-seo", "ecommerce-seo-audit", "ecommerce-product-seo", "ecommerce-category-seo"],
    locationType,
    geonameId,
    stateSlug: locationType === "city" ? stateSlug : undefined,
    region: regionOf(stateSlug),
    metroArea: Object.keys(metroAreas).find((area) => metroAreas[area]?.includes(slug)),
    research,
    reviewState: review?.state ?? (research ? "review-required" : "draft"),
    assessment: review?.assessment ?? noAssessment,
    status,
    lastReviewed: review?.lastReviewed ?? null,
  });
}

const statePages = states.map(([slug, name, type]) => location(slug, name, type, slug));

const listed = Object.entries(citiesByState).flatMap(([stateSlug, names]) =>
  names.map((name) => ({ name, stateSlug, geonameId: undefined as number | undefined })),
);
const all = [
  ...listed,
  ...importedCities.map((city) => ({ name: city.name, stateSlug: city.state, geonameId: city.geonameId })),
];

const stateNames = new Map(states.map(([slug, name]) => [slug as string, name as string]));
const taken = new Set<string>(statePages.map((page) => page.slug));

/** Hand-listed cities come first, so a later namesake is the one qualified by its state. */
const cityPages = all.map(({ name, stateSlug, geonameId }) => {
  let slug = slugify(name);
  let title = name;
  if (taken.has(slug)) {
    slug = `${slug}-${stateSlug}`;
    title = `${name}, ${stateNames.get(stateSlug)}`;
  }
  if (taken.has(slug)) {
    slug = `${slug}-${geonameId}`;
    title = `${title} (${geonameId})`;
  }
  taken.add(slug);
  return location(slug, title, "city", stateSlug, geonameId);
});

export const locations: LocationPage[] = [...statePages, ...cityPages];
