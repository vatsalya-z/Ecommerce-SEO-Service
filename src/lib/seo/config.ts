const url = (process.env.NEXT_PUBLIC_SITE_URL || "https://ecommerceseoservice.in").replace(/\/+$/, "");

export const siteConfig = {
  name: "Ecommerce SEO Service",
  url,
  locale: "en_IN",
  defaultOgImage: "/og/default.png",
  /** Off by default so previews and unfinished builds are never indexed. */
  allowIndexing: process.env.ALLOW_INDEXING === "true",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || null,
  contactPhone: process.env.NEXT_PUBLIC_CONTACT_PHONE || null,
  /** Shown only when supplied. Digits with country code, e.g. 919876543210. */
  whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/\D/g, "") || null,
  address: process.env.NEXT_PUBLIC_BUSINESS_ADDRESS || null,
  businessHours: process.env.NEXT_PUBLIC_BUSINESS_HOURS || null,
  description:
    "Ecommerce SEO Service is a specialised ecommerce SEO agency helping online stores improve product, category and AI search visibility.",
  category: "Ecommerce SEO Agency",
  /** Model-training crawlers are blocked unless the owner chooses to allow them. */
  allowAiTraining: process.env.AI_TRAINING_CRAWLERS === "allow",
  tagline: "Helping Ecommerce Brands Grow Through Search Visibility.",
  /** Footer credit link. Set once the official address is supplied. */
  creditUrl: process.env.NEXT_PUBLIC_CREDIT_URL || "#",
  /** Only profiles with a real URL are shown. */
  social: [
    { label: "LinkedIn", url: process.env.NEXT_PUBLIC_LINKEDIN_URL },
    { label: "Instagram", url: process.env.NEXT_PUBLIC_INSTAGRAM_URL },
    { label: "Facebook", url: process.env.NEXT_PUBLIC_FACEBOOK_URL },
    { label: "X", url: process.env.NEXT_PUBLIC_X_URL },
  ].filter((item): item is { label: string; url: string } => Boolean(item.url)),
} as const;
