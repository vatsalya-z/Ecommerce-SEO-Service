import { definePage } from "@/content/define";
import { citiesByState } from "@/data/cities";
import { states } from "@/data/states";
import type { LocationPage, PublicationStatus } from "@/types/content";

/** Per-city overrides. Give a city its own research and sections before publishing it. */
const cityOverrides: Record<string, Partial<LocationPage>> = {
  mumbai: { status: "draft" },
  bengaluru: { status: "draft" },
};

export function slugify(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function location(
  slug: string,
  name: string,
  extra: Pick<LocationPage, "locationType" | "stateSlug"> & { status: PublicationStatus },
): LocationPage {
  const heading = `Ecommerce SEO Services in ${name}`;
  const description = `Ecommerce SEO services for online stores in ${name}: technical SEO, category and product page optimisation and organic growth support.`;

  return definePage<LocationPage>("location", {
    slug,
    title: name,
    h1: heading,
    // Long place names need shorter snippets.
    seoTitle: heading.length > 65 ? `Ecommerce SEO in ${name}` : heading,
    primaryKeyword: `ecommerce seo services in ${name.toLowerCase()}`,
    intro: `Ecommerce SEO for online stores based in or selling to ${name}.`,
    metaDescription:
      description.length > 165 ? `Ecommerce SEO for online stores in ${name}: technical, category and product page optimisation.` : description,
    relatedServices: ["ecommerce-seo", "ecommerce-seo-audit"],
    ...extra,
  });
}

const statePages = states.map(([slug, name, type]) =>
  location(slug, name, { locationType: type, status: "draft" }),
);

const cityPages = Object.entries(citiesByState).flatMap(([stateSlug, names]) =>
  names.map((name) => {
    const slug = slugify(name);
    return {
      ...location(slug, name, { locationType: "city", stateSlug, status: "planned" }),
      ...cityOverrides[slug],
    };
  }),
);

export const locations: LocationPage[] = [...statePages, ...cityPages];
