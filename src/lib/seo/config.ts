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
} as const;
