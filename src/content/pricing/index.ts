import type { Faq, PricingPlan } from "@/types/content";

/** Plans, prices and deliverables as supplied by the business (2026-12-23). */
export const pricingPlans: PricingPlan[] = [
  {
    id: "silver", name: "Silver", priceInr: 24999, status: "published",
    summary: "Small ecommerce stores and new D2C businesses.",
    features: [
      "Ecommerce SEO audit", "Up to 50 priority product URLs", "Up to 5 category pages", "Keyword research",
      "On-page SEO", "Basic technical SEO", "Product and breadcrumb schema", "2 SEO articles per month",
      "Internal linking", "Basic competitor analysis", "Google Search Console setup", "Monthly SEO report", "Email support",
    ],
  },
  {
    id: "gold", name: "Gold", priceInr: 49999, status: "published", recommended: true,
    summary: "Growing ecommerce businesses and established D2C brands.",
    includes: "Everything in Silver, plus:",
    features: [
      "Up to 150 priority product URLs", "Up to 15 category pages", "Advanced technical SEO", "Shopify/WooCommerce SEO",
      "Advanced product schema", "Collection optimization", "4 SEO articles per month", "2 buying guides per month",
      "Competitor keyword gap analysis", "Core Web Vitals recommendations", "Merchant Center feed audit",
      "AEO content optimization", "GEO visibility baseline and monitoring", "Conversion improvement recommendations",
      "Bi-weekly reporting", "Priority support",
    ],
  },
  {
    id: "platinum", name: "Platinum", priceInr: 99999, status: "published",
    summary: "Large ecommerce businesses and enterprise catalogues.",
    includes: "Everything in Gold, plus:",
    features: [
      "Up to 500 priority product URLs", "Up to 40 category pages", "Advanced ecommerce architecture", "Enterprise technical SEO",
      "Crawl budget management", "Faceted navigation optimization", "Advanced JavaScript SEO", "8 SEO articles per month",
      "4 buying guides per month", "Digital PR and link acquisition strategy", "International SEO planning",
      "Advanced AEO and GEO", "AI brand visibility monitoring", "Advanced Merchant Center optimization",
      "Monthly strategy consultation", "Dedicated SEO manager", "Custom performance dashboard",
    ],
  },
];

/** Silver, Gold and Platinum values for each row. true means included. */
export const comparisonRows: [string, string | boolean, string | boolean, string | boolean][] = [
  ["Priority product URLs", "Up to 50", "Up to 150", "Up to 500"],
  ["Category pages", "Up to 5", "Up to 15", "Up to 40"],
  ["SEO articles per month", "2", "4", "8"],
  ["Buying guides per month", false, "2", "4"],
  ["Technical SEO", "Basic", "Advanced", "Enterprise"],
  ["Structured data", "Product and breadcrumb", "Advanced product", "Advanced product"],
  ["Competitor analysis", "Basic", "Keyword gap", "Keyword gap"],
  ["Shopify/WooCommerce SEO", false, true, true],
  ["Merchant Center", false, "Feed audit", "Advanced optimization"],
  ["AEO and GEO", false, "Optimization and monitoring", "Advanced, with AI brand monitoring"],
  ["Crawl budget and faceted navigation", false, false, true],
  ["International SEO planning", false, false, true],
  ["Digital PR and link strategy", false, false, true],
  ["Reporting", "Monthly", "Bi-weekly", "Bi-weekly and custom dashboard"],
  ["Support", "Email", "Priority", "Dedicated SEO manager"],
];

export const pricingNote = "Prices exclude applicable GST. Plans are billed monthly. Rankings and traffic outcomes are not guaranteed.";

export const scopeLimits = [
  "SEO results depend on competition, your site, your products and search engine changes. We do not guarantee rankings or traffic.",
  "Product URL and category limits are monthly service scope limits, not guarantees that every URL will rank.",
  "Development work, major migrations, paid placements and external tool fees are scoped and quoted separately where applicable.",
  "Work that needs changes to your store depends on timely access and approval.",
];

export const pricingFaqs: Faq[] = [
  { question: "Is GST included in the price?", answer: "No. Prices exclude applicable GST." },
  { question: "Is SEO a one-time or monthly service?", answer: "These plans are monthly, because crawling, content and competition keep changing. A one-time audit can be quoted separately." },
  { question: "What does a product URL limit mean?", answer: "It is the number of priority product pages we work on in the month. It is a scope limit, not a promise that each of those pages will rank." },
  { question: "Do you make changes to our website?", answer: "We carry out on-page work within your platform where access allows. Development work and major migrations are scoped separately." },
  { question: "Can we change plans?", answer: "Ask us. Any change and its start date are confirmed in writing." },
  { question: "What if none of the plans fits?", answer: "Request a custom proposal, for example for a very large catalogue, several stores or several countries." },
];
