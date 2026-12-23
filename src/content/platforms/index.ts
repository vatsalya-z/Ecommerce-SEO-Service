import { definePage } from "@/content/define";
import { platformDetails } from "@/content/platforms/details";
import { toTopic } from "@/content/topic-entry";
import type { PlatformPage } from "@/types/content";

// [slug, name, primaryKeyword, intro, metaDescription]
const rows: [string, string, string, string, string][] = [
  ["shopify-seo", "Shopify SEO", "shopify seo services",
    "SEO that works within Shopify's URL structure, themes, apps and collection pages.",
    "Shopify SEO services: collection and product optimisation, theme fixes, duplicate URL handling, app speed impact and structured data."],
  ["woocommerce-seo", "WooCommerce SEO", "woocommerce seo services",
    "SEO for WordPress-based stores, covering hosting, plugins, taxonomy and product templates.",
    "WooCommerce SEO services: product and category optimisation, plugin conflicts, taxonomy clean-up, speed and structured data."],
  ["magento-seo", "Magento SEO", "magento seo services",
    "SEO for Magento and Adobe Commerce catalogues with layered navigation and multiple store views.",
    "Magento and Adobe Commerce SEO: layered navigation, canonical setup, multi-store views, performance and large catalogue indexing."],
  ["bigcommerce-seo", "BigCommerce SEO", "bigcommerce seo services",
    "SEO for BigCommerce stores, from category structure to theme performance.",
    "BigCommerce SEO services: category architecture, URL settings, product optimisation, theme performance and structured data."],
  ["wix-ecommerce-seo", "Wix Ecommerce SEO", "wix ecommerce seo",
    "SEO for stores built on Wix, making full use of the platform's settings and content tools.",
    "Wix ecommerce SEO: product and collection pages, page settings, redirects, structured data and content for stores built on Wix."],
  ["custom-ecommerce-seo", "Custom Ecommerce SEO", "custom ecommerce website seo",
    "SEO requirements and fixes for bespoke stores, worked through with your developers.",
    "SEO for custom-built ecommerce websites: technical specifications, rendering checks, URL design and developer-ready fixes."],
  ["headless-commerce-seo", "Headless Commerce SEO", "headless commerce seo",
    "SEO for decoupled storefronts, where rendering, routing and metadata are your responsibility.",
    "Headless commerce SEO: server rendering, routing, metadata, sitemaps, structured data and performance for decoupled storefronts."],
];

/** Add a slug and date once the copy has been reviewed; that publishes the page. */
const reviewed: Record<string, string> = {};

export const platforms: PlatformPage[] = rows.map(([slug, title, primaryKeyword, intro, metaDescription]) => {
  const entry = platformDetails[slug];
  if (!entry) throw new Error(`Missing platform content for ${slug}`);
  return definePage<PlatformPage>("platform", {
    slug, title, primaryKeyword, intro, metaDescription,
    secondaryKeywords: slug === "shopify-seo" ? ["shopify seo agency"] : [],
    seoTitle: `${title} Services for Online Stores`,
    ...toTopic(entry),
    status: reviewed[slug] ? "published" : "draft",
    lastReviewed: reviewed[slug] ?? null,
  });
});
