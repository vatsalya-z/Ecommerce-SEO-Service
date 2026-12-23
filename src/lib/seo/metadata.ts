import type { Metadata } from "next";

import { siteConfig } from "@/lib/seo/config";
import { isIndexable } from "@/lib/seo/indexability";
import { absoluteUrl } from "@/lib/seo/url";
import type { PageRecord } from "@/types/content";

export function buildMetadata(page: PageRecord): Metadata {
  const canonical = absoluteUrl(page.canonicalPath ?? page.path);
  const image = absoluteUrl(page.ogImage ?? siteConfig.defaultOgImage);
  const index = siteConfig.allowIndexing && isIndexable(page);

  return {
    title: { absolute: page.seoTitle },
    description: page.metaDescription,
    alternates: { canonical },
    robots: { index, follow: siteConfig.allowIndexing },
    openGraph: {
      title: page.seoTitle,
      description: page.metaDescription,
      url: canonical,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type: page.kind === "blog" || page.kind === "guide" ? "article" : "website",
      images: [{ url: image, width: 1200, height: 630, alt: page.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: page.seoTitle,
      description: page.metaDescription,
      images: [image],
    },
  };
}
