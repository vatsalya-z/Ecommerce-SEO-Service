export const platformOptions = [
  "Shopify", "WooCommerce", "Magento", "BigCommerce", "Wix", "Custom Ecommerce", "Other",
] as const;

export const problemOptions = [
  "Low organic traffic", "Products not ranking", "Technical SEO issues", "Poor category visibility",
  "Shopify SEO", "WooCommerce SEO", "Migration issues", "AI search visibility", "Other",
] as const;

export const budgetOptions = [
  "Below ₹15,000", "₹15,000–₹25,000", "₹25,000–₹50,000", "₹50,000–₹1,00,000", "Above ₹1,00,000", "Not decided",
] as const;

export const planOptions = ["Silver", "Gold", "Platinum", "Custom"] as const;

export type PlanName = (typeof planOptions)[number];
