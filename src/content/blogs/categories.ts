export const blogCategories = [
  "Ecommerce SEO", "Product SEO", "Technical SEO", "Shopify SEO", "WooCommerce SEO", "Ecommerce Content Marketing",
  "Google Merchant Center", "Marketplace SEO", "Ecommerce AEO", "Ecommerce GEO", "Ecommerce Growth",
  "SEO Tools and Tutorials",
] as const;

export type BlogCategory = (typeof blogCategories)[number];
