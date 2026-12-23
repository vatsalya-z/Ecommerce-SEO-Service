/** Topic clusters: one pillar, its supporting topics and the page they all lead to. */
export interface Cluster {
  name: string;
  pillar: { title: string; briefSlug?: string; path?: string };
  supporting: { title: string; briefSlug?: string; path?: string }[];
  target: string[];
}

export const clusters: Cluster[] = [
  {
    name: "Product SEO", target: ["/services/ecommerce-product-seo/"],
    pillar: { title: "Complete Product SEO Guide", briefSlug: "optimize-product-pages-for-google", path: "/guides/product-page-seo-guide/" },
    supporting: [
      { title: "Product Title Optimization", path: "/services/ecommerce-product-seo/" },
      { title: "Product Description SEO", path: "/guides/product-page-checklist/" },
      { title: "Product Image SEO", briefSlug: "optimize-product-images-for-seo", path: "/services/product-image-seo/" },
      { title: "Product Schema", briefSlug: "product-schema-markup-explained", path: "/guides/ecommerce-schema-guide/" },
      { title: "Product Variant SEO", briefSlug: "optimize-product-variants-for-seo" },
      { title: "Product Reviews", path: "/services/ecommerce-review-seo/" },
      { title: "Out-of-Stock Product SEO" },
    ],
  },
  {
    name: "Technical SEO", target: ["/services/ecommerce-technical-seo/"],
    pillar: { title: "Complete Ecommerce Technical SEO Guide", briefSlug: "ecommerce-technical-seo-audit-checklist", path: "/guides/ecommerce-technical-seo-checks/" },
    supporting: [
      { title: "Canonical Tags", path: "/glossary/#canonical-url" },
      { title: "Duplicate URLs", briefSlug: "fix-duplicate-content-ecommerce" },
      { title: "Crawl Budget", path: "/guides/ecommerce-technical-seo-checks/" },
      { title: "Pagination", briefSlug: "ecommerce-pagination-seo" },
      { title: "Faceted Navigation", briefSlug: "faceted-navigation-seo-explained", path: "/services/ecommerce-faceted-navigation-seo/" },
      { title: "JavaScript SEO", path: "/platforms/headless-commerce-seo/" },
      { title: "Core Web Vitals", briefSlug: "improve-ecommerce-website-speed", path: "/services/ecommerce-speed-optimization/" },
    ],
  },
  {
    name: "Shopify SEO", target: ["/platforms/shopify-seo/"],
    pillar: { title: "Complete Shopify SEO Guide", briefSlug: "shopify-seo-complete-guide", path: "/guides/shopify-seo-basics/" },
    supporting: [
      { title: "Shopify Product SEO", briefSlug: "rank-shopify-products-on-google" },
      { title: "Shopify Collection SEO", path: "/guides/shopify-seo-checklist/" },
      { title: "Shopify URL Structure", path: "/platforms/shopify-seo/" },
      { title: "Shopify Duplicate Content" },
      { title: "Shopify Speed", path: "/services/ecommerce-speed-optimization/" },
      { title: "Shopify Schema", path: "/guides/ecommerce-schema-guide/" },
    ],
  },
  {
    name: "AI Search", target: ["/services/ecommerce-aeo/", "/services/ecommerce-geo/"],
    pillar: { title: "Ecommerce AI Search Optimization Guide", briefSlug: "brand-visibility-in-ai-search", path: "/guides/ai-search-for-online-stores/" },
    supporting: [
      { title: "Ecommerce AEO", briefSlug: "ecommerce-aeo-guide", path: "/services/ecommerce-aeo/" },
      { title: "Ecommerce GEO", briefSlug: "ecommerce-geo-strategy", path: "/services/ecommerce-geo/" },
      { title: "Brand Entity Optimization" },
      { title: "Product Information Quality" },
      { title: "AI Search Visibility", path: "/services/ecommerce-ai-seo/" },
    ],
  },
];
