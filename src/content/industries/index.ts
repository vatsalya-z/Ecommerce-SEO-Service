import { definePage } from "@/content/define";
import { industryDetails } from "@/content/industries/details";
import { toTopic } from "@/content/topic-entry";
import type { IndustryPage } from "@/types/content";

// [slug, name, primaryKeyword, intro, metaDescription]
const rows: [string, string, string, string, string][] = [
  ["fashion-ecommerce-seo", "Fashion Ecommerce SEO", "fashion ecommerce seo",
    "SEO for apparel stores with seasonal ranges, many variants and fast-changing stock.",
    "SEO for fashion and apparel stores: seasonal collections, size and colour variants, out-of-stock handling and style-led content."],
  ["beauty-ecommerce-seo", "Beauty and Skincare SEO", "beauty ecommerce seo",
    "SEO for beauty and skincare brands, where ingredient, concern and routine searches matter.",
    "SEO for beauty and skincare brands: ingredient and skin-concern searches, routine guides, trust signals and product page clarity."],
  ["electronics-ecommerce-seo", "Electronics Ecommerce SEO", "electronics ecommerce seo",
    "SEO for electronics stores competing on specifications, comparisons and model searches.",
    "SEO for electronics stores: model and specification searches, comparison content, filters, compatibility pages and product data."],
  ["jewellery-ecommerce-seo", "Jewellery Ecommerce SEO", "jewellery ecommerce seo",
    "SEO for jewellery brands, built around material, occasion and design searches.",
    "SEO for online jewellery stores: material, occasion and design searches, image optimisation, trust content and gifting pages."],
  ["furniture-ecommerce-seo", "Furniture Ecommerce SEO", "furniture ecommerce seo",
    "SEO for furniture stores with considered purchases, dimensions, materials and delivery areas.",
    "SEO for furniture stores: room and material categories, dimension-led searches, buying guides and delivery area information."],
  ["home-decor-ecommerce-seo", "Home Decor Ecommerce SEO", "home decor ecommerce seo",
    "SEO for decor stores where shoppers browse by room, style and occasion.",
    "SEO for home decor stores: room and style collections, visual search readiness, festive demand planning and inspiration content."],
  ["grocery-ecommerce-seo", "Grocery Ecommerce SEO", "grocery ecommerce seo",
    "SEO for online grocers with frequent repeat orders, large catalogues and local delivery.",
    "SEO for online grocery stores: large catalogue structure, local delivery areas, availability handling and repeat-purchase searches."],
  ["health-wellness-ecommerce-seo", "Health and Wellness Ecommerce SEO", "health and wellness ecommerce seo",
    "SEO for health and wellness stores, where accuracy and credibility of content are essential.",
    "SEO for health and wellness stores: responsible content, expert review, trust signals and clear product information."],
  ["sports-ecommerce-seo", "Sports Ecommerce SEO", "sports ecommerce seo",
    "SEO for sporting goods stores organised by activity, level and equipment type.",
    "SEO for sports and fitness stores: activity-based categories, equipment buying guides, seasonal demand and product comparisons."],
  ["baby-products-ecommerce-seo", "Baby Products Ecommerce SEO", "baby products ecommerce seo",
    "SEO for baby product stores serving parents who research carefully before buying.",
    "SEO for baby product stores: age and stage categories, safety information, buying guides and trustworthy product pages."],
  ["food-beverage-ecommerce-seo", "Food and Beverage Ecommerce SEO", "food and beverage ecommerce seo",
    "SEO for packaged food and drink brands selling directly to consumers.",
    "SEO for D2C food and beverage brands: ingredient and diet searches, recipes, gifting demand and subscription product pages."],
  ["footwear-ecommerce-seo", "Footwear Ecommerce SEO", "footwear ecommerce seo",
    "SEO for footwear stores with deep size, colour and use-case variation.",
    "SEO for footwear stores: use-case and style categories, size variants, fit guidance, filters and image optimisation."],
];

/** Add a slug and date once the copy has been reviewed; that publishes the page. */
const reviewed: Record<string, string> = {};

export const industries: IndustryPage[] = rows.map(([slug, title, primaryKeyword, intro, metaDescription]) => {
  const entry = industryDetails[slug];
  if (!entry) throw new Error(`Missing industry content for ${slug}`);
  return definePage<IndustryPage>("industry", {
    slug, title, primaryKeyword, intro, metaDescription,
    seoTitle: `${title} Services`,
    ...toTopic(entry),
    status: reviewed[slug] ? "published" : "draft",
    lastReviewed: reviewed[slug] ?? null,
  });
});
