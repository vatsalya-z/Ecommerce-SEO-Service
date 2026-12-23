import { siteConfig } from "@/lib/seo/config";
import { absoluteUrl } from "@/lib/seo/url";
import type { BlogArticle, Breadcrumb, Faq, Guide, PageRecord } from "@/types/content";

const organizationId = `${siteConfig.url}/#organization`;

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId,
    name: siteConfig.name,
    url: absoluteUrl("/"),
    ...(siteConfig.contactEmail && { email: siteConfig.contactEmail }),
    ...(siteConfig.contactPhone && { telephone: siteConfig.contactPhone }),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: absoluteUrl("/"),
    publisher: { "@id": organizationId },
  };
}

export function breadcrumbSchema(items: Breadcrumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

function serviceSchema(page: PageRecord) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.title,
    description: page.metaDescription,
    url: absoluteUrl(page.path),
    provider: { "@id": organizationId },
  };
}

function articleSchema(page: BlogArticle | Guide) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: page.h1,
    description: page.metaDescription,
    datePublished: page.publishedAt,
    dateModified: page.updatedAt ?? page.publishedAt,
    mainEntityOfPage: absoluteUrl(page.path),
    author:
      "author" in page
        ? { "@type": "Person", name: page.author }
        : { "@id": organizationId },
    publisher: { "@id": organizationId },
  };
}

/** Structured data for a page. Only describes content that is visible on it. */
export function pageSchemas(page: PageRecord, breadcrumbs: Breadcrumb[]) {
  const schemas: object[] = [];
  if (breadcrumbs.length > 1) schemas.push(breadcrumbSchema(breadcrumbs));
  if (["service", "platform", "industry", "location"].includes(page.kind)) {
    schemas.push(serviceSchema(page));
  }
  if (page.kind === "blog" || page.kind === "guide") {
    schemas.push(articleSchema(page as BlogArticle | Guide));
  }
  if (page.faqs.length > 0) schemas.push(faqSchema(page.faqs));
  return schemas;
}
